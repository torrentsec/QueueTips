/**
 * Interview prep: the module page as HTML
 * =======================================
 *
 * `renderModule` turns one PrepModule (case interview fundamentals or a specialism) into the full
 * article as an HTML string. It is pure: the language comes in as a parameter and nothing touches
 * the browser, so the page (pages/interviewPrep/module.ts) draws it in the browser and the
 * prerender script runs the very same function in Node for crawlers.
 *
 * Everything works without JavaScript: cases and questions are collapsed with <details>. The
 * interactive extras (step-through, timer, "I knew this") are rendered as `hidden` controls that
 * the page script reveals and wires up; the data-* attributes are the contract between the two.
 *
 * Section order follows PLAN.md section 2. The only ad slot sits between the questions and the
 * common mistakes (and renders nothing while AD_CONFIG.enabled is false).
 */

import type { Bi } from '../../types';
import type { CaseStage, Exhibit, Level, PrepModule, WorkedCase } from '../../content/interview/schema';
import { PREP_UI, pick } from '../../content/interview/ui';
import { AD_CONFIG, AD_SLOT_MODULE_MID } from '../../content/interview/ads';
import { esc } from '../../core/html';
import { textToHtml } from '../../core/richText';
import { PREP_BASE } from '../../core/prepRoute';

type Lang = 'en' | 'ko';

/** English body text, as HTML, marked as English so screen readers switch voice on a Korean page. */
const en = (text: string): string => `<div class="prep-text" lang="en">${textToHtml(text)}</div>`;

/** Text in the page language (Bi), as HTML. */
const bi = (text: Bi, lang: Lang): string => `<div class="prep-text">${textToHtml(pick(text, lang))}</div>`;

/** A one or two sentence Korean summary, shown only in Korean mode. */
const summaryKo = (text: string, lang: Lang): string =>
  lang === 'ko' && text ? `<p class="prep-ko" lang="ko">${esc(text)}</p>` : '';

/** The advert slot. Renders nothing unless ads are switched on in content/interview/ads.ts. */
function adSlot(): string {
  if (!AD_CONFIG.enabled) return '';
  return `<aside class="ad-slot" aria-label="Advertisement" data-ad-slot="${AD_SLOT_MODULE_MID}"></aside>`;
}

/** An exhibit as a real table: caption, column headers, and the first column as row headers. */
function exhibitTable(x: Exhibit, lang: Lang): string {
  const head = x.headers.map((h) => `<th scope="col">${esc(h)}</th>`).join('');
  const rows = x.rows.map((r) => `<tr>${r.map((cell, i) => (i === 0 ? `<th scope="row">${esc(cell)}</th>` : `<td>${esc(cell)}</td>`)).join('')}</tr>`).join('');
  return `<div class="prep-table-wrap" tabindex="0" role="region" aria-label="${esc(pick(x.title, lang))}"><table class="prep-table">
    <caption>${esc(pick(x.title, lang))}</caption><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>${x.note ? `<p class="small muted" lang="en">${esc(x.note)}</p>` : ''}`;
}

/** The candidate's answer for one stage, with the working and coach's notes, inside a <details>. */
function stageAnswer(s: CaseStage, lang: Lang): string {
  const working = s.working?.length
    ? `<h5>${esc(pick(PREP_UI.working, lang))}</h5><ol class="prep-working" lang="en">${s.working.map((w) => `<li>${esc(w)}</li>`).join('')}</ol>` : '';
  const notes = s.notes ? `<h5>${esc(pick(PREP_UI.coachNotes, lang))}</h5>${en(s.notes)}` : '';
  return `<details class="prep-answer"><summary>${esc(pick(PREP_UI.candidateAnswer, lang))}</summary>${en(s.candidate)}${working}${notes}</details>`;
}

/** One stage of a case: heading, what the interviewer says (and any exhibit), then the collapsed answer. */
function stage(s: CaseStage, i: number, lang: Lang): string {
  return `<li class="prep-stage" data-stage>
    <h4>${esc(pick(PREP_UI.stage, lang))} ${i + 1}: ${esc(pick(s.heading, lang))} <span class="badge badge-dens">${esc(pick(PREP_UI.stageKinds[s.kind], lang))}</span></h4>
    <div class="prep-interviewer"><p class="prep-who">${esc(pick(PREP_UI.interviewer, lang))}</p>${en(s.interviewer)}</div>
    ${s.exhibit ? exhibitTable(s.exhibit, lang) : ''}
    ${stageAnswer(s, lang)}
  </li>`;
}

/** Hidden-until-scripted controls for a case: step-through, timer, and a polite live region. */
function caseTools(c: WorkedCase, lang: Lang): string {
  return `<div class="prep-tools" data-tools hidden>
    <button type="button" class="btn btn-sm" data-act="step" aria-pressed="false">${esc(pick(PREP_UI.stepThrough, lang))}</button>
    <button type="button" class="btn btn-sm" data-act="timer" aria-pressed="false" data-minutes="${c.minutes}">${esc(pick(PREP_UI.startTimer, lang))} (${c.minutes} ${esc(pick(PREP_UI.minutes, lang))})</button>
    <span class="prep-clock" data-clock></span>
    <span class="sr-only" role="status" aria-live="polite" data-live></span>
  </div>
  <div class="prep-stepbar" data-stepbar hidden>
    <span class="prep-stepcount" data-stepcount></span>
    <button type="button" class="btn btn-sm btn-primary" data-act="answer">${esc(pick(PREP_UI.showAnswer, lang))}</button>
    <button type="button" class="btn btn-sm" data-act="next">${esc(pick(PREP_UI.nextStage, lang))}</button>
    <button type="button" class="btn btn-sm btn-ghost" data-act="all">${esc(pick(PREP_UI.exitStep, lang))}</button>
  </div>`;
}

/** One worked case as an <article> with its stages in order. */
function workedCase(c: WorkedCase, lang: Lang): string {
  const format = c.format === 'candidate-led' ? PREP_UI.formatCandidate : PREP_UI.formatInterviewer;
  return `<article class="prep-case card" id="case-${esc(c.id)}" data-case="${esc(c.id)}" data-minutes="${c.minutes}">
    <h3>${esc(pick(c.title, lang))}</h3>
    <p class="prep-meta"><span class="badge badge-rec">${esc(pick(format, lang))}</span> <span class="badge badge-dens">${esc(pick(PREP_UI.levels[c.level], lang))}</span> <span class="small muted">${c.minutes} ${esc(pick(PREP_UI.minutes, lang))}</span></p>
    ${summaryKo(c.summaryKo, lang)}
    ${caseTools(c, lang)}
    <ol class="prep-stages">${c.stages.map((s, i) => stage(s, i, lang)).join('')}</ol>
  </article>`;
}

/** One technical question as a <details>: the question and level on the summary, the answer inside. */
function question(q: PrepModule['questions'][number], lang: Lang): string {
  const level: Level = q.level;
  return `<details class="prep-q" id="q-${esc(q.id)}" data-q="${esc(q.id)}">
    <summary><span class="prep-q-text" lang="en">${esc(q.q)}</span> <span class="badge badge-dens">${esc(pick(PREP_UI.levels[level], lang))}</span>${lang === 'ko' && q.qKo ? `<span class="prep-q-ko" lang="ko">${esc(q.qKo)}</span>` : ''}</summary>
    <div class="prep-q-body">
      <h4>${esc(pick(PREP_UI.modelAnswer, lang))}</h4>${en(q.answer)}
      <h4>${esc(pick(PREP_UI.strongIncludes, lang))}</h4>
      <ul class="prep-check" lang="en">${q.strongIncludes.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
      ${summaryKo(q.summaryKo, lang)}
      <div class="prep-rate" data-rate hidden>
        <button type="button" class="btn btn-sm btn-primary" data-knew="1">${esc(pick(PREP_UI.knewIt, lang))}</button>
        <button type="button" class="btn btn-sm" data-knew="0">${esc(pick(PREP_UI.reviewAgain, lang))}</button>
        <span class="small muted" role="status" aria-live="polite" data-rate-msg></span>
      </div>
    </div>
  </details>`;
}

/** A link is shown as a link only for http(s) addresses; anything else is plain text. */
const safeUrl = (u: string): boolean => /^https?:\/\//i.test(u);

/**
 * The whole module article.
 * @param m     the module content
 * @param lang  interface language: Korean adds the Korean summaries and question translations
 */
export function renderModule(m: PrepModule, lang: Lang): string {
  const U = PREP_UI;
  const title = pick(m.title, lang);
  const kind = m.kind === 'fundamentals' ? U.kindFundamentals : U.kindSpecialism;

  // The contents list, in page order. Empty sections are left out of the list and the page.
  const toc: [string, Bi][] = [['overview', U.secOverview]];
  if (m.interviewersTest.length) toc.push(['tests', U.secTests]);
  if (m.knowledge.length) toc.push(['knowledge', U.secKnowledge]);
  if (m.frameworks.length) toc.push(['frameworks', U.secFrameworks]);
  if (m.cases.length) toc.push(['cases', U.secCases]);
  if (m.questions.length) toc.push(['questions', U.secQuestions]);
  if (m.mistakes.length) toc.push(['mistakes', U.secMistakes]);
  if (m.koreanTips.length) toc.push(['korean', U.secKorean]);
  if (m.glossary.length) toc.push(['glossary', U.secGlossary]);
  if (m.marketNotes.length) toc.push(['markets', U.secMarkets]);
  if (m.sources.length) toc.push(['sources', U.secSources]);
  const has = (id: string): boolean => toc.some(([t]) => t === id);
  const h2 = (id: string, label: Bi): string => `<h2 id="${id}-h">${esc(pick(label, lang))}</h2>`;

  const sections: string[] = [];
  sections.push(`<section id="overview" aria-labelledby="overview-h">${h2('overview', U.secOverview)}${bi(m.overview, lang)}</section>`);
  if (has('tests')) sections.push(`<section id="tests" aria-labelledby="tests-h">${h2('tests', U.secTests)}<ul>${m.interviewersTest.map((t) => `<li>${esc(pick(t, lang))}</li>`).join('')}</ul></section>`);
  if (has('knowledge')) sections.push(`<section id="knowledge" aria-labelledby="knowledge-h">${h2('knowledge', U.secKnowledge)}${m.knowledge.map((k) =>
    `<section class="prep-k" id="k-${esc(k.id)}"><h3>${esc(pick(k.heading, lang))}</h3>${summaryKo(k.summaryKo, lang)}${en(k.body)}</section>`).join('')}</section>`);
  if (has('frameworks')) sections.push(`<section id="frameworks" aria-labelledby="frameworks-h">${h2('frameworks', U.secFrameworks)}<div class="cards prep-fw">${m.frameworks.map((f) =>
    `<article class="card" id="fw-${esc(f.id)}"><h3>${esc(pick(f.name, lang))}</h3>${summaryKo(f.summaryKo, lang)}${en(f.whatItIs)}
      <h4>${esc(pick(U.howToUse, lang))}</h4>${en(f.howToUse)}
      <div class="prep-not"><h4>${esc(pick(U.whenNot, lang))}</h4>${en(f.whenNotToUse)}</div></article>`).join('')}</div></section>`);
  if (has('cases')) sections.push(`<section id="cases" aria-labelledby="cases-h">${h2('cases', U.secCases)}${m.cases.map((c) => workedCase(c, lang)).join('')}</section>`);
  if (has('questions')) sections.push(`<section id="questions" aria-labelledby="questions-h">${h2('questions', U.secQuestions)}${m.questions.map((q) => question(q, lang)).join('')}</section>`);
  sections.push(adSlot());
  if (has('mistakes')) sections.push(`<section id="mistakes" aria-labelledby="mistakes-h">${h2('mistakes', U.secMistakes)}<ul>${m.mistakes.map((x) => `<li>${esc(pick(x, lang))}</li>`).join('')}</ul></section>`);
  if (has('korean')) sections.push(`<section id="korean" aria-labelledby="korean-h">${h2('korean', U.secKorean)}<div class="cards">${m.koreanTips.map((k) =>
    `<article class="card"><h3>${esc(pick(k.title, lang))}</h3>${bi(k.body, lang)}${k.example ? `<div class="prep-example">
      <div class="prep-weak"><p class="prep-ex-label">${esc(pick(U.weak, lang))}</p><p lang="en">${esc(k.example.weak)}</p></div>
      <div class="prep-strong"><p class="prep-ex-label">${esc(pick(U.strong, lang))}</p><p lang="en">${esc(k.example.strong)}</p></div></div>` : ''}</article>`).join('')}</div></section>`);
  if (has('glossary')) sections.push(`<section id="glossary" aria-labelledby="glossary-h">${h2('glossary', U.secGlossary)}<div class="prep-table-wrap" tabindex="0" role="region" aria-label="${esc(pick(U.secGlossary, lang))}"><table class="prep-table prep-glossary">
    <caption class="sr-only">${esc(pick(U.secGlossary, lang))}</caption><thead><tr><th scope="col">${esc(pick(U.term, lang))}</th><th scope="col">${esc(pick(U.definition, lang))}</th></tr></thead>
    <tbody>${m.glossary.map((g) => `<tr><th scope="row"><span lang="en">${esc(g.en)}</span><br><span class="prep-gloss-ko" lang="ko">${esc(g.ko)}</span></th><td>${esc(pick(g.definition, lang))}</td></tr>`).join('')}</tbody></table></div></section>`);
  if (has('markets')) sections.push(`<section id="markets" aria-labelledby="markets-h">${h2('markets', U.secMarkets)}<dl class="prep-markets">${m.marketNotes.map((n) =>
    `<dt>${esc(pick(U.markets[n.market], lang))}</dt><dd>${esc(pick(n.note, lang))}</dd>`).join('')}</dl></section>`);
  if (has('sources')) sections.push(`<section id="sources" aria-labelledby="sources-h">${h2('sources', U.secSources)}<ul class="prep-sources">${m.sources.map((s) =>
    `<li>${safeUrl(s.url) ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a>` : esc(s.title)}, ${esc(s.publisher)} (${esc(pick(U.checked, lang))} ${esc(s.checked)}). <span class="muted">${esc(pick(U.supports, lang))}: ${esc(s.supports)}</span></li>`).join('')}</ul></section>`);

  return `<article class="prep-module guide" data-module="${esc(m.slug)}">
    <nav class="prep-crumbs small" aria-label="${esc(pick(U.breadcrumb, lang))}"><ol>
      <li><a href="/">${esc(pick(U.home, lang))}</a></li>
      <li><a href="${PREP_BASE}">${esc(pick(U.section, lang))}</a></li>
      <li aria-current="page">${esc(title)}</li></ol></nav>
    <header><p class="eyebrow">${esc(pick(kind, lang))}</p><h1>${esc(title)}</h1><p class="lead">${esc(pick(m.summary, lang))}</p>
      <p class="small muted">${esc(pick(U.lastChecked, lang))}: ${esc(m.updated)} · ${esc(pick(U.englishAnswers, lang))}</p></header>
    <nav class="prep-toc tip" aria-label="${esc(pick(U.onThisPage, lang))}"><p class="prep-toc-title">${esc(pick(U.onThisPage, lang))}</p>
      <ol>${toc.map(([id, label]) => `<li><a href="#${id}">${esc(pick(label, lang))}</a></li>`).join('')}</ol></nav>
    ${sections.join('\n')}
    <p class="prep-foot"><a href="${PREP_BASE}">${esc(pick(U.backToHub, lang))}</a> · <a href="${PREP_BASE}/practice">${esc(pick(U.toPractice, lang))}</a> · <a href="#/builder">${esc(pick(U.toBuilder, lang))}</a></p>
  </article>`;
}



