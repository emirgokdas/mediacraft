// Telefonlarda (iPhone Safari, Android Chrome) tarayıcının kendi konuşma tanıma motoru.
// Whisper'ı telefonda çalıştırmak Safari'nin sekme bellek sınırını aşıyor ve sayfa çöküyor;
// bu motor model indirmez ve bellek kullanmaz. LiveCapture ile aynı arayüzü sunar.

type Events = {
  onText: (seg: { start: number; end: number; text: string }) => void;
  onInterim: (text: string) => void;
  onTime: (sec: number) => void;
  onLevel: (rms: number) => void;
  onError: (code: 'denied' | 'nospeech' | 'other', message?: string) => void;
};

const Ctor: any = typeof window !== 'undefined'
  ? (window as any).SpeechRecognition ?? (window as any).webkitSpeechRecognition
  : undefined;

export const NATIVE_SPEECH_OK = !!Ctor;

export class NativeSpeechCapture {
  private rec: any = null;
  private on = false;
  private userPaused = false;
  private acc = 0;            // duraklatmalar hariç geçen süre (ms)
  private since = 0;          // son devam ettirme anı
  private segStart = 0;
  private timer = 0;
  private restarts = 0;

  constructor(private lang: string, private ev: Events) {}

  get running() { return this.on; }
  get paused() { return this.on && this.userPaused; }
  get interruption() { return null; }
  get elapsed() { return (this.acc + (this.on && !this.userPaused ? Date.now() - this.since : 0)) / 1000; }

  async start() {
    this.on = true;
    this.userPaused = false;
    this.acc = 0;
    this.since = Date.now();
    this.timer = window.setInterval(() => {
      this.ev.onTime(this.elapsed);
      // Gerçek ses seviyesi yok; kayıt sürerken hafif bir hareket göster
      this.ev.onLevel(this.userPaused ? 0 : 0.03 + Math.random() * 0.05);
    }, 250);
    this.listen();
  }

  private listen() {
    if (!this.on || this.userPaused) return;
    const rec = new Ctor();
    this.rec = rec;
    rec.lang = this.lang;
    rec.continuous = true;
    rec.interimResults = true;
    this.segStart = this.elapsed;
    rec.onresult = (e: any) => {
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        const text = String(r[0]?.transcript ?? '').trim();
        if (r.isFinal) {
          if (text) {
            const end = this.elapsed;
            this.ev.onText({ start: this.segStart, end, text });
            this.segStart = end;
          }
        } else interim += text + ' ';
      }
      this.ev.onInterim(interim.trim());
      this.restarts = 0;
    };
    rec.onerror = (e: any) => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { this.ev.onError('denied'); this.stop(); }
      // 'no-speech', 'aborted', 'network' vb.: onend yeniden başlatır
    };
    // iOS sessizlikte ya da ~1 dk sonra tanımayı kendiliğinden bitiriyor; kayıt sürüyorsa yeniden başlat
    rec.onend = () => {
      if (this.rec !== rec) return;
      this.rec = null;
      if (!this.on || this.userPaused) return;
      if (++this.restarts > 20) { this.ev.onError('other'); this.stop(); return; }
      setTimeout(() => this.listen(), 250);
    };
    try { rec.start(); } catch (err: any) { this.ev.onError('other', err?.message); }
  }

  pause() {
    if (!this.on || this.userPaused) return;
    this.acc += Date.now() - this.since;
    this.userPaused = true;
    const r = this.rec; this.rec = null;
    try { r?.stop(); } catch { /* yok say */ }
    this.ev.onInterim('');
  }

  resume() {
    if (!this.on || !this.userPaused) return;
    this.userPaused = false;
    this.since = Date.now();
    this.listen();
  }

  async reacquire() { /* paylaşım yok */ }

  async stop() {
    if (!this.on) return;
    if (!this.userPaused) this.acc += Date.now() - this.since;
    this.userPaused = true; // elapsed sabitlensin
    this.on = false;
    clearInterval(this.timer);
    const r = this.rec; this.rec = null;
    // stop() son kesinleşmiş sonucu da gönderir; kısa bir süre bekle
    if (r) {
      await new Promise<void>((res) => {
        const done = () => res();
        r.onend = done;
        setTimeout(done, 1200);
        try { r.stop(); } catch { done(); }
      });
    }
    this.ev.onInterim('');
  }
}
