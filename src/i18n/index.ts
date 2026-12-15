// Dil sözlükleri ve yardımcılar: yerelleştirilmiş adresler, hreflang alternatifleri, basit zengin metin.
import { SITE } from '../config';
import { LANGS, DEFAULT_LANG, type Dict, type Lang, type PageId, type ToolKey, type LegalKey } from './types';
import en from './en';
import tr from './tr';
import de from './de';
import es from './es';
import fr from './fr';
import pt from './pt';

export { LANGS, DEFAULT_LANG };
export type { Dict, Lang, PageId, ToolKey, LegalKey };

export const DICTS: Record<Lang, Dict> = { en, tr, de, es, fr, pt };
export const TOOL_KEYS: ToolKey[] = ['audio', 'live', 'srt', 'video', 'whatsapp', 'mp3', 'meeting', 'lecture', 'bgremove', 'compress', 'resize', 'metadata', 'heic', 'pfp', 'pfp_instagram', 'pfp_whatsapp', 'pfp_x', 'pfp_linkedin', 'pfp_tiktok', 'pfp_youtube'];
export const LEGAL_KEYS: LegalKey[] = ['about', 'privacy', 'terms', 'contact'];

/** Bir sayfanın verilen dildeki adresi. İngilizce kökte kalır, diğer diller /tr/ gibi önekli. */
export function pageUrl(lang: Lang, page: PageId) {
  const d = DICTS[lang];
  const prefix = lang === DEFAULT_LANG ? '/' : `/${lang}/`;
  if (page === 'home') return prefix;
  const [kind, key] = page.split(':') as ['tool' | 'legal', string];
  const slug = kind === 'tool' ? d.tools[key as ToolKey].slug : d.legal[key as LegalKey].slug;
  return `${prefix}${slug}/`;
}

/** Tüm dillerdeki karşılıklar (hreflang ve dil menüsü için). */
export function alternates(page: PageId) {
  return LANGS.map((l) => ({ lang: l, hreflang: DICTS[l].htmlLang, href: pageUrl(l, page), name: DICTS[l].nativeName }));
}

/** {site}, {email}, {contact} yer tutucularını doldurur. */
export function fill(text: string, lang: Lang) {
  return text
    .replaceAll('{site}', SITE.name)
    .replaceAll('{email}', SITE.contactEmail)
    .replaceAll('{contact}', pageUrl(lang, 'legal:contact'));
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** **kalın** ve [metin](url) destekleyen güvenli HTML. */
export function rich(text: string, lang: Lang) {
  return esc(fill(text, lang))
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label, href) => {
      const external = /^https?:/.test(href);
      return `<a href="${href}"${external ? ' rel="nofollow noopener"' : ''}>${label}</a>`;
    });
}

/** Düz metin (schema.org, meta etiketleri için): işaretleri kaldırır. */
export function plain(text: string, lang: Lang) {
  return fill(text, lang).replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
}

/** Whisper dil adı → ISO kodu (dil adlarını Intl ile yerelleştirmek için). */
export const WHISPER_LANGS: [string, string][] = [
  ['english', 'en'], ['spanish', 'es'], ['french', 'fr'], ['german', 'de'], ['italian', 'it'], ['portuguese', 'pt'],
  ['dutch', 'nl'], ['turkish', 'tr'], ['russian', 'ru'], ['ukrainian', 'uk'], ['polish', 'pl'], ['arabic', 'ar'],
  ['hindi', 'hi'], ['japanese', 'ja'], ['korean', 'ko'], ['chinese', 'zh'], ['indonesian', 'id'], ['vietnamese', 'vi'],
  ['swedish', 'sv'], ['greek', 'el'], ['czech', 'cs'], ['romanian', 'ro'], ['hebrew', 'he'], ['persian', 'fa'],
  ['azerbaijani', 'az'], ['danish', 'da'], ['finnish', 'fi'], ['norwegian', 'no'], ['hungarian', 'hu'], ['thai', 'th'],
];

/** Dil seçim listesi, sayfa dilinde adlarla ve alfabetik sırayla. */
export function spokenLanguageOptions(lang: Lang) {
  const names = new Intl.DisplayNames([DICTS[lang].htmlLang], { type: 'language' });
  return WHISPER_LANGS
    .map(([value, code]) => {
      const n = names.of(code) ?? value;
      return { value, code, label: n.charAt(0).toLocaleUpperCase(DICTS[lang].htmlLang) + n.slice(1) };
    })
    .sort((a, b) => a.label.localeCompare(b.label, DICTS[lang].htmlLang));
}
