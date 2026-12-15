// Telefonlar için bulut transkripsiyonu: ses ~28 saniyelik parçalara bölünüp (mümkünse sessiz bir yerden)
// WAV olarak /api/transcribe'a gönderilir; Cloudflare Workers AI'daki Whisper large-v3-turbo yazıya çevirir.
// Parçalar sırayla gider, yani telefonun belleğinde aynı anda yalnızca birkaç saniyelik ses bulunur.

const RATE = 16000;
const MAX = 28 * RATE;       // parça üst sınırı
const SEARCH = 4 * RATE;     // sonundaki bu aralıkta en sessiz yeri ara
const WIN = RATE / 20;       // 50 ms

export class CloudError extends Error {
  constructor(public code: 'busy' | 'failed' | 'offline') { super(code); }
}

export type Seg = { start: number; end: number; text: string };

/** Gelen sesi biriktirir, ~28 sn dolunca sessiz bir noktadan keser. */
export class Chunker {
  private buf = new Float32Array(MAX * 2);
  private len = 0;
  private offset = 0; // kesilen parçaların toplam süresi (sn)
  constructor(private send: (pcm: Float32Array, startSec: number) => Promise<void>) {}

  async push(pcm: Float32Array) {
    if (this.len + pcm.length > this.buf.length) {
      const bigger = new Float32Array(Math.max(this.buf.length * 2, this.len + pcm.length));
      bigger.set(this.buf.subarray(0, this.len));
      this.buf = bigger;
    }
    this.buf.set(pcm, this.len);
    this.len += pcm.length;
    while (this.len >= MAX) await this.cut(this.quietPoint());
  }

  async flush() {
    if (this.len > RATE * 0.3) await this.cut(this.len);
    this.len = 0;
  }

  private quietPoint() {
    let best = MAX, bestE = Infinity;
    for (let s = MAX - SEARCH; s + WIN <= MAX; s += WIN / 2) {
      let e = 0;
      for (let i = s; i < s + WIN; i++) e += this.buf[i] * this.buf[i];
      if (e < bestE) { bestE = e; best = s + WIN / 2; }
    }
    return best;
  }

  private async cut(n: number) {
    const piece = this.buf.slice(0, n);
    this.buf.copyWithin(0, n, this.len);
    this.len -= n;
    const start = this.offset;
    this.offset += n / RATE;
    await this.send(piece, start);
  }
}

export function toWav(pcm: Float32Array) {
  const out = new DataView(new ArrayBuffer(44 + pcm.length * 2));
  const w = (o: number, s: string) => { for (let i = 0; i < s.length; i++) out.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); out.setUint32(4, 36 + pcm.length * 2, true); w(8, 'WAVE');
  w(12, 'fmt '); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 1, true);
  out.setUint32(24, RATE, true); out.setUint32(28, RATE * 2, true); out.setUint16(32, 2, true); out.setUint16(34, 16, true);
  w(36, 'data'); out.setUint32(40, pcm.length * 2, true);
  for (let i = 0; i < pcm.length; i++) out.setInt16(44 + i * 2, Math.max(-1, Math.min(1, pcm[i])) * 0x7fff, true);
  return new Blob([out.buffer], { type: 'audio/wav' });
}

/** Tek bir parçayı yazıya çevirir; geçici hatalarda bir kez yeniden dener. */
export async function transcribePiece(pcm: Float32Array, startSec: number, opts: { language?: string; task: string }): Promise<Seg[]> {
  const q = new URLSearchParams({ task: opts.task });
  if (opts.language) q.set('lang', opts.language);
  const body = toWav(pcm);
  for (let attempt = 0; attempt < 2; attempt++) {
    let res: Response;
    try {
      res = await fetch(`/api/transcribe?${q}`, { method: 'POST', headers: { 'content-type': 'audio/wav' }, body });
    } catch {
      if (attempt) throw new CloudError('offline');
      continue;
    }
    if (res.status === 429) throw new CloudError('busy');
    if (!res.ok) { if (attempt) throw new CloudError('failed'); continue; }
    const j = await res.json();
    const dur = pcm.length / RATE;
    const segs: Seg[] = (j.segments ?? [])
      .map((s: any) => ({ start: startSec + Math.max(0, +s.start || 0), end: startSec + Math.min(dur, +s.end || dur), text: String(s.text ?? '').trim() }))
      .filter((s: Seg) => s.text);
    if (!segs.length && String(j.text ?? '').trim()) segs.push({ start: startSec, end: startSec + dur, text: String(j.text).trim() });
    return segs;
  }
  throw new CloudError('failed');
}
