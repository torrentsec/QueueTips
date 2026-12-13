/**
 * Interview prep: the hub page as HTML
 * ====================================
 *
 * `renderHub` draws /interview-prep: what the section is, a card for the fundamentals, one card per
 * specialism, a card for the practice tools and a short "how to use this section". Pure (the
 * language is a parameter), so the prerender script can use it too. It needs only the small
 * MODULE_META list, so the hub never loads a module's content.
 */

import type { ModuleMeta } from '../../content/interview/index';
import { PREP_UI, pick } from '../../content/interview/ui';
import { esc } from '../../core/html';
import { PREP_BASE, modulePath } from '../../core/prepRoute';

/** One module card: the whole card is the link. */
function card(m: ModuleMeta, lang: 'en' | 'ko'): string {
  return `<a class="card card-link" href="${modulePath(m.slug)}"><h3>${esc(pick(m.title, lang))}</h3>
    <p>${esc(pick(m.summary, lang))}</p><span class="small prep-cta">${esc(pick(PREP_UI.openModule, lang))} →</span></a>`;
}

/**
 * The hub.
 * @param meta      MODULE_META: slug, kind, title and one-line summary of every module
 * @param lang      interface language
 * @param notFound  show the "that page does not exist" note (for an unknown path under /interview-prep)
 */
export function renderHub(meta: ModuleMeta[], lang: 'en' | 'ko', notFound = false): string {
  const U = PREP_UI;
  const fundamentals = meta.filter((m) => m.kind === 'fundamentals');
  const specialisms = meta.filter((m) => m.kind === 'specialism');
  return `<div class="prep-hub guide">
    <nav class="prep-crumbs small" aria-label="${esc(pick(U.breadcrumb, lang))}"><ol>
      <li><a href="/">${esc(pick(U.home, lang))}</a></li><li aria-current="page">${esc(pick(U.section, lang))}</li></ol></nav>
    <header><p class="eyebrow">${esc(pick(U.nav, lang))}</p><h1>${esc(pick(U.hubTitle, lang))}</h1><p class="lead">${esc(pick(U.hubLead, lang))}</p></header>
    ${notFound ? `<p class="tip" role="status">${esc(pick(U.notFound, lang))}</p>` : ''}
    <section aria-labelledby="hub-start"><h2 id="hub-start">${esc(pick(U.fundamentalsH, lang))}</h2><div class="cards prep-cards">${fundamentals.map((m) => card(m, lang)).join('')}</div></section>
    <section aria-labelledby="hub-spec"><h2 id="hub-spec">${esc(pick(U.specialismsH, lang))}</h2><p>${esc(pick(U.specialismsLead, lang))}</p>
      <div class="cards prep-cards">${specialisms.map((m) => card(m, lang)).join('')}</div></section>
    <section aria-labelledby="hub-practice"><h2 id="hub-practice">${esc(pick(U.practiceH, lang))}</h2><div class="cards prep-cards">
      <a class="card card-link" href="${PREP_BASE}/practice"><h3>${esc(pick(U.practiceH, lang))}</h3><p>${esc(pick(U.practiceBody, lang))}</p><span class="small prep-cta">${esc(pick(U.practiceCta, lang))} →</span></a></div></section>
    <section aria-labelledby="hub-how"><h2 id="hub-how">${esc(pick(U.howH, lang))}</h2><ol>${U.how.map((h) => `<li>${esc(pick(h, lang))}</li>`).join('')}</ol></section>
  </div>`;
}
