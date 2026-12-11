/**
 * Interface language and translation
 * ==================================
 *
 * Every piece of interface text is a `Bi` pair, `{ en, ko }` (see content/ui.ts). This module holds
 * the chosen language, remembers it in localStorage, and turns a pair into the string to show.
 *
 * There are three translation functions, because there are three kinds of text:
 *
 *   t(bi)  interface text about the person's CV. Also adapted to the CV's target country: "CV" becomes
 *          "résumé" for the US, spelling switches to American, and so on. The adapting function is
 *          plugged in at start-up by main.ts (`setTransform`), so this module does not need to know
 *          about countries.
 *   tr(bi) product-level text that names every country (About page, footer, page title). Translated
 *          but never adapted, or "UK, US, Canada" would turn into "US, US, Canada".
 *   L(s)   a plain English string (example bullets, phrase bank) adapted to the country only.
 *
 * Pages that need to redraw when the language changes register with `onLangChange`.
 */

import type { Bi, Lang } from '../types';

const KEY = 'qt:lang';

/** Korean is the default: the site is for Korean speakers; English is one click away. */
let lang: Lang = localStorage.getItem(KEY) === 'en' ? 'en' : 'ko';
const listeners: (() => void)[] = [];

/** The current interface language. */
export const getLang = (): Lang => lang;

/** Switch language: remember it, update <html lang> for screen readers and fonts, and notify listeners. */
export function setLang(next: Lang): void {
  lang = next;
  localStorage.setItem(KEY, next);
  document.documentElement.lang = next;
  listeners.forEach((f) => f());
}

/** Run `f` after every language change (used by main.ts to re-render the current page). */
export const onLangChange = (f: () => void): void => {
  listeners.push(f);
};

/** Adapts a translated string to the active CV's country. Identity until main.ts installs the real one. */
type Transform = (text: string, lang: Lang) => string;
let transform: Transform = (x) => x;

/** Install the country adapter (main.ts does this once at start-up; see core/spelling.ts `localise`). */
export const setTransform = (f: Transform): void => {
  transform = f;
};

/** Translate interface text and adapt it to the CV's country. Falls back to English if a Korean string is missing. */
export const t = (bi: Bi): string => transform(bi[lang] || bi.en, lang);

/** Translate without the country adaptation: for text that names every country. */
export const tr = (bi: Bi): string => bi[lang] || bi.en;

/** Adapt a plain English string (written in UK English) to the active country. */
export const L = (s: string): string => transform(s, 'en');
