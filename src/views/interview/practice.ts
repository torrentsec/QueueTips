/**
 * Interview prep: the practice page's static introduction
 * =======================================================
 *
 * The practice tools (timer, maths drill, flashcards, case step-through) need JavaScript, so they
 * are drawn by pages/interviewPrep/practice.ts. This module draws only what a crawler or a reader
 * without JavaScript can use: a heading, what the four tools are and a note that they need
 * JavaScript. It is pure so scripts/prerender-interview.mjs can write it into the static page; once
 * the app starts, the page replaces it in place with the real tools.
 */
import { PREP_UI, pick } from '../../content/interview/ui';
import { PRACTICE_UI as U } from '../../content/interview/practiceUi';
import { esc } from '../../core/html';

/** The static practice introduction, in the given language. */
export function renderPracticeIntro(lang: 'en' | 'ko'): string {
  const tabs = U.tabs;
  return `<div class="prep-hub guide">
    <nav class="prep-crumbs small" aria-label="${esc(pick(PREP_UI.breadcrumb, lang))}"><ol>
      <li><a href="/">${esc(pick(PREP_UI.home, lang))}</a></li><li><a href="/interview-prep">${esc(pick(PREP_UI.section, lang))}</a></li>
      <li aria-current="page">${esc(pick(PREP_UI.practiceName, lang))}</li></ol></nav>
    <header><h1>${esc(pick(U.title, lang))}</h1><p class="lead">${esc(pick(U.lead, lang))}</p></header>
    <section><h2>${esc(pick(U.panelsLabel, lang))}</h2>
      <ul><li><strong>${esc(pick(U.timer.h, lang))}</strong>: ${esc(pick(U.timer.p, lang))}</li>
        <li><strong>${esc(pick(U.drill.h, lang))}</strong>: ${esc(pick(U.drill.p, lang))}</li>
        <li><strong>${esc(pick(tabs.cards, lang))}</strong></li><li><strong>${esc(pick(tabs.cases, lang))}</strong></li></ul>
      <p class="tip" role="status">${esc(pick(U.needsJs, lang))}</p></section>
  </div>`;
}
