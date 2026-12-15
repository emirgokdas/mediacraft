// Akış halinde örnekleme hızı dönüştürücü: herhangi bir hızdan 16 kHz mono'ya.
// Kutu filtresi (çevredeki örneklerin ortalaması) aliasing'i azaltır; konuşma tanıma için yeterli kalitededir.
export const TARGET_RATE = 16000;

export function makeResampler(inRate: number, outRate = TARGET_RATE) {
  if (inRate === outRate) return (x: Float32Array) => x;
  const ratio = inRate / outRate;
  const half = Math.max(0, Math.floor(ratio / 2));
  let pos = 1;
  let last = 0;
  return (input: Float32Array) => {
    const buf = new Float32Array(input.length + 1);
    buf[0] = last;
    buf.set(input, 1);
    const out = new Float32Array(Math.ceil((buf.length - pos) / ratio) + 1);
    let n = 0;
    while (pos < buf.length - 1) {
      const i = Math.round(pos);
      let acc = 0, cnt = 0;
      for (let k = Math.max(0, i - half); k <= Math.min(buf.length - 1, i + half); k++) { acc += buf[k]; cnt++; }
      out[n++] = acc / cnt;
      pos += ratio;
    }
    pos -= buf.length - 1;
    last = buf[buf.length - 1];
    return out.subarray(0, n);
  };
}
