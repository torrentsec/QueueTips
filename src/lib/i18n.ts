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
export const t = (bi: Bi): string => bi[lang] || bi.en;

/** Escape text for safe insertion into HTML. */
export const esc = (s: string): string =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
