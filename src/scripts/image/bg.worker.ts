/// <reference lib="webworker" />
// Arka plan silme modelini (ORMBG, Apache-2.0) ayrı bir thread'de çalıştırır.
// Girdi: ImageBitmap. Çıktı: görüntüyle aynı boyutta 0-255 saydamlık maskesi.
import { AutoModel, AutoProcessor, RawImage, env } from '@huggingface/transformers';

env.allowLocalModels = false;

type Req =
  | { type: 'load'; device: 'webgpu' | 'wasm'; dtype: string; model: string }
  | { type: 'run'; id: number; bitmap: ImageBitmap; device: 'webgpu' | 'wasm'; dtype: string; model: string };

const post = (msg: unknown, transfer: Transferable[] = []) => (self as unknown as Worker).postMessage(msg, transfer);

let model: any = null;
let processor: any = null;
let loadedKey = '';

async function load(id: string, device: string, dtype: string) {
  const key = `${id}:${device}:${dtype}`;
  if (model && loadedKey === key) return;
  await model?.dispose?.();
  model = await AutoModel.from_pretrained(id, {
    device: device as any,
    dtype: dtype as any,
    progress_callback: (p: any) => {
      if (p.status === 'progress_total') post({ type: 'load', progress: p.progress });
    },
  });
  processor = await AutoProcessor.from_pretrained(id);
  loadedKey = key;
  post({ type: 'ready' });
}

let queue = Promise.resolve();
self.onmessage = (e: MessageEvent<Req>) => {
  const req = e.data;
  queue = queue.then(() => handle(req)).catch((err) => {
    post({ type: 'error', id: (req as any).id, message: String(err?.message ?? err) });
  });
};

async function handle(req: Req) {
  await load(req.model, req.device, req.dtype);
  if (req.type !== 'run') return;
  const { bitmap } = req;
  const w = bitmap.width, h = bitmap.height;
  // Modele en fazla 1024 px'lik kopya gider; maske sonra orijinal boyuta büyütülür
  const scale = Math.min(1, 1024 / Math.max(w, h));
  const cw = Math.round(w * scale), ch = Math.round(h * scale);
  const canvas = new OffscreenCanvas(cw, ch);
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(bitmap, 0, 0, cw, ch);
  bitmap.close();
  const data = ctx.getImageData(0, 0, cw, ch).data;
  const image = new RawImage(data, cw, ch, 4).rgb();

  post({ type: 'status', id: req.id, stage: 'infer' });
  const { pixel_values } = await processor(image);
  // Giriş adı modele göre değişiyor (ormbg: pixel_values, modnet: input)
  const out = await model({ [model.sessions?.model?.inputNames?.[0] ?? 'pixel_values']: pixel_values });
  const t = out.alphas ?? out[Object.keys(out)[0]];
  const [, , mh, mw] = t.dims;
  const src = t.data as Float32Array;
  const mask = new Uint8ClampedArray(mw * mh);
  for (let i = 0; i < mask.length; i++) mask[i] = src[i] * 255;
  post({ type: 'mask', id: req.id, mask, width: mw, height: mh }, [mask.buffer]);
}
