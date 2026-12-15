// Canlı ses yakalama: mikrofon, bilgisayar sesi, sekme sesi ya da toplantı modu (bilgisayar sesi + mikrofon).
// Sesi 16 kHz'e çevirir, doğal duraklamalarda parçalara böler ve her parçayı onSegment ile verir.
//
// Kesintiler kaydı bitirmez: mikrofon kesilirse (sekme arka plana alındı, telefon başka uygulamaya geçti) kayıt
// duraklar ve sayfa tekrar görünür olunca otomatik devam eder. Ekran paylaşımı kullanıcı tarafından durdurulursa
// yeniden paylaşmak için kullanıcı etkileşimi gerekir (tarayıcı kuralı), bu yüzden arayüze haber verilir.
import { makeResampler, TARGET_RATE as SR } from './resample';

export type SourceKind = 'mic' | 'meeting' | 'system' | 'tab';
export type InterruptReason = 'mic' | 'share';

export interface CaptureEvents {
  onSegment(seg: { audio: Float32Array; start: number; end: number }): void;
  onLevel?(rms: number): void;
  onTime?(sec: number): void;
  /** Ses kaynağı kesildi; kayıt duraklatıldı (bitmedi). */
  onInterrupted?(reason: InterruptReason): void;
  /** Kesintiden sonra kayıt kendiliğinden ya da reacquire() ile devam etti. */
  onResumed?(): void;
}

const MAX_SEG = 20;      // saniye: bir parça en fazla bu kadar uzun olur
const MIN_SEG = 4;       // saniye: sessizlikte bölmek için en az uzunluk
const SILENCE_CUT = 0.7; // saniye: bu kadar sessizlik olunca parçayı kes
const MIN_SPEECH = 0.4;  // saniye: bundan az konuşma varsa parçayı gönderme

const WORKLET = `
  class Grab extends AudioWorkletProcessor {
    constructor() { super(); this.buf = new Float32Array(4096); this.n = 0; }
    process(inputs) {
      const ch = inputs[0] && inputs[0][0];
      if (ch) {
        for (let i = 0; i < ch.length; i++) {
          this.buf[this.n++] = ch[i];
          if (this.n === this.buf.length) { this.port.postMessage(this.buf.slice(0)); this.n = 0; }
        }
      }
      return true;
    }
  }
  registerProcessor('grab', Grab);
`;

const isMac = () => /Mac/i.test(navigator.platform || navigator.userAgent);

/** Kullanıcıya gösterilecek hatalar kodla fırlatılır; arayüz bunu sayfa dilinde gösterir. */
export type CaptureErrorCode = 'denied' | 'nomic' | 'noaudio-tab' | 'noaudio-system' | 'noaudio-mac';
export class CaptureError extends Error {
  constructor(public code: CaptureErrorCode) { super(code); }
}

export function supportsDisplayAudio() {
  return Boolean(navigator.mediaDevices?.getDisplayMedia);
}

/** Mikrofondan gelen kanallar; kesildiklerinde "mikrofon kesintisi" sayılır (ekran paylaşımı değil). */
const MIC_TRACKS = new WeakSet<MediaStreamTrack>();

async function micStream() {
  const s = await navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 },
  });
  s.getTracks().forEach((t) => MIC_TRACKS.add(t));
  return s;
}

async function displayStream(kind: 'tab' | 'system') {
  const opts: any = kind === 'tab'
    ? { video: true, audio: true, preferCurrentTab: false, selfBrowserSurface: 'exclude', systemAudio: 'exclude' }
    : { video: { displaySurface: 'monitor' }, audio: true, systemAudio: 'include', monitorTypeSurfaces: 'include', selfBrowserSurface: 'exclude' };
  const s = await navigator.mediaDevices.getDisplayMedia(opts);
  if (!s.getAudioTracks().length) {
    s.getTracks().forEach((t) => t.stop());
    throw new CaptureError(kind === 'tab' ? 'noaudio-tab' : isMac() ? 'noaudio-mac' : 'noaudio-system');
  }
  return s;
}

async function openStream(kind: SourceKind) {
  try {
    if (kind === 'mic') return await micStream();
    if (kind === 'tab') return await displayStream('tab');
    if (kind === 'system') return await displayStream('system');
    const sys = await displayStream('system');
    try {
      const mic = await micStream();
      return new MediaStream([...sys.getTracks(), ...mic.getTracks()]);
    } catch (err) {
      sys.getTracks().forEach((t) => t.stop());
      throw err;
    }
  } catch (err: any) {
    if (err instanceof CaptureError) throw err;
    if (err?.name === 'NotAllowedError') throw new CaptureError('denied');
    if (err?.name === 'NotFoundError') throw new CaptureError('nomic');
    throw err;
  }
}

export class LiveCapture {
  private kind: SourceKind = 'mic';
  private stream: MediaStream | null = null;
  private ctx: AudioContext | null = null;
  private node: AudioWorkletNode | null = null;
  private sources: MediaStreamAudioSourceNode[] = [];
  private resample: ((x: Float32Array) => Float32Array) | null = null;
  private active = false;
  private userPaused = false;
  private interrupted: InterruptReason | null = null;
  private wakeLock: any = null;
  private onVisible = () => this.handleVisible();

  elapsed = 0;
  private chunks: Float32Array[] = [];
  private samples = 0;
  private segStart = 0;
  private speechSec = 0;
  private silenceRun = 0;
  private noiseFloor = 0.01;

  constructor(private ev: CaptureEvents) {}

  get running() { return this.ctx !== null; }
  get paused() { return this.running && this.userPaused; }
  get interruption() { return this.interrupted; }

  /** İzinleri ister ve dinlemeye başlar. Bilinen hatalarda CaptureError fırlatır. */
  async start(kind: SourceKind) {
    this.kind = kind;
    const s = await openStream(kind);

    // Ses kartının kendi hızında çalış (16 kHz'lik context bazı Windows sürücülerinde sekmeyi çökertebiliyor)
    const ctx = (this.ctx = new AudioContext());
    this.resample = makeResampler(ctx.sampleRate);
    const url = URL.createObjectURL(new Blob([WORKLET], { type: 'text/javascript' }));
    await ctx.audioWorklet.addModule(url);
    URL.revokeObjectURL(url);
    const node = (this.node = new AudioWorkletNode(ctx, 'grab'));
    node.port.onmessage = (e) => this.onAudio(e.data);
    const mute = ctx.createGain();
    mute.gain.value = 0;
    node.connect(mute).connect(ctx.destination);
    ctx.addEventListener('statechange', () => { if (ctx.state !== 'running' && ctx.state !== 'closed') ctx.resume().catch(() => {}); });

    this.attach(s);
    this.elapsed = 0;
    this.resetSegment();
    this.noiseFloor = 0.01;
    this.userPaused = false;
    this.interrupted = null;
    this.active = true;
    document.addEventListener('visibilitychange', this.onVisible);
    this.requestWakeLock();
  }

  /** Yeni bir akışı mevcut ses zincirine bağlar ve kesinti olaylarını dinler. */
  private attach(s: MediaStream) {
    this.sources.forEach((src) => src.disconnect());
    this.stream = s;
    this.sources = s.getAudioTracks().map((t) => {
      const src = this.ctx!.createMediaStreamSource(new MediaStream([t]));
      src.connect(this.node!);
      return src;
    });
    for (const t of s.getTracks()) {
      t.addEventListener('ended', () => {
        if (this.stream !== s || !this.running) return;
        // Mikrofon mu kesildi, yoksa paylaşılan ekran/sekme mi kapandı?
        this.interrupt(MIC_TRACKS.has(t) ? 'mic' : 'share');
      });
    }
  }

  private interrupt(reason: InterruptReason) {
    if (this.interrupted) return;
    this.flush();
    this.interrupted = reason;
    this.active = false;
    this.ev.onLevel?.(0);
    this.ev.onInterrupted?.(reason);
    // Mikrofon kesintisinde sayfa zaten görünürse hemen yeniden dene
    if (reason === 'mic' && document.visibilityState === 'visible') this.reacquire().catch(() => {});
  }

  /** Kesintiden sonra kaynağı yeniden açar. Ekran paylaşımı için kullanıcı tıklamasından çağrılmalıdır. */
  async reacquire() {
    if (!this.running || !this.interrupted) return;
    const reason = this.interrupted;
    let s: MediaStream;
    if (reason === 'mic' && this.kind === 'meeting' && this.stream) {
      // Toplantı modunda sadece mikrofonu yenile, ekran paylaşımı devam ediyor
      const live = this.stream.getTracks().filter((t) => t.readyState === 'live');
      const mic = await micStream();
      s = new MediaStream([...live, ...mic.getTracks()]);
    } else {
      this.stream?.getTracks().forEach((t) => t.stop());
      s = await openStream(this.kind);
    }
    this.attach(s);
    await this.ctx?.resume().catch(() => {});
    this.interrupted = null;
    this.segStart = this.elapsed;
    this.active = !this.userPaused;
    this.ev.onResumed?.();
  }

  private handleVisible() {
    if (document.visibilityState !== 'visible' || !this.running) return;
    this.ctx?.resume().catch(() => {});
    this.requestWakeLock();
    if (this.interrupted === 'mic') this.reacquire().catch(() => {});
  }

  private async requestWakeLock() {
    try {
      if ('wakeLock' in navigator && document.visibilityState === 'visible' && !this.wakeLock) {
        this.wakeLock = await (navigator as any).wakeLock.request('screen');
        this.wakeLock.addEventListener?.('release', () => { this.wakeLock = null; });
      }
    } catch { /* desteklenmiyor ya da reddedildi */ }
  }

  pause() {
    this.userPaused = true;
    if (!this.active) return;
    this.active = false;
    this.flush();
    this.ev.onLevel?.(0);
  }

  resume() {
    this.userPaused = false;
    if (!this.running || this.active || this.interrupted) return;
    this.segStart = this.elapsed;
    this.active = true;
  }

  async stop() {
    this.active = false;
    this.flush();
    document.removeEventListener('visibilitychange', this.onVisible);
    this.stream?.getTracks().forEach((t) => t.stop());
    this.sources.forEach((src) => src.disconnect());
    this.node?.disconnect();
    await this.ctx?.close().catch(() => {});
    this.wakeLock?.release?.().catch?.(() => {});
    this.wakeLock = null;
    this.stream = null;
    this.ctx = null;
    this.node = null;
    this.sources = [];
    this.interrupted = null;
    this.ev.onLevel?.(0);
  }

  private resetSegment() {
    this.chunks = [];
    this.samples = 0;
    this.segStart = this.elapsed;
    this.speechSec = 0;
    this.silenceRun = 0;
  }

  private flush() {
    const len = this.samples / SR;
    const enough = len > 0 && this.speechSec >= MIN_SPEECH;
    const chunks = this.chunks;
    const total = this.samples;
    const start = this.segStart;
    this.resetSegment();
    if (!enough) return;
    const audio = new Float32Array(total);
    let o = 0;
    for (const c of chunks) { audio.set(c, o); o += c.length; }
    this.ev.onSegment({ audio, start, end: start + len });
  }

  private onAudio(raw: Float32Array) {
    if (!this.active) return;
    const block = this.resample ? this.resample(raw) : raw;
    if (!block.length) return;
    const dur = block.length / SR;

    let sum = 0;
    for (let i = 0; i < block.length; i++) sum += block[i] * block[i];
    const rms = Math.sqrt(sum / block.length);
    this.ev.onLevel?.(rms);

    // Gürültü tabanı: hızlı aşağı, yavaş yukarı
    this.noiseFloor = rms < this.noiseFloor ? this.noiseFloor * 0.8 + rms * 0.2 : this.noiseFloor * 0.995 + rms * 0.005;
    const isSpeech = rms > Math.max(0.006, this.noiseFloor * 3);

    this.chunks.push(block.slice());
    this.samples += block.length;
    this.elapsed += dur;
    this.ev.onTime?.(this.elapsed);
    if (isSpeech) { this.speechSec += dur; this.silenceRun = 0; } else { this.silenceRun += dur; }

    const len = this.samples / SR;
    if (this.speechSec === 0 && len > 1.5) this.resetSegment(); // henüz konuşma yok: sessizliği at
    else if (len >= MAX_SEG || (len >= MIN_SEG && this.silenceRun >= SILENCE_CUT)) this.flush();
  }
}

// Whisper'ın sessizlikte/gürültüde uydurduğu tipik ifadeler
const HALLUCINATIONS = new Set([
  'you', 'thank you.', 'thank you', 'thanks for watching!', 'thank you for watching.',
  'thanks for watching.', 'bye.', '.', '...', 'subtitles by the amara.org community',
]);
export function isNoiseText(text: string) {
  const t = text.trim().toLowerCase();
  return !t || HALLUCINATIONS.has(t) || /^[\[(].*[\])]$/.test(t);
}
