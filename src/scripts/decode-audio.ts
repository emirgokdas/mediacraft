// Ses ya da video dosyasından 16 kHz mono ses çıkarır.
// Önce mediabunny + WebCodecs ile dosyayı parça parça okur (yüzlerce MB'lık videolar belleğe tek seferde alınmaz),
// olmazsa tarayıcının decodeAudioData'sına düşer.
import { makeResampler, TARGET_RATE } from './resample';

export type DecodeErrorCode = 'noaudio' | 'codec' | 'read';
export class DecodeError extends Error {
  constructor(public code: DecodeErrorCode, public detail = '') { super(code); }
}

export async function decodeToMono16k(file: File, onProgress?: (fraction: number) => void): Promise<Float32Array> {
  let first: unknown;
  try {
    return await viaMediabunny(file, onProgress);
  } catch (err) {
    first = err;
    if (err instanceof DecodeError && err.code === 'noaudio') throw err;
  }
  // Yedek yol: küçük dosyalarda ve WebCodecs'in olmadığı tarayıcılarda işe yarar
  if (file.size < 400 * 1024 * 1024) {
    try {
      return await viaWebAudio(file);
    } catch { /* aşağıda ilk hatayı bildir */ }
  }
  throw first instanceof DecodeError ? first : new DecodeError('read', String((first as any)?.message ?? first));
}

/**
 * Dosyayı parça parça çözer ve her parçayı 16 kHz mono olarak `emit`e verir. `emit` bir Promise dönerse
 * okuma onu bekler; böylece telefonlarda bütün ses hiçbir zaman belleğe aynı anda alınmaz.
 */
export async function streamMono16k(
  file: File,
  emit: (pcm: Float32Array) => void | Promise<void>,
  onProgress?: (fraction: number, durationSec: number) => void,
) {
  try {
    await mediabunnyStream(file, emit, onProgress);
    return;
  } catch (err) {
    if (err instanceof DecodeError && err.code === 'noaudio') throw err;
    if (file.size > 150 * 1024 * 1024) throw err instanceof DecodeError ? err : new DecodeError('read', String((err as any)?.message ?? err));
  }
  const audio = await viaWebAudio(file).catch((e) => { throw new DecodeError('read', String(e?.message ?? e)); });
  const step = 16000 * 10;
  for (let i = 0; i < audio.length; i += step) {
    await emit(audio.subarray(i, i + step));
    onProgress?.(Math.min(1, (i + step) / audio.length), audio.length / 16000);
  }
}

async function viaMediabunny(file: File, onProgress?: (f: number) => void) {
  const chunks: Float32Array[] = [];
  let total = 0;
  await mediabunnyStream(file, (pcm) => { chunks.push(pcm); total += pcm.length; }, (f) => onProgress?.(f));
  if (!total) throw new DecodeError('noaudio');
  const audio = new Float32Array(total);
  let o = 0;
  for (const c of chunks) { audio.set(c, o); o += c.length; }
  return audio;
}

async function mediabunnyStream(
  file: File,
  emit: (pcm: Float32Array) => void | Promise<void>,
  onProgress?: (f: number, durationSec: number) => void,
) {
  const { Input, BlobSource, ALL_FORMATS, AudioSampleSink } = await import('mediabunny');
  const input = new Input({ source: new BlobSource(file), formats: ALL_FORMATS });
  try {
    const track = await input.getPrimaryAudioTrack();
    if (!track) throw new DecodeError('noaudio');
    if (!(await track.canDecode())) throw new DecodeError('codec', track.codec ?? 'unknown');

    const duration = await track.computeDuration().catch(() => 0);
    const resample = makeResampler(track.sampleRate);
    let any = false;
    let lastReport = 0;

    for await (const sample of new AudioSampleSink(track).samples()) {
      const frames = sample.numberOfFrames;
      const channels = sample.numberOfChannels;
      const mono = new Float32Array(frames);
      const plane = new Float32Array(frames);
      for (let c = 0; c < channels; c++) {
        sample.copyTo(plane, { planeIndex: c, format: 'f32-planar' });
        for (let i = 0; i < frames; i++) mono[i] += plane[i] / channels;
      }
      const end = sample.timestamp + sample.duration;
      sample.close();
      const out = resample(mono);
      if (out.length) { any = true; await emit(out.slice()); }
      if (onProgress && duration > 0 && end - lastReport > 1) {
        lastReport = end;
        onProgress(Math.min(1, end / duration), duration);
      }
    }
    if (!any) throw new DecodeError('noaudio');
  } finally {
    input.dispose?.();
  }
}

async function viaWebAudio(file: File) {
  const buf = await file.arrayBuffer();
  const ctx = new AudioContext({ sampleRate: TARGET_RATE });
  try {
    const audio = await ctx.decodeAudioData(buf);
    if (audio.numberOfChannels === 1) return new Float32Array(audio.getChannelData(0));
    const mono = new Float32Array(audio.length);
    for (let c = 0; c < audio.numberOfChannels; c++) {
      const data = audio.getChannelData(c);
      for (let i = 0; i < data.length; i++) mono[i] += data[i] / audio.numberOfChannels;
    }
    return mono;
  } finally {
    ctx.close();
  }
}
