// Cloudflare Pages Function: POST /api/summarize
// Telefonlarda (ve yerel model çalıştıramayan tarayıcılarda) özeti Cloudflare Workers AI üretir.
// İstem sunucuda kurulur; istemci yalnızca metni, profili ve dili gönderir, böylece uç nokta genel bir LLM vekiline dönüşmez.
// Metin kaydedilmez, loglanmaz.
import { PROFILES, buildPrompt, NOTES_PROMPT, type ProfileId } from '../../src/scripts/summary-prompts';

interface Env { AI: { run(model: string, input: unknown): Promise<any> } }
type PagesFunction<E> = (ctx: { request: Request; env: E }) => Promise<Response>;

const MODELS = [
  '@cf/qwen/qwen3-30b-a3b-fp8',            // çok dilli (Türkçe iyi), ucuz
  '@cf/meta/llama-4-scout-17b-16e-instruct',
  '@cf/meta/llama-3.1-8b-instruct-fp8-fast',
];
const MAX_CHARS = 24000;
const ALLOWED = /^https:\/\/([a-z0-9-]+\.)?(getmediacraft\.com|mediacraft\.pages\.dev)$|^http:\/\/localhost(:\d+)?$/;
const LANG_RE = /^[A-Za-z ]{2,30}$/;

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const origin = request.headers.get('origin') ?? '';
  if (!ALLOWED.test(origin)) return json(403, { error: 'origin' });
  if (!env.AI) return json(503, { error: 'unavailable' });

  let body: any;
  try { body = await request.json(); } catch { return json(400, { error: 'bad-json' }); }
  const text = String(body?.text ?? '');
  const kind = body?.kind === 'notes' ? 'notes' : 'final';
  const profile = PROFILES.find((p) => p.id === (body?.profile as ProfileId));
  const lang = typeof body?.lang === 'string' && LANG_RE.test(body.lang) ? body.lang : null;
  if (!text.trim() || text.length > MAX_CHARS) return json(400, { error: 'length' });
  if (kind === 'final' && !profile) return json(400, { error: 'profile' });

  let messages;
  if (kind === 'notes') {
    messages = [
      { role: 'system', content: NOTES_PROMPT },
      { role: 'user', content: `Transcript part:\n"""\n${text}\n"""\n/no_think` },
    ];
  } else {
    const p = buildPrompt(profile!, lang);
    messages = [
      { role: 'system', content: p.system },
      { role: 'user', content: `${p.user(text, !!body?.fromNotes)}\n/no_think` },
    ];
  }

  for (const model of MODELS) {
    try {
      const stream = await env.AI.run(model, { messages, stream: true, max_tokens: 1800, temperature: 0.2 });
      return new Response(stream as ReadableStream, {
        headers: { 'content-type': 'text/event-stream', 'cache-control': 'no-store', 'x-model': model },
      });
    } catch (err: any) {
      const msg = String(err?.message ?? err);
      // Günlük ücretsiz kota doldu: diğer modeller de aynı kotayı kullanır
      if (/neuron|quota|limit|4006|3036/i.test(msg)) return json(429, { error: 'quota' });
      // model yoksa / geçici hata: sıradakini dene
    }
  }
  return json(502, { error: 'model' });
};
