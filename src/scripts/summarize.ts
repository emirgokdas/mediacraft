// Özet profilleri ve özet motorları.
// Motorlar: Chrome Prompt API (Gemini Nano), WebGPU'da yerel dil modeli, Cloudflare Workers AI (bulut; telefonlar için), Chrome Summarizer API.
import { detectDevice } from './whisper-client';
import { LLM_CANDIDATES } from './llm-candidates';
import { PROFILES, profileById, buildPrompt, splitText, rules, NOTES_PROMPT, type Profile, type ProfileId } from './summary-prompts';
export { PROFILES, profileById, type Profile, type ProfileId };

export type Engine = 'prompt' | 'llm' | 'summarizer' | 'cloud';

/** Metin büyük ihtimalle İngilizce mi? */
export function looksEnglish(text: string) {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return false;
  const common = words.filter((w) => /^(the|and|is|are|to|of|a|in|that|it|you|we|this|for|with)$/.test(w)).length;
  return common / words.length > 0.08;
}

const G = globalThis as any;
let enginesCache: Promise<Engine[]> | null = null;

export function detectEngines(): Promise<Engine[]> {
  enginesCache ??= (async () => {
    const list: Engine[] = [];
    if (G.LanguageModel) {
      try {
        const a = await G.LanguageModel.availability({ expectedOutputs: [{ type: 'text', languages: ['en'] }] });
        if (a && a !== 'unavailable') list.push('prompt');
      } catch { /* yok */ }
    }
    if ((await detectDevice()).device === 'webgpu') list.push('llm');
    if (G.Summarizer) {
      try {
        const a = await G.Summarizer.availability({ type: 'key-points', format: 'markdown', length: 'medium', outputLanguage: 'en' });
        if (a && a !== 'unavailable') list.push('summarizer');
      } catch { /* yok */ }
    }
    // Sunucu tarafı (Cloudflare Workers AI): her cihazda, özellikle telefonlarda çalışır
    if (location.protocol.startsWith('http')) list.push('cloud');
    return list;
  })();
  return enginesCache;
}

/** İngilizce metinde Chrome'un yerleşik modeli, diğer dillerde her dili bilen yerel model öncelikli. */
export function pickEngine(engines: Engine[], text: string): Engine | null {
  const order: Engine[] = looksEnglish(text) ? ['prompt', 'llm', 'cloud', 'summarizer'] : ['llm', 'cloud', 'prompt', 'summarizer'];
  return order.find((e) => engines.includes(e)) ?? null;
}

/** Sözlükte karşılığı olan hata */
export class SummaryError extends Error {
  constructor(public key: string) { super(key); }
}

export interface SummaryCallbacks {
  /** Durum anahtarı (sözlükteki wizard anahtarı) ve parametreleri */
  onStatus(key: string, params?: Record<string, string | number>): void;
  onProgress?(pct: number): void;
  onPartial(text: string): void;
}

/** Özetin yazılacağı dil: kullanıcı seçimi > Whisper'a verilen dil > metinden tahmin. */
export function resolveLanguage(choice: 'same' | 'english', spoken: string | null, text: string) {
  if (choice === 'english') return 'English';
  if (spoken) return spoken.charAt(0).toUpperCase() + spoken.slice(1);
  if (/[ğışİĞŞ]/.test(text) || /\b(ve|bir|bu|için|ile|ama|çok)\b/i.test(text)) return 'Turkish';
  if (looksEnglish(text)) return 'English';
  return null; // bilinmiyor: "transkriptle aynı dilde"
}

// --- Chrome Prompt API ---
async function viaPrompt(text: string, profile: Profile, lang: string | null, cb: SummaryCallbacks) {
  const LM = G.LanguageModel;
  const monitor = (m: any) => m.addEventListener('downloadprogress', (e: any) => {
    cb.onProgress?.(e.loaded * 100);
    cb.onStatus('sumChromeDownloading', { p: Math.round(e.loaded * 100) });
  });
  const make = (system: string) => LM.create({ initialPrompts: [{ role: 'system', content: system }], monitor });

  cb.onStatus('sumPreparingChrome');
  const prompt = buildPrompt(profile, lang);
  const session = await make(prompt.system);
  const quota: number = session.inputQuota ?? session.maxTokens ?? 4000;
  const maxChars = Math.max(3000, Math.floor(quota * 2.2));

  let input = text;
  const parts = splitText(text, maxChars);
  if (parts.length > 1) {
    const notes: string[] = [];
    for (let i = 0; i < parts.length; i++) {
      cb.onStatus('sumReadingPart', { i: i + 1, n: parts.length });
      const s = await make(NOTES_PROMPT);
      notes.push(await s.prompt(`Transcript part:\n"""\n${parts[i]}\n"""`));
      s.destroy?.();
    }
    input = notes.join('\n');
  }

  cb.onStatus('sumWriting');
  const userMsg = prompt.user(input, parts.length > 1);
  let acc = '';
  if (session.promptStreaming) {
    for await (const chunk of session.promptStreaming(userMsg)) {
      acc = chunk.startsWith(acc) ? chunk : acc + chunk; // eski sürümler tüm metni, yeniler parçayı gönderir
      cb.onPartial(acc);
    }
  } else {
    acc = await session.prompt(userMsg);
  }
  session.destroy?.();
  return acc;
}

// --- Chrome Summarizer API (sadece temel türler; profil bağlam olarak verilir) ---
async function viaSummarizer(text: string, profile: Profile, cb: SummaryCallbacks) {
  const S = G.Summarizer;
  cb.onStatus('sumPreparingChrome');
  const create = (type: string) => S.create({
    type, format: 'markdown', length: 'long', outputLanguage: 'en',
    sharedContext: 'A transcript of spoken audio, such as a meeting, lecture, interview or voice note.',
    monitor(m: any) {
      m.addEventListener('downloadprogress', (e: any) => {
        cb.onProgress?.(e.loaded * 100);
        cb.onStatus('sumChromeDownloading', { p: Math.round(e.loaded * 100) });
      });
    },
  });
  const summarizer = await create(profile.summarizerType);
  const quota: number = summarizer.inputQuota ?? 4000;
  let input = text;
  const parts = splitText(text, Math.max(3000, Math.floor(quota * 2.2)));
  if (parts.length > 1) {
    const partial = await create('key-points');
    const notes: string[] = [];
    for (let i = 0; i < parts.length; i++) {
      cb.onStatus('sumReadingPart', { i: i + 1, n: parts.length });
      notes.push(await partial.summarize(parts[i]));
    }
    partial.destroy?.();
    input = notes.join('\n');
  }
  cb.onStatus('sumWriting');
  let acc = '';
  const context = profile.prompt;
  if (summarizer.summarizeStreaming) {
    for await (const chunk of summarizer.summarizeStreaming(input, { context })) {
      acc = chunk.startsWith(acc) ? chunk : acc + chunk;
      cb.onPartial(acc);
    }
  } else {
    acc = await summarizer.summarize(input, { context });
  }
  summarizer.destroy?.();
  return acc;
}

// --- WebGPU yerel dil modeli ---
// Bozuk çıktı veren ya da yüklenemeyen modeller bu cihazda hatırlanır ve bir dahakine atlanır.
const BAD_KEY = 'mc-bad-llm';
function badModels(): string[] {
  try { return JSON.parse(localStorage.getItem(BAD_KEY) ?? '[]'); } catch { return []; }
}
function markBad(id: string) {
  try { localStorage.setItem(BAD_KEY, JSON.stringify([...new Set([...badModels(), id])])); } catch { /* yok say */ }
}
const candidateId = (i: number) => `${LLM_CANDIDATES[i].model}|${LLM_CANDIDATES[i].dtype}`;

let llmWorker: Worker | null = null;
let llmIndex = -1;

function runCandidate(index: number, text: string, system: string, task: string, cb: SummaryCallbacks) {
  if (!llmWorker || llmIndex !== index) {
    llmWorker?.terminate();
    llmWorker = new Worker(new URL('./summary.worker.ts', import.meta.url), { type: 'module' });
    llmIndex = index;
  }
  const w = llmWorker;
  return new Promise<{ ok: true; text: string } | { ok: false }>((resolve, reject) => {
    let acc = '';
    w.onmessage = (e) => {
      const m = e.data;
      if (m.type === 'status') cb.onStatus(m.key, m);
      else if (m.type === 'load') {
        cb.onProgress?.(m.progress);
        cb.onStatus('sumDownloadingModel', { p: Math.round(m.progress) });
      } else if (m.type === 'partial') { acc += m.text; cb.onPartial(acc); }
      else if (m.type === 'done') resolve({ ok: true, text: m.text });
      else if (m.type === 'bad-model') resolve({ ok: false });
      else if (m.type === 'error') reject(new Error(m.message));
    };
    w.onerror = () => resolve({ ok: false });
    w.postMessage({ type: 'summarize', index, text, system, task, notesPrompt: NOTES_PROMPT });
  });
}

async function viaLlm(text: string, profile: Profile, lang: string | null, cb: SummaryCallbacks) {
  const { system } = buildPrompt(profile, lang);
  const task = `${profile.prompt} ${rules(lang)}`;
  const bad = badModels();
  for (let i = 0; i < LLM_CANDIDATES.length; i++) {
    if (bad.includes(candidateId(i))) continue;
    const r = await runCandidate(i, text, system, task, cb);
    if (r.ok) return r.text;
    // Bu model bu cihazda çalışmıyor: işaretle, temiz bir worker'da sıradakini dene
    markBad(candidateId(i));
    llmWorker?.terminate();
    llmWorker = null;
    cb.onPartial('');
    cb.onStatus('sumSwitching');
  }
  throw new SummaryError('sumNoModel');
}

export async function summarize(
  text: string, profileId: ProfileId, engine: Engine, language: 'same' | 'english', spoken: string | null, cb: SummaryCallbacks,
) {
  const profile = profileById(profileId);
  const lang = resolveLanguage(language, spoken, text);
  if (engine === 'prompt') return viaPrompt(text, profile, lang, cb);
  if (engine === 'llm') return viaLlm(text, profile, lang, cb);
  if (engine === 'cloud') return viaCloud(text, profile, lang, cb);
  return viaSummarizer(text, profile, cb);
}

// --- Cloudflare Workers AI (/api/summarize) ---
async function cloudCall(body: Record<string, unknown>, onText?: (acc: string) => void) {
  let res: Response;
  try {
    res = await fetch('/api/summarize', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  } catch { throw new SummaryError('sumCloudOffline'); }
  if (res.status === 429) throw new SummaryError('sumCloudBusy');
  if (!res.ok || !res.body) throw new SummaryError('sumCloudFailed');
  // Workers AI akışı: "data: {"response":"..."}" satırları
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buf = '', acc = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += value;
    const lines = buf.split('\n');
    buf = lines.pop() ?? '';
    for (const line of lines) {
      const data = line.replace(/^data:\s*/, '').trim();
      if (!data || data === '[DONE]' || !line.startsWith('data:')) continue;
      try {
        const j = JSON.parse(data);
        const piece = j.response ?? j.choices?.[0]?.delta?.content ?? '';
        if (typeof piece === 'string' && piece) { acc += piece; onText?.(cleanCloud(acc)); }
      } catch { /* yarım satır */ }
    }
  }
  return cleanCloud(acc);
}

/** Düşünme bloklarını ve "İşte özet:" gibi girişleri temizler. */
function cleanCloud(raw: string) {
  let t = raw.replace(/<think>[\s\S]*?(<\/think>|$)/g, '').trim();
  t = t.replace(/^(sure[,!.]?\s*)?(here('s| is| are)|below is|okay,? here)[^\n]*:\s*\n+/i, '');
  return t.trim();
}

async function viaCloud(text: string, profile: Profile, lang: string | null, cb: SummaryCallbacks) {
  const parts = splitText(text, 20000);
  let input = text;
  if (parts.length > 1) {
    const notes: string[] = [];
    for (let i = 0; i < parts.length; i++) {
      cb.onStatus('sumReadingPart', { i: i + 1, n: parts.length });
      cb.onProgress?.((i / (parts.length + 1)) * 100);
      notes.push(await cloudCall({ kind: 'notes', text: parts[i] }));
    }
    input = notes.join('\n').slice(0, 20000);
  }
  cb.onStatus('sumWriting');
  const out = await cloudCall({ kind: 'final', text: input, profile: profile.id, lang, fromNotes: parts.length > 1 }, cb.onPartial);
  if (!out) throw new SummaryError('sumCloudFailed');
  return out;
}

/** Basit markdown → güvenli DOM (başlık, madde, onay kutusu, kalın). HTML enjekte etmez. */
export function renderMarkdown(target: HTMLElement, md: string) {
  target.innerHTML = '';
  let list: HTMLElement | null = null;
  const inline = (el: HTMLElement, text: string) => {
    // **kalın** kısımları <strong> yap, gerisi düz metin
    text.split(/(\*\*[^*]+\*\*)/g).forEach((part) => {
      if (/^\*\*[^*]+\*\*$/.test(part)) el.appendChild(document.createElement('strong')).textContent = part.slice(2, -2);
      else if (part) el.appendChild(document.createTextNode(part));
    });
  };
  for (const raw of md.split('\n')) {
    const line = raw.trim();
    if (!line) { list = null; continue; }
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    const check = line.match(/^[-*]\s+\[( |x|X)\]\s+(.*)$/);
    const bullet = line.match(/^([-*•]|\d+[.)])\s+(.*)$/);
    if (h) {
      list = null;
      inline(target.appendChild(document.createElement('h3')), h[2]);
    } else if (check) {
      if (!list || list.tagName !== 'UL' || !list.classList.contains('checklist')) {
        list = target.appendChild(document.createElement('ul'));
        list.className = 'checklist';
      }
      const li = list.appendChild(document.createElement('li'));
      const box = li.appendChild(document.createElement('input'));
      box.type = 'checkbox';
      box.checked = check[1].toLowerCase() === 'x';
      inline(li.appendChild(document.createElement('span')), check[2]);
    } else if (bullet) {
      if (!list || list.classList.contains('checklist')) list = target.appendChild(document.createElement('ul'));
      inline(list.appendChild(document.createElement('li')), bullet[2]);
    } else {
      list = null;
      inline(target.appendChild(document.createElement('p')), line);
    }
  }
}
