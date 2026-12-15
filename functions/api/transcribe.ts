// Cloudflare Pages Function: POST /api/transcribe?lang=tr&task=transcribe
// Telefonlarda tarayıcı Whisper modelini çalıştıramıyor (Safari sekmeyi kapatıyor). İstemci sesi
// en fazla ~30 saniyelik 16 kHz WAV parçalarına bölüp buraya gönderir; Workers AI yazıya çevirir.
// Ses kaydedilmez, loglanmaz.
interface Env { AI: { run(model: string, input: unknown): Promise<any> } }
type PagesFunction<E> = (ctx: { request: Request; env: E }) => Promise<Response>;

const MAX_BYTES = 1.2 * 1024 * 1024; // ~37 sn 16 kHz mono 16-bit
const ALLOWED = /^https:\/\/([a-z0-9-]+\.)?(getmediacraft\.com|mediacraft\.pages\.dev)$|^http:\/\/localhost(:\d+)?$/;
const json = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

function toBase64(bytes: Uint8Array) {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!ALLOWED.test(request.headers.get('origin') ?? '')) return json(403, { error: 'origin' });
  if (!env.AI) return json(503, { error: 'unavailable' });
  const url = new URL(request.url);
  const lang = url.searchParams.get('lang');
  const task = url.searchParams.get('task') === 'translate' ? 'translate' : 'transcribe';
  const bytes = new Uint8Array(await request.arrayBuffer());
  if (bytes.length < 1000 || bytes.length > MAX_BYTES) return json(400, { error: 'size' });
  if (String.fromCharCode(...bytes.subarray(0, 4)) !== 'RIFF') return json(400, { error: 'format' });

  const input: Record<string, unknown> = { audio: toBase64(bytes), task, vad_filter: true };
  if (lang && /^[a-z]{2,3}$/.test(lang)) input.language = lang;
  try {
    const r = await env.AI.run('@cf/openai/whisper-large-v3-turbo', input);
    return json(200, {
      text: r?.text ?? '',
      segments: (r?.segments ?? []).map((s: any) => ({ start: s.start, end: s.end, text: s.text })),
    });
  } catch (err: any) {
    const msg = String(err?.message ?? err);
    if (/neuron|quota|limit|4006|3036/i.test(msg)) return json(429, { error: 'quota' });
    return json(502, { error: 'model' });
  }
};
