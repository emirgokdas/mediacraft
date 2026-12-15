/// <reference lib="webworker" />
// Whisper modelini ayrı bir thread'de çalıştırır, böylece sayfa donmaz.
// İstekler sırayla işlenir (GPU'da aynı anda iki çıkarım çalışmasın diye).
import { pipeline, WhisperTextStreamer, env } from '@huggingface/transformers';

env.allowLocalModels = false; // modeller Hugging Face CDN'den gelir, tarayıcı cache'ine yazılır

type Common = {
  model: string;
  device: 'webgpu' | 'wasm';
  dtype: Record<string, string> | string;
  language: string | null;
  task: 'transcribe' | 'translate';
};
type FileReq = Common & { type: 'transcribe'; audio: Float32Array; duration: number };
type SegmentReq = Common & { type: 'segment'; id: number; audio: Float32Array; start: number; end: number };
type LoadReq = Common & { type: 'load' };
type Req = FileReq | SegmentReq | LoadReq;

const post = (msg: unknown) => (self as unknown as Worker).postMessage(msg);

// Whisper'ın "sürü sürü sürü…" gibi döngülere girmesini engelleyen üretim ayarları.
// no_repeat_ngram_size: aynı 6 token'lık dizi ikinci kez üretilemez (gerçek konuşmada çok nadir);
// repetition_penalty: hafif; daha yüksek değerler doğal tekrarları da bozar.
let lastSegNorm = '';
const ANTI_LOOP = { no_repeat_ngram_size: 6, repetition_penalty: 1.08 };

/**
 * Güvenlik ağı: yine de kaçan tekrarları temizler. Aynı kelime ya da 2-4 kelimelik ifade art arda 3'ten fazla
 * geçiyorsa en fazla 2 kez bırakılır ("evet evet" doğal kalır, "sürü sürü sürü sürü…" kısalır).
 */
function collapseRepeats(text: string) {
  let t = text;
  for (let n = 4; n >= 1; n--) {
    const unit = `((?:\\S+\\s+){${n - 1}}\\S+?)`;
    const re = new RegExp(`(?<!\\S)${unit}([\\s,.!?;:…-]+\\1(?=[\\s,.!?;:…-]|$)){3,}`, 'giu');
    t = t.replace(re, (_m, u) => `${u} ${u}`);
  }
  return t.replace(/\s{2,}/g, ' ').trim();
}

let asr: any = null;
let loadedKey = '';

async function getPipeline(req: Common) {
  const key = `${req.model}|${req.device}|${JSON.stringify(req.dtype)}`;
  if (asr && loadedKey === key) return asr;
  if (asr?.dispose) await asr.dispose();
  asr = null;
  post({ type: 'status', key: 'preparing' });
  asr = await pipeline('automatic-speech-recognition', req.model, {
    device: req.device,
    dtype: req.dtype as any,
    progress_callback: (p: any) => {
      if (p.status === 'progress_total') {
        post({ type: 'load', progress: p.progress, loaded: p.loaded, total: p.total });
      }
    },
  });
  loadedKey = key;
  post({ type: 'ready' });
  return asr;
}

async function transcribeFile(req: FileReq) {
  const transcriber = await getPipeline(req);
  post({ type: 'status', key: 'transcribing' });

  const CHUNK = 30;
  const STRIDE = 5;
  const step = CHUNK - 2 * STRIDE;
  const totalWindows = Math.max(1, Math.ceil(Math.max(0, req.duration - CHUNK) / step) + 1);
  let doneWindows = 0;
  let windowText = '';

  const streamer = new WhisperTextStreamer(transcriber.tokenizer, {
    // Canlı önizleme pencere bazında, döngüler temizlenmiş olarak gönderilir
    callback_function: (text: string) => {
      windowText += text;
      post({ type: 'partial-window', text: collapseRepeats(windowText) });
    },
    on_finalize: () => {
      doneWindows++;
      post({ type: 'progress', progress: Math.min(99, (doneWindows / totalWindows) * 100) });
      post({ type: 'window-done', text: collapseRepeats(windowText) });
      windowText = '';
    },
  });

  const output = await transcriber(req.audio, {
    chunk_length_s: CHUNK,
    stride_length_s: STRIDE,
    return_timestamps: true,
    language: req.language,
    task: req.task,
    streamer,
    ...ANTI_LOOP,
  });
  const chunks = (output.chunks ?? [])
    .map((c: any) => ({ ...c, text: collapseRepeats(String(c.text ?? '')) }))
    .filter((c: any, i: number, arr: any[]) => c.text && !(i > 0 && c.text === arr[i - 1].text)); // art arda aynı satırı at
  post({ type: 'done', text: collapseRepeats(chunks.map((c: any) => c.text).join(' ')), chunks });
}

async function transcribeSegment(req: SegmentReq) {
  const transcriber = await getPipeline(req);
  const output = await transcriber(req.audio, { language: req.language, task: req.task, ...ANTI_LOOP });
  let text = collapseRepeats(String(output.text ?? ''));
  // Sessizlikte aynı cümleyi tekrar tekrar "duyma" halüsinasyonu: bir önceki segmentle birebir aynıysa at
  const norm = text.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  if (norm && norm === lastSegNorm) text = '';
  else if (norm) lastSegNorm = norm;
  post({ type: 'segment-done', id: req.id, start: req.start, end: req.end, text });
}

let queue: Promise<void> = Promise.resolve();
self.onmessage = (e: MessageEvent<Req>) => {
  const req = e.data;
  queue = queue.then(async () => {
    try {
      if (req.type === 'transcribe') await transcribeFile(req);
      else if (req.type === 'segment') await transcribeSegment(req);
      else if (req.type === 'load') await getPipeline(req);
    } catch (err: any) {
      post({ type: 'error', id: (req as any).id, message: err?.message ?? String(err) });
    }
  });
};
