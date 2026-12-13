/**
 * Interview prep: the practice page (/interview-prep/practice)
 * ============================================================
 *
 * Four tools on one page, each a <section>, with a row of buttons to switch between them:
 *   1. Timer: presets of 2, 5 and 25 minutes. It lives in module state, not in the page, so it
 *      keeps running when you switch tools, leave the page and come back, or change language.
 *   2. Mental-maths drill: rounds of 10 questions from core/prep/maths.ts, feedback per answer.
 *   3. Flashcards: every module question as a Leitner card (core/prep/flashcards.ts).
 *   4. Practise a case: step through any worked case, revealing the model answer one step at a time.
 *
 * Progress (finished cases, card boxes, best drill score) is saved by services/prepProgress.ts.
 * Each tool repaints only its own body, so focus and typed text are not lost; the one hidden
 * `aria-live` region announces the timer milestones and the drill feedback to screen readers.
 */

import type { PrepModule, TechQuestion, WorkedCase, Exhibit } from '../../content/interview/schema';
import { loadAllModules } from '../../content/interview';
import { PRACTICE_UI as U } from '../../content/interview/practiceUi';
import { checkAnswer, formatAnswer, makeRound, parseAnswer, type MathProblem } from '../../core/prep/maths';
import { boxCounts, boxOf, nextCard } from '../../core/prep/flashcards';
import { esc } from '../../core/html';
import { getLang, onLangChange, t } from '../../services/i18n';
import { getProgress, caseDone, markCaseDone, rateCard, recordDrill } from '../../services/prepProgress';
import { textToHtml } from '../../ui/richText';
import type { Bi } from '../../types';

type Tab = 'timer' | 'drill' | 'cards' | 'cases';
const TABS: Tab[] = ['timer', 'drill', 'cards', 'cases'];
const PRESETS = [2, 5, 25];
const ROUND_LENGTH = 10;

/* ---------- State (module level, so it survives leaving and re-entering the page) ---------- */

const S = {
  tab: 'timer' as Tab,
  modules: null as PrepModule[] | null,
  failed: false,
  drill: { round: [] as MathProblem[], i: 0, score: 0, phase: 'idle' as 'idle' | 'ask' | 'feedback' | 'done',
    fb: null as null | { kind: 'ok' | 'wrong' | 'skipped'; input: string }, bad: false, newBest: false },
  cards: { slug: 'all', level: 'all', id: null as string | null, revealed: false, last: null as string | null, saved: false },
  cases: { slug: '', caseId: '', step: -1, revealed: false },
};

const T = { preset: 5, remaining: 5 * 60000, running: false, endAt: 0, warned: false, finished: false };
let ticker: number | undefined;

/** The page currently on screen, if any. */
let active: { root: HTMLElement } | null = null;
let langHooked = false;

/* ---------- Small helpers ---------- */

/** Text with {holes} filled. */
const fill = (bi: Bi, vars: Record<string, string | number>): string =>
  t(bi).replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ''));

const root = (): HTMLElement | null => (active && active.root.isConnected ? active.root : null);
const body = (name: Tab): HTMLElement | null => root()?.querySelector<HTMLElement>(`[data-body="${name}"]`) ?? null;

/** Say something to screen readers through the page's one polite live region. */
function announce(text: string): void {
  const region = root()?.querySelector<HTMLElement>('#pp-announce');
  if (!region) return;
  region.textContent = '';
  window.setTimeout(() => { region.textContent = text; }, 50);
}

/** m:ss for a number of milliseconds. */
const clock = (ms: number): string => {
  const s = Math.ceil(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

/** Repaint one tool's body, keeping keyboard focus on the same control (or on `focusKey`). */
function paint(name: Tab, focusKey?: string): void {
  const el = body(name);
  if (!el) return;
  const had = document.activeElement instanceof HTMLElement && el.contains(document.activeElement) ? document.activeElement.dataset.k : undefined;
  const typed = el.querySelector<HTMLInputElement>('#pp-ans')?.value;
  el.innerHTML = { timer: timerHtml, drill: drillHtml, cards: cardsHtml, cases: casesHtml }[name]();
  const input = el.querySelector<HTMLInputElement>('#pp-ans');
  if (input && typed && S.drill.phase === 'ask') input.value = typed;
  const key = focusKey ?? had;
  if (key) el.querySelector<HTMLElement>(`[data-k="${key}"]`)?.focus();
}

/* ---------- 1. Timer ---------- */

const timerLeft = (): number => (T.running ? Math.max(0, T.endAt - Date.now()) : T.remaining);

function stopTicker(): void {
  clearInterval(ticker);
  ticker = undefined;
}

/** Runs four times a second while the timer is going: updates the clock and makes the announcements. */
function tick(): void {
  const left = timerLeft();
  if (T.running && left <= 0) {
    T.running = false; T.remaining = 0; T.finished = true;
    stopTicker();
    announce(t(U.timer.done));
    paint('timer');
    return;
  }
  if (T.running && !T.warned && left <= 60000 && T.preset * 60000 > 60000) {
    T.warned = true;
    announce(t(U.timer.oneLeft));
  }
  const time = root()?.querySelector<HTMLElement>('#pp-time');
  if (time) time.textContent = clock(left);
  const bar = root()?.querySelector<HTMLElement>('#pp-bar');
  if (bar) bar.style.width = `${(left / (T.preset * 60000)) * 100}%`;
}

function timerHtml(): string {
  const u = U.timer;
  const left = timerLeft();
  const label = T.running ? u.pause : T.remaining < T.preset * 60000 ? u.resume : u.start;
  return `<p>${t(u.p)}</p>
    <div class="pp-row" role="group" aria-label="${esc(t(u.presets))}">
      ${PRESETS.map((m) => `<button type="button" class="btn btn-sm ${m === T.preset ? 'btn-primary' : ''}" data-act="preset" data-v="${m}" data-k="p${m}" aria-pressed="${m === T.preset}">${fill(u.min, { n: m })}</button>`).join('')}
    </div>
    <p class="pp-clock" id="pp-time" role="timer" aria-label="${esc(t(u.remaining))}">${clock(left)}</p>
    <div class="pp-bar" aria-hidden="true"><span id="pp-bar" style="width:${(left / (T.preset * 60000)) * 100}%"></span></div>
    ${T.finished ? `<p class="pp-fb pp-bad"><strong>${t(u.done)}</strong></p>` : ''}
    <div class="pp-row">
      <button type="button" class="btn btn-primary" data-act="timer-toggle" data-k="toggle" ${T.finished ? 'disabled' : ''}>${t(label)}</button>
      <button type="button" class="btn" data-act="timer-reset" data-k="reset">${t(u.reset)}</button>
    </div>`;
}

/** Start, pause, resume, reset or change the length of the timer. */
function timerAct(act: string, value?: string): void {
  if (act === 'timer-toggle' && !T.finished) {
    if (T.running) { T.remaining = timerLeft(); T.running = false; stopTicker(); }
    else { T.endAt = Date.now() + T.remaining; T.running = true; ticker = window.setInterval(tick, 250); }
  } else if (act === 'timer-reset' || act === 'preset') {
    if (act === 'preset') T.preset = Number(value) || 5;
    stopTicker();
    Object.assign(T, { running: false, remaining: T.preset * 60000, warned: false, finished: false });
  }
  paint('timer');
}

/* ---------- 2. Mental-maths drill ---------- */

function drillHtml(): string {
  const u = U.drill;
  const D = S.drill;
  const best = getProgress().drillBest;
  const bestText = getProgress().drillRounds ? fill(u.best, { n: best }) : t(u.noBest);
  if (D.phase === 'idle') {
    return `<p>${t(u.p)}</p><p class="small muted">${bestText}</p>
      <button type="button" class="btn btn-primary" data-act="drill-start" data-k="start">${t(u.startRound)}</button>`;
  }
  if (D.phase === 'done') {
    return `<h3 class="pp-sub" tabindex="-1" data-k="result">${fill(u.result, { s: D.score, n: ROUND_LENGTH })}</h3>
      ${D.newBest ? `<p class="pp-fb pp-ok"><strong>${t(u.newBest)}</strong></p>` : ''}
      <p class="small muted">${bestText}</p>
      <button type="button" class="btn btn-primary" data-act="drill-start" data-k="start">${t(u.again)}</button>`;
  }
  const p = D.round[D.i];
  const head = `<p class="eyebrow">${fill(u.question, { i: D.i + 1, n: ROUND_LENGTH })}</p><p class="pp-q">${esc(t(p.prompt))}</p>`;
  if (D.phase === 'ask') {
    return `${head}<form data-form="drill" novalidate>
      <label for="pp-ans">${t(u.answerLabel)}</label>
      <input id="pp-ans" data-k="ans" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="pp-hint">
      <p id="pp-hint" class="small muted">${D.bad ? `<strong class="pp-badtext">${t(u.unreadable)}</strong> ` : ''}${t(u.hint)}</p>
      <div class="pp-row"><button type="submit" class="btn btn-primary" data-k="check">${t(u.check)}</button>
      <button type="button" class="btn" data-act="drill-skip" data-k="skip">${t(u.skip)}</button></div></form>`;
  }
  const fb = D.fb!;
  const answer = formatAnswer(p, getLang());
  const text = fb.kind === 'ok' ? t(u.correct) : fill(fb.kind === 'wrong' ? u.wrong : u.skipped, { a: answer });
  const last = D.i === ROUND_LENGTH - 1;
  return `${head}<p class="pp-fb ${fb.kind === 'ok' ? 'pp-ok' : 'pp-bad'}"><strong>${esc(text)}</strong>${fb.input ? ` <span class="muted">(${esc(fb.input)})</span>` : ''}</p>
    <h3 class="pp-sub">${t(u.working)}</h3><ol class="pp-working">${p.working.map((w) => `<li>${esc(t(w))}</li>`).join('')}</ol>
    <button type="button" class="btn btn-primary" data-act="drill-next" data-k="next">${t(last ? u.finish : u.next)}</button>`;
}

/** Handle the drill buttons and the answer form. */
function drillAct(act: string, form?: HTMLFormElement): void {
  const u = U.drill;
  const D = S.drill;
  if (act === 'drill-start') {
    Object.assign(D, { round: makeRound((Date.now() ^ (Math.random() * 2 ** 31)) >>> 0, ROUND_LENGTH), i: 0, score: 0, phase: 'ask', fb: null, bad: false, newBest: false });
    paint('drill', 'ans');
    return;
  }
  const p = D.round[D.i];
  if (act === 'drill-submit' && form) {
    const input = (form.querySelector('#pp-ans') as HTMLInputElement).value;
    if (!parseAnswer(input)) { D.bad = true; paint('drill', 'ans'); announce(t(u.unreadable)); return; }
    const ok = checkAnswer(p, input);
    if (ok) D.score++;
    D.bad = false;
    D.fb = { kind: ok ? 'ok' : 'wrong', input: input.trim() };
    D.phase = 'feedback';
    announce(ok ? t(u.correct) : fill(u.wrong, { a: formatAnswer(p, getLang()) }));
    paint('drill', 'next');
  } else if (act === 'drill-skip') {
    D.bad = false;
    D.fb = { kind: 'skipped', input: '' };
    D.phase = 'feedback';
    announce(fill(u.skipped, { a: formatAnswer(p, getLang()) }));
    paint('drill', 'next');
  } else if (act === 'drill-next') {
    if (D.i < ROUND_LENGTH - 1) { D.i++; D.phase = 'ask'; D.fb = null; paint('drill', 'ans'); return; }
    D.newBest = D.score > getProgress().drillBest;
    recordDrill(D.score);
    D.phase = 'done';
    announce(fill(u.result, { s: D.score, n: ROUND_LENGTH }));
    paint('drill', 'result');
  }
}

/* ---------- 3. Flashcards ---------- */

interface Card { id: string; mod: PrepModule; q: TechQuestion }

/** The cards that match the current module and level filters. */
function cardList(): Card[] {
  const C = S.cards;
  return (S.modules ?? []).filter((m) => C.slug === 'all' || m.slug === C.slug)
    .flatMap((mod) => mod.questions.filter((q) => C.level === 'all' || q.level === C.level).map((q) => ({ id: `${mod.slug}/${q.id}`, mod, q })));
}

/** Make sure a card is showing (choosing one if not) and return it. */
function currentCard(list: Card[]): Card | null {
  const C = S.cards;
  let card = list.find((c) => c.id === C.id) ?? null;
  if (!card) {
    const id = nextCard(list.map((c) => c.id), getProgress().cards, C.last, Math.random);
    card = list.find((c) => c.id === id) ?? null;
    C.id = card?.id ?? null;
    C.revealed = false;
  }
  return card;
}

function cardsHtml(): string {
  const u = U.cards;
  const C = S.cards;
  const mods = S.modules ?? [];
  const list = cardList();
  const card = currentCard(list);
  const boxes = getProgress().cards;
  const counts = boxCounts(list.map((c) => c.id), boxes);
  const filters = `<div class="pp-filters">
    <div><label for="pp-cm">${t(u.module)}</label><select id="pp-cm" data-change="cards-module" data-k="cm"><option value="all">${t(u.all)}</option>
      ${mods.map((m) => `<option value="${m.slug}" ${m.slug === C.slug ? 'selected' : ''}>${esc(t(m.title))}</option>`).join('')}</select></div>
    <div><label for="pp-cl">${t(u.level)}</label><select id="pp-cl" data-change="cards-level" data-k="cl"><option value="all">${t(u.all)}</option>
      ${(Object.keys(u.levels) as (keyof typeof u.levels)[]).map((l) => `<option value="${l}" ${l === C.level ? 'selected' : ''}>${t(u.levels[l])}</option>`).join('')}</select></div></div>`;
  const boxRow = `<ul class="pp-boxes" aria-label="${esc(t(u.boxLabel))}">${counts.map((n, i) => `<li><span class="muted">${fill(u.box, { n: i + 1 })}</span> <strong>${n}</strong></li>`).join('')}</ul>`;
  if (!card) return `<p>${t(u.p)}</p>${filters}<p class="pp-fb">${t(u.none)}</p>`;
  const lang = getLang();
  const q = card.q;
  const answer = !C.revealed ? `<button type="button" class="btn btn-primary" data-act="card-reveal" data-k="reveal">${t(u.reveal)}</button>` :
    `<div class="pp-answer">${textToHtml(q.answer)}
      <h3 class="pp-sub">${t(u.strong)}</h3><ul>${q.strongIncludes.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
      ${lang === 'ko' && q.summaryKo ? `<p class="small"><strong>${t(u.summaryKo)}:</strong> ${esc(q.summaryKo)}</p>` : ''}</div>
      <p class="small muted">${fill(u.thisBox, { n: boxOf(boxes, card.id) })}</p>
      <div class="pp-row"><button type="button" class="btn btn-primary" data-act="card-knew" data-k="knew">${t(u.knew)}</button>
      <button type="button" class="btn" data-act="card-again" data-k="again">${t(u.again)}</button></div>`;
  return `<p>${t(u.p)}</p>${filters}<p class="small muted">${fill(u.count, { n: list.length })}</p>${boxRow}
    <article class="pp-card" aria-label="${esc(t(card.mod.title))}">
      <p class="small"><span class="badge badge-pass">${esc(t(card.mod.title))}</span> <span class="badge">${t(u.levels[q.level])}</span></p>
      <p class="pp-q">${esc(q.q)}</p>${lang === 'ko' && q.qKo ? `<p class="small muted"><span lang="ko">${esc(q.qKo)}</span></p>` : ''}
      ${answer}</article>`;
}

function cardsAct(act: string): void {
  const C = S.cards;
  if (act === 'card-reveal') { C.revealed = true; paint('cards', 'knew'); return; }
  if (C.id && (act === 'card-knew' || act === 'card-again')) {
    rateCard(C.id, act === 'card-knew');
    C.last = C.id; C.id = null; C.revealed = false;
    announce(t(U.cards.rated));
    paint('cards', 'reveal');
  }
}

/* ---------- 4. Practise a case ---------- */

/** Modules that have at least one worked case. */
const caseModules = (): PrepModule[] => (S.modules ?? []).filter((m) => m.cases.length);

/** The selected module and case, falling back to the first of each. */
function pickedCase(): { mod: PrepModule; wc: WorkedCase } | null {
  const mods = caseModules();
  const mod = mods.find((m) => m.slug === S.cases.slug) ?? mods[0];
  if (!mod) return null;
  const wc = mod.cases.find((c) => c.id === S.cases.caseId) ?? mod.cases[0];
  return { mod, wc };
}

/** An exhibit as a scrollable table. */
const exhibitHtml = (ex: Exhibit): string =>
  `<div class="pp-table-wrap" tabindex="0" role="region" aria-label="${esc(t(ex.title))}"><table class="pp-table"><caption>${esc(t(ex.title))}</caption>
    <thead><tr>${ex.headers.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
    <tbody>${ex.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${ex.note ? `<p class="small muted">${esc(ex.note)}</p>` : ''}`;

function casesHtml(): string {
  const u = U.cases;
  const picked = pickedCase();
  const K = S.cases;
  if (!picked) return `<p>${t(u.p)}</p><p class="pp-fb">${t(u.noCases)}</p>`;
  const { mod, wc } = picked;
  if (K.step < 0) {
    return `<p>${t(u.p)}</p><div class="pp-filters">
      <div><label for="pp-km">${t(u.module)}</label><select id="pp-km" data-change="case-module" data-k="km">
        ${caseModules().map((m) => `<option value="${m.slug}" ${m.slug === mod.slug ? 'selected' : ''}>${esc(t(m.title))}</option>`).join('')}</select></div>
      <div><label for="pp-kc">${t(u.pick)}</label><select id="pp-kc" data-change="case-pick" data-k="kc">
        ${mod.cases.map((c) => `<option value="${esc(c.id)}" ${c.id === wc.id ? 'selected' : ''}>${esc(t(c.title))}${caseDone(mod.slug, c.id) ? ` (${t(u.done)})` : ''}</option>`).join('')}</select></div></div>
      <p class="small muted">${t(u.formats[wc.format])} · ${fill(u.minutes, { n: wc.minutes })}${getLang() === 'ko' && wc.summaryKo ? `<br><span lang="ko">${esc(wc.summaryKo)}</span>` : ''}</p>
      <button type="button" class="btn btn-primary" data-act="case-start" data-k="start">${t(u.start)}</button>`;
  }
  if (K.step >= wc.stages.length) {
    return `<h3 class="pp-sub" tabindex="-1" data-k="finished">${esc(t(wc.title))}</h3><p class="pp-fb pp-ok"><strong>${t(u.finished)}</strong></p>
      ${getLang() === 'ko' && wc.summaryKo ? `<p class="small"><strong>${t(u.summaryKo)}:</strong> <span lang="ko">${esc(wc.summaryKo)}</span></p>` : ''}
      <button type="button" class="btn btn-primary" data-act="case-another" data-k="another">${t(u.another)}</button>`;
  }
  const stage = wc.stages[K.step];
  const last = K.step === wc.stages.length - 1;
  return `<p class="eyebrow">${esc(t(wc.title))}</p>
    <h3 class="pp-sub" tabindex="-1" data-k="steph">${fill(u.step, { i: K.step + 1, n: wc.stages.length })}: ${esc(t(stage.heading))}</h3>
    <div class="pp-say"><p class="small muted"><strong>${t(u.interviewer)}</strong></p>${textToHtml(stage.interviewer)}${stage.exhibit ? exhibitHtml(stage.exhibit) : ''}</div>
    ${K.revealed ? `<div class="pp-answer"><p class="small muted"><strong>${t(u.candidate)}</strong></p>${textToHtml(stage.candidate)}
        ${stage.working?.length ? `<h4 class="pp-sub">${t(u.working)}</h4><ol class="pp-working">${stage.working.map((w) => `<li>${esc(w)}</li>`).join('')}</ol>` : ''}
        ${stage.notes ? `<p class="small"><strong>${t(u.notes)}:</strong> ${esc(stage.notes)}</p>` : ''}</div>`
      : `<p class="small muted">${t(u.thinkFirst)}</p><button type="button" class="btn btn-primary" data-act="case-reveal" data-k="reveal">${t(u.reveal)}</button>`}
    <div class="pp-row pp-nav">
      <button type="button" class="btn" data-act="case-prev" data-k="prev" ${K.step === 0 ? 'disabled' : ''}>${t(u.prev)}</button>
      <button type="button" class="btn ${K.revealed ? 'btn-primary' : ''}" data-act="case-next" data-k="next">${t(last ? u.finish : u.next)}</button></div>`;
}

function casesAct(act: string, value?: string): void {
  const K = S.cases;
  const picked = pickedCase();
  if (act === 'case-module') { K.slug = value ?? ''; K.caseId = ''; paint('cases'); return; }
  if (act === 'case-pick') { K.caseId = value ?? ''; paint('cases'); return; }
  if (!picked) return;
  const { mod, wc } = picked;
  K.slug = mod.slug; K.caseId = wc.id;
  if (act === 'case-start') { K.step = 0; K.revealed = false; paint('cases', 'steph'); }
  else if (act === 'case-reveal') { K.revealed = true; paint('cases', 'next'); }
  else if (act === 'case-prev' && K.step > 0) { K.step--; K.revealed = false; paint('cases', 'steph'); }
  else if (act === 'case-next') {
    K.step++; K.revealed = false;
    if (K.step >= wc.stages.length) { markCaseDone(mod.slug, wc.id); announce(t(U.cases.finished)); paint('cases', 'finished'); }
    else paint('cases', 'steph');
  } else if (act === 'case-another') { K.step = -1; paint('cases', 'start'); }
}

/* ---------- The page ---------- */

/** Show the chosen tool and hide the others. */
function showTab(): void {
  const r = root();
  if (!r) return;
  TABS.forEach((name) => {
    r.querySelector<HTMLElement>(`#pp-${name}`)!.hidden = name !== S.tab;
    const b = r.querySelector<HTMLElement>(`[data-act="tab"][data-v="${name}"]`)!;
    if (name === S.tab) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    b.classList.toggle('btn-primary', name === S.tab);
  });
}

/** Draw the whole page shell and every tool body. */
function paintAll(): void {
  const r = root();
  if (!r) return;
  r.innerHTML = `<h1>${t(U.title)}</h1><p class="lead">${t(U.lead)}</p>
    <nav class="pp-tabs" aria-label="${esc(t(U.panelsLabel))}">${TABS.map((n) => `<button type="button" class="btn btn-sm" data-act="tab" data-v="${n}" aria-controls="pp-${n}">${t(U.tabs[n])}</button>`).join('')}</nav>
    ${TABS.map((n) => `<section class="pp-panel card" id="pp-${n}" aria-labelledby="pp-${n}-h"><h2 id="pp-${n}-h">${t(U[n].h)}</h2><div data-body="${n}"></div></section>`).join('')}
    <div id="pp-announce" class="sr-only" role="status" aria-live="polite"></div>`;
  showTab();
  paint('timer');
  paint('drill');
  if (S.modules) { paint('cards'); paint('cases'); }
  else (['cards', 'cases'] as const).forEach((n) => { body(n)!.innerHTML = `<p>${t(S.failed ? U.loadError : U.loading)}</p>`; });
}

/**
 * Draw the practice page into `el`. Loads every module (for the cards and cases) in the background:
 * the timer and the maths drill work at once.
 */
export function renderPractice(el: HTMLElement): void {
  const r = document.createElement('div');
  r.className = 'pp';
  el.replaceChildren(r);
  active = { root: r };
  if (!langHooked) { langHooked = true; onLangChange(() => paintAll()); }

  r.addEventListener('click', (ev) => {
    const b = (ev.target as HTMLElement).closest<HTMLElement>('[data-act]');
    if (!b || b.hasAttribute('disabled')) return;
    const act = b.dataset.act!;
    if (act === 'tab') { S.tab = b.dataset.v as Tab; showTab(); }
    else if (act === 'preset' || act.startsWith('timer-')) timerAct(act, b.dataset.v);
    else if (act.startsWith('drill-')) drillAct(act);
    else if (act.startsWith('card-')) cardsAct(act);
    else if (act.startsWith('case-')) casesAct(act);
  });
  r.addEventListener('submit', (ev) => {
    ev.preventDefault();
    drillAct('drill-submit', ev.target as HTMLFormElement);
  });
  r.addEventListener('change', (ev) => {
    const s = ev.target as HTMLSelectElement;
    const act = s.dataset.change;
    if (act === 'cards-module') { S.cards.slug = s.value; S.cards.id = null; paint('cards'); }
    else if (act === 'cards-level') { S.cards.level = s.value; S.cards.id = null; paint('cards'); }
    else if (act === 'case-module' || act === 'case-pick') casesAct(act, s.value);
  });

  paintAll();
  if (!S.modules) {
    loadAllModules().then((mods) => { S.modules = mods; S.failed = false; paint('cards'); paint('cases'); })
      .catch(() => { S.failed = true; if (root()) paintAll(); });
  }
}
