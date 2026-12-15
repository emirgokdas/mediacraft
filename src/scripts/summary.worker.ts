/// <reference lib="webworker" />
// Transkripti tarayıcıda çalışan bir dil modeliyle özetler (WebGPU).
// Her worker tek bir aday modeli dener. Model yüklenemezse ya da bozuk çıktı üretirse
// 'bad-model' mesajı gönderilir; ana sayfa bu worker'ı kapatıp temiz bir worker'da sıradakini dener
// (WebAssembly belleği bir kez büyüyünce küçülmediği için aynı worker'da ikinci model yüklemek güvenli değil).
import { pipeline, TextStreamer, InterruptableStoppingCriteria, StoppingCriteriaList, env } from '@huggingface/transformers';
import { LLM_CANDIDATES } from './llm-candidates';

env.allowLocalModels = false;

const post = (msg: unknown) => (self as unknown as Worker).postMessage(msg);

/** Bazı GPU'larda fp16 taşması "!!!!" ya da "的的的" gibi tekrarlar üretir. */
function isDegenerate(text: string) {
  // Boşluklar ve markdown işaretleri (tablo çizgileri, ayırıcılar) sayılmaz
  const t = text.replace(/[\s\-=_*|#:~`]+/g, '');
  if (t.length < 24) return false;
  return /(.)\1{14,}/.test(t) || /(.{2,6})\1{8,}/.test(t);
}

class BadModel extends Error {}

/** Küçük modellerin eklediği giriş/kapanış gevezeliğini temizler. */
function tidy(raw: string) {
  let t = raw.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
  // "Here is the summary:" / "Sure, here are..." gibi giriş satırı
  t = t.replace(/^(sure[,!.]?\s*)?(here('s| is| are)|below is|okay,? here)[^\n]*:\s*\n+/i, '');
  // Sondaki "(Note: ...)", "Note: ...", "Let me know..." paragrafları
  const paras = t.split(/\n{2,}/);
  while (paras.length > 1 && /^\(?\s*(note|notes|i have|i've|let me know|please note|feel free|hope this)/i.test(paras[paras.length - 1].trim())) paras.pop();
  return paras.join('\n\n').replace(/\n-{3,}\s*$/, '').trim();
}

let gen: any = null;

async function load(index: number) {
  if (gen) return gen;
  const c = LLM_CANDIDATES[index];
  post({ type: 'status', key: 'preparing' });
  try {
    gen = await pipeline('text-generation', c.model, {
      device: 'webgpu',
      dtype: c.dtype as any,
      ...(c.external ? { use_external_data_format: true } : {}),
      progress_callback: (p: any) => {
        if (p.status === 'progress_total') post({ type: 'load', progress: p.progress });
      },
    });
  } catch (err: any) {
    throw new BadModel(`load failed: ${err?.message ?? err}`);
  }
  return gen;
}

async function generate(index: number, system: string, user: string, stream: boolean) {
  const g = await load(index);
  const messages = [{ role: 'system', content: system }, { role: 'user', content: user }];
  const stopper = new InterruptableStoppingCriteria();
  const stopping_criteria = new StoppingCriteriaList();
  stopping_criteria.push(stopper);
  let acc = '';
  let bad = false;
  const streamer = new TextStreamer(g.tokenizer, {
    skip_prompt: true,
    skip_special_tokens: true,
    callback_function: (t: string) => {
      acc += t;
      if (!bad && isDegenerate(acc)) { bad = true; stopper.interrupt(); return; }
      if (stream && !bad) post({ type: 'partial', text: t });
    },
  });
  const out = await g(messages, { max_new_tokens: 700, do_sample: false, repetition_penalty: 1.1, streamer, stopping_criteria });
  const msgs = out[0].generated_text;
  const text = tidy(String(Array.isArray(msgs) ? msgs.at(-1).content : msgs));
  if (bad || isDegenerate(text) || !text) throw new BadModel('degenerate output');
  return text;
}

function split(text: string, maxChars: number) {
  const sentences = text.match(/[^.!?。！？]+[.!?。！？]*\s*/g) ?? [text];
  const parts: string[] = [];
  let cur = '';
  for (const s of sentences) {
    if (cur && cur.length + s.length > maxChars) { parts.push(cur); cur = ''; }
    cur += s;
  }
  if (cur.trim()) parts.push(cur);
  return parts;
}

type Req = { type: 'summarize'; index: number; text: string; system: string; task: string; notesPrompt: string };

self.onmessage = async (e: MessageEvent<Req>) => {
  const { index, text, system, task, notesPrompt } = e.data;
  try {
    const parts = split(text, 6000);
    let input = text;
    if (parts.length > 1) {
      const notes: string[] = [];
      for (let i = 0; i < parts.length; i++) {
        post({ type: 'status', key: 'sumReadingPart', i: i + 1, n: parts.length });
        notes.push(await generate(index, notesPrompt, `Transcript part:\n"""\n${parts[i]}\n"""`, false));
      }
      input = notes.join('\n');
    }
    post({ type: 'status', key: 'sumWriting' });
    const result = await generate(index, system, `Transcript${parts.length > 1 ? ' notes' : ''}:\n"""\n${input}\n"""\n\nTask: ${task}`, true);
    post({ type: 'done', text: result });
  } catch (err: any) {
    if (err instanceof BadModel) post({ type: 'bad-model', index, reason: err.message });
    else post({ type: 'error', message: err?.message ?? String(err) });
  }
};
