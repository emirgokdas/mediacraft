// Fotoğraflardaki gizli bilgileri (EXIF, GPS, XMP, IPTC, yorumlar, yazılım izleri) yeniden sıkıştırmadan,
// bayt düzeyinde siler. Görüntü verisine dokunulmaz, kalite kaybı olmaz.
// Renk doğruluğu için ICC renk profili korunur; JPEG'de fotoğrafın yönü ayrı ve tek başına geri yazılır.

export type StripResult = { blob: Blob; removed: number; kind: 'jpeg' | 'png' | 'webp' };

export function sniff(b: Uint8Array): 'jpeg' | 'png' | 'webp' | 'heic' | 'other' {
  if (b[0] === 0xff && b[1] === 0xd8) return 'jpeg';
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'png';
  if (str(b, 0, 4) === 'RIFF' && str(b, 8, 4) === 'WEBP') return 'webp';
  if (str(b, 4, 4) === 'ftyp' && /hei|hev|mif1|msf1|avif/.test(str(b, 8, 4))) return 'heic';
  return 'other';
}

function str(b: Uint8Array, o: number, n: number) {
  let s = '';
  for (let i = 0; i < n && o + i < b.length; i++) s += String.fromCharCode(b[o + i]);
  return s;
}

// ---------- JPEG ----------
/** EXIF yön bilgisini okur (1 = normal). */
export function jpegOrientation(b: Uint8Array): number {
  let p = 2;
  while (p + 4 < b.length && b[p] === 0xff) {
    const m = b[p + 1];
    if (m === 0xda || m === 0xd9) break;
    const len = (b[p + 2] << 8) | b[p + 3];
    if (m === 0xe1 && str(b, p + 4, 6) === 'Exif\0\0') {
      const t = p + 10;
      const le = b[t] === 0x49;
      const u16 = (o: number) => (le ? b[o] | (b[o + 1] << 8) : (b[o] << 8) | b[o + 1]);
      const u32 = (o: number) => (le ? (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16)) + b[o + 3] * 2 ** 24 : b[o] * 2 ** 24 + ((b[o + 1] << 16) | (b[o + 2] << 8) | b[o + 3]));
      const ifd = t + u32(t + 4);
      const n = u16(ifd);
      for (let i = 0; i < n; i++) {
        const e = ifd + 2 + i * 12;
        if (e + 12 > b.length) break;
        if (u16(e) === 0x0112) return u16(e + 8);
      }
    }
    p += 2 + len;
  }
  return 1;
}

/** Yalnızca yön etiketini içeren en küçük EXIF bloğu (fotoğraf yan dönmesin diye). */
function orientationApp1(o: number) {
  const tiff = [0x4d, 0x4d, 0, 0x2a, 0, 0, 0, 8, 0, 1, 0x01, 0x12, 0, 3, 0, 0, 0, 1, 0, o, 0, 0, 0, 0, 0, 0, 0, 0];
  const body = [...'Exif\0\0'].map((c) => c.charCodeAt(0)).concat(tiff);
  const len = body.length + 2;
  return new Uint8Array([0xff, 0xe1, len >> 8, len & 0xff, ...body]);
}

function stripJpeg(b: Uint8Array): StripResult {
  const out: Uint8Array[] = [b.subarray(0, 2)];
  let removed = 0;
  const orient = jpegOrientation(b);
  let p = 2;
  let insertedOrient = false;
  while (p < b.length) {
    if (b[p] !== 0xff) throw new Error('bad jpeg');
    const m = b[p + 1];
    if (m === 0xff) { p++; continue; } // dolgu
    if (m === 0xda) {
      // Görüntü verisi EOI (FFD9) işaretine kadar olduğu gibi kalır. EOI'den sonra eklenmiş
      // ikinci görüntüler (iPhone derinlik/HDR haritaları, kendi EXIF'leriyle birlikte) atılır.
      let e = p + 2;
      while (e + 1 < b.length && !(b[e] === 0xff && b[e + 1] === 0xd9)) e++;
      out.push(b.subarray(p, Math.min(b.length, e + 2)));
      if (e + 2 < b.length) removed++;
      break;
    }
    if (m === 0xd8 || (m >= 0xd0 && m <= 0xd7) || m === 0x01) { out.push(b.subarray(p, p + 2)); p += 2; continue; }
    const len = (b[p + 2] << 8) | b[p + 3];
    const seg = b.subarray(p, p + 2 + len);
    // Korunanlar: APP0 (JFIF), APP2 (ICC renk profili), APP14 (Adobe renk dönüşümü) ve tüm görüntü işaretçileri
    const isApp = m >= 0xe0 && m <= 0xef;
    const keep = !isApp || m === 0xe0 || m === 0xee || (m === 0xe2 && str(b, p + 4, 11) === 'ICC_PROFILE');
    if (m === 0xfe) removed++; // yorum
    else if (keep) {
      out.push(seg);
      if (m === 0xe0 && !insertedOrient && orient !== 1) { out.push(orientationApp1(orient)); insertedOrient = true; }
    } else removed++;
    p += 2 + len;
  }
  if (orient !== 1 && !insertedOrient) out.splice(1, 0, orientationApp1(orient));
  return { blob: new Blob(out as BlobPart[], { type: 'image/jpeg' }), removed, kind: 'jpeg' };
}

// ---------- PNG ----------
const PNG_KEEP = new Set(['IHDR', 'PLTE', 'IDAT', 'IEND', 'tRNS', 'gAMA', 'cHRM', 'sRGB', 'iCCP', 'sBIT', 'pHYs', 'bKGD', 'acTL', 'fcTL', 'fdAT', 'cICP']);
function stripPng(b: Uint8Array): StripResult {
  const out: Uint8Array[] = [b.subarray(0, 8)];
  let removed = 0;
  let p = 8;
  while (p + 8 <= b.length) {
    const len = ((b[p] << 24) >>> 0) + ((b[p + 1] << 16) | (b[p + 2] << 8) | b[p + 3]);
    const type = str(b, p + 4, 4);
    const end = p + 12 + len;
    if (PNG_KEEP.has(type)) out.push(b.subarray(p, end));
    else removed++;
    p = end;
    if (type === 'IEND') break;
  }
  return { blob: new Blob(out as BlobPart[], { type: 'image/png' }), removed, kind: 'png' };
}

// ---------- WebP ----------
function stripWebp(b: Uint8Array): StripResult {
  const chunks: Uint8Array[] = [];
  let removed = 0;
  let p = 12;
  while (p + 8 <= b.length) {
    const type = str(b, p, 4);
    const len = b[p + 4] | (b[p + 5] << 8) | (b[p + 6] << 16) | (b[p + 7] << 24);
    const end = p + 8 + len + (len & 1);
    if (type === 'EXIF' || type === 'XMP ') removed++;
    else {
      const c = b.slice(p, end);
      if (type === 'VP8X') c[8] &= ~(0x08 | 0x04); // EXIF ve XMP bayraklarını kapat
      chunks.push(c);
    }
    p = end;
  }
  const size = chunks.reduce((s, c) => s + c.length, 4);
  const head = new Uint8Array(12);
  head.set(b.subarray(0, 4));
  new DataView(head.buffer).setUint32(4, size, true);
  head.set(b.subarray(8, 12), 8);
  return { blob: new Blob([head, ...chunks] as BlobPart[], { type: 'image/webp' }), removed, kind: 'webp' };
}

export function stripMetadata(bytes: Uint8Array): StripResult | null {
  const k = sniff(bytes);
  if (k === 'jpeg') return stripJpeg(bytes);
  if (k === 'png') return stripPng(bytes);
  if (k === 'webp') return stripWebp(bytes);
  return null;
}
