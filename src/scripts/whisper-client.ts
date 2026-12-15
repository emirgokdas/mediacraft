// Dosya ve canlı transkripsiyon bileşenlerinin ortak kullandığı yardımcılar.

export type Device = 'webgpu' | 'wasm';
export type Segment = { start: number; end: number; text: string };

let deviceInfo: Promise<{ device: Device; hasF16: boolean; mobile: boolean }> | null = null;

/** WebGPU var mı, fp16 destekliyor mu? Sonuç cache'lenir. */
/** Telefon/tablet: Safari sekmeyi ~1 GB civarında bellek aşınca öldürüyor, bu yüzden küçük model + CPU kullanıyoruz. */
export const IS_MOBILE = typeof navigator !== 'undefined' && (
  /iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent)
  || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) // iPadOS masaüstü UA
  || ((navigator as any).deviceMemory ?? 8) <= 4
);

export function detectDevice() {
  deviceInfo ??= (async () => {
    // iOS/Android'de WebGPU + ONNX çok bellek harcıyor ve sekmeyi çökertiyor; CPU (WASM) daha güvenli
    if (IS_MOBILE) return { device: 'wasm' as Device, hasF16: false, mobile: true };
    try {
      const gpu = (navigator as any).gpu;
      const adapter = gpu ? await gpu.requestAdapter() : null;
      if (adapter) return { device: 'webgpu' as Device, hasF16: adapter.features.has('shader-f16'), mobile: false };
    } catch { /* WASM'a düş */ }
    return { device: 'wasm' as Device, hasF16: false, mobile: false };
  })();
  return deviceInfo;
}

export function dtypeFor(model: string, device: Device) {
  if (device === 'wasm') return 'q8';
  return { encoder_model: model.includes('large-v3-turbo') ? 'fp16' : 'fp32', decoder_model_merged: 'q4' };
}

let worker: Worker | null = null;
/** Tek bir paylaşılan Whisper worker'ı (model bir kez yüklenir). */
export function getWorker() {
  worker ??= new Worker(new URL('./whisper.worker.ts', import.meta.url), { type: 'module' });
  return worker;
}

// --- Zaman damgası ve dosya formatları ---
export function ts(sec: number, sep: ',' | '.' = ',') {
  const ms = Math.max(0, Math.round(sec * 1000));
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const r = ms % 1000;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}${sep}${String(r).padStart(3, '0')}`;
}
export const clock = (sec: number) => ts(sec).slice(0, 8);

export function toSrt(segs: Segment[]) {
  return segs.map((s, i) => `${i + 1}\n${ts(s.start, ',')} --> ${ts(s.end, ',')}\n${s.text}\n`).join('\n');
}
export function toVtt(segs: Segment[]) {
  return 'WEBVTT\n\n' + segs.map((s) => `${ts(s.start, '.')} --> ${ts(s.end, '.')}\n${s.text}\n`).join('\n');
}

export function download(content: string, filename: string) {
  const mime = filename.endsWith('.vtt') ? 'text/vtt' : 'text/plain';
  const url = URL.createObjectURL(new Blob([content], { type: `${mime};charset=utf-8` }));
  const a = Object.assign(document.createElement('a'), { href: url, download: filename });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
