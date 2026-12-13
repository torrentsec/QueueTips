/**
 * Interview prep: updating <head> from the browser
 * ================================================
 *
 * The hash-routed pages share the title and description from index.html. The interview-prep pages
 * each have their own, so `applyHead` writes a PrepHead (from views/interview/seo.ts) into the
 * document: <title>, meta description, canonical link, Open Graph tags and JSON-LD scripts.
 * `restoreHead` puts the original values back when the router leaves the section.
 */

import type { PrepHead } from '../../views/interview/seo';

/** The original values, saved the first time the head is changed. */
let saved: { title: string; values: string[] } | null = null;

/** The head elements we rewrite (all present in index.html), with the attribute that holds their value. Order matches `values` in applyHead. */
const TARGETS: [string, string][] = [
  ['meta[name="description"]', 'content'], ['link[rel="canonical"]', 'href'],
  ['meta[property="og:title"]', 'content'], ['meta[property="og:description"]', 'content'], ['meta[property="og:url"]', 'content'],
];

/** Write a page's head into the document, replacing the previous prep page's JSON-LD. */
export function applyHead(head: PrepHead): void {
  if (!saved) saved = { title: document.title, values: TARGETS.map(([sel, attr]) => document.head.querySelector(sel)?.getAttribute(attr) ?? '') };
  document.title = head.title;
  const values = [head.description, head.canonical, head.title, head.description, head.canonical];
  TARGETS.forEach(([sel, attr], i) => document.head.querySelector(sel)?.setAttribute(attr, values[i]));
  document.head.querySelectorAll('script[data-prep-ld]').forEach((s) => s.remove());
  for (const data of head.jsonLd) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.dataset.prepLd = '';
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
  }
}

/** Undo applyHead (used when the router moves from a prep page to a hash-routed page). */
export function restoreHead(): void {
  document.head.querySelectorAll('script[data-prep-ld]').forEach((s) => s.remove());
  if (!saved) return;
  const { values } = saved;
  TARGETS.forEach(([sel, attr], i) => document.head.querySelector(sel)?.setAttribute(attr, values[i]));
  saved = null;
}
