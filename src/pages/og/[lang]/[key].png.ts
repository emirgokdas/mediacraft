// Paylaşım görselleri (1200×630): her dil için ana sayfa ve her araç. Derleme sırasında üretilir.
// WhatsApp, X, LinkedIn ve Facebook'ta bağlantı paylaşılınca bu kart görünür.
import type { APIRoute, GetStaticPaths } from 'astro';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DICTS, LANGS, TOOL_KEYS, type Lang, type ToolKey } from '../../../i18n';

const font = (pkg: string, file: string) => readFileSync(join(process.cwd(), 'node_modules/@fontsource', pkg, 'files', file));
let fonts: any[] | null = null;
const loadFonts = () => (fonts ??= [
  { name: 'Display', data: font('bricolage-grotesque', 'bricolage-grotesque-latin-700-normal.woff'), weight: 700, style: 'normal' },
  { name: 'DisplayExt', data: font('bricolage-grotesque', 'bricolage-grotesque-latin-ext-700-normal.woff'), weight: 700, style: 'normal' },
  { name: 'Body', data: font('instrument-sans', 'instrument-sans-latin-500-normal.woff'), weight: 500, style: 'normal' },
  { name: 'BodyExt', data: font('instrument-sans', 'instrument-sans-latin-ext-500-normal.woff'), weight: 500, style: 'normal' },
]);

export const getStaticPaths: GetStaticPaths = () =>
  LANGS.flatMap((lang) => ['home', ...TOOL_KEYS].map((key) => ({ params: { lang, key } })));

const h = (type: string, style: Record<string, unknown>, children?: unknown) => ({ type, props: { style, children } });
const stripEmoji = (s: string) => s.replace(/^[\p{Extended_Pictographic}️‍\s]+/u, '');

// Logodaki ses dalgası çubukları; ortadaki kehribar
const LOGO = [28, 15.5, 21, 15.5, 28];
const WAVE = [34, 58, 82, 46, 96, 62, 38, 72, 90, 52, 30, 64, 86, 42, 68, 94, 50, 32];

export const GET: APIRoute = async ({ params }) => {
  const lang = params.lang as Lang;
  const key = params.key as 'home' | ToolKey;
  const d = DICTS[lang];
  const title = key === 'home' ? d.home.h1 : d.tools[key].card.title;
  const sub = key === 'home' ? d.meta.homeDescription : d.tools[key].card.description;
  const badges = d.badges.slice(0, 3).map(stripEmoji);

  // Satori dolguyu genişliğe ekliyor; bu yüzden dış kutu dolgusuz, iç kutu kenar boşluklu
  const tree = h('div', { width: 1200, height: 630, display: 'flex', background: '#0F2A2E', fontFamily: 'Body, BodyExt', color: '#E6EFED' }, [h('div', { width: 1056, height: 502, margin: '64px 72px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }, [
    h('div', { display: 'flex', alignItems: 'center', gap: 16 }, [
      h('div', { display: 'flex', alignItems: 'flex-start', gap: 6 },
        LOGO.map((v, i) => h('div', { width: 9, height: v * 1.6, borderRadius: 5, background: i === 2 ? '#F2A33A' : '#F4F7F5' }))),
      h('div', { fontFamily: 'Display, DisplayExt', fontSize: 38, color: '#F4F7F5', letterSpacing: -1 }, 'MediaCraft'),
    ]),
    h('div', { display: 'flex', flexDirection: 'column', gap: 22, maxWidth: 900 }, [
      h('div', { fontFamily: 'Display, DisplayExt', fontSize: title.length > 34 ? 66 : 80, lineHeight: 1.04, color: '#F4F7F5', letterSpacing: -2 }, title),
      h('div', { fontSize: 32, lineHeight: 1.35, color: '#A9C0BC' }, sub),
    ]),
    h('div', { display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }, [
      h('div', { display: 'flex', gap: 12 },
        badges.map((b) => h('div', { fontSize: 24, padding: '9px 18px', borderRadius: 999, border: '2px solid #2C5A5C', color: '#DCE8E5' }, b))),
      h('div', { display: 'flex', alignItems: 'center', gap: 6, height: 70 },
        WAVE.map((v, i) => h('div', { width: 8, height: Math.round(v * 0.7), borderRadius: 4, background: i % 7 === 3 ? '#F2A33A' : '#3E7E7A' }))),
    ]),
  ])]);

  const svg = await satori(tree as any, { width: 1200, height: 630, fonts: loadFonts() });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  return new Response(png, { headers: { 'content-type': 'image/png' } });
};
