import type { Bi, Lang } from '../types';

const KEY = 'qt:lang';
let lang: Lang = (localStorage.getItem(KEY) as Lang) === 'en' ? 'en' : 'ko';
const listeners: (() => void)[] = [];

export const getLang = (): Lang => lang;
export function setLang(l: Lang): void {
  lang = l;
  localStorage.setItem(KEY, l);
  document.documentElement.lang = l;
  listeners.forEach((f) => f());
}
export const onLangChange = (f: () => void): void => { listeners.push(f); };
type Transform = (text: string, lang: Lang) => string;
let transform: Transform = (x) => x;
/** Set once at start-up: adapts every displayed string to the active CV's country (see lib/spelling localise). */
export const setTransform = (f: Transform): void => { transform = f; };
export const t = (bi: Bi): string => transform(bi[lang] || bi.en, lang);
/** Translate without the country swap: for product-level text that names every country (About, footer, page title). */
export const tr = (bi: Bi): string => bi[lang] || bi.en;
/** Localise a plain English string (content written in UK English) for the active country. */
export const L = (s: string): string => transform(s, 'en');

/** Escape text for safe insertion into HTML. */
export const esc = (s: string): string =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
