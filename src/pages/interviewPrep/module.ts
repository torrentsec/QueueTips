/**
 * Interview prep module page (/interview-prep/case-interviews, /interview-prep/specialisms/<slug>)
 * ================================================================================================
 *
 * Loads one module's content (its own chunk, fetched on first visit), draws it with
 * views/interview/module.ts and then wires the interactive extras. The page works without any of
 * them (answers are <details>), so every extra is "progressive enhancement":
 *
 *   - Step through: a case shows one stage at a time. "Show answer" opens the candidate answer,
 *     "Next stage" moves on. Reaching the last stage marks the case completed in the progress store.
 *   - Timer: a plain countdown per case (the case's minutes) with polite announcements at one
 *     minute left and at the end.
 *   - Questions: opening a question reveals "I knew this" / "Review again", which update the
 *     flashcard boxes.
 */

import { MODULE_META, loadModule } from '../../content/interview/index';
import type { ModuleSlug, PrepModule } from '../../content/interview/schema';
import { PREP_UI, pick } from '../../content/interview/ui';
import { esc } from '../../core/html';
import { PREP_BASE } from '../../core/prepRoute';
import { getLang, t } from '../../services/i18n';
import { markCaseDone, rateCard } from '../../services/prepProgress';
import { renderModule } from '../../views/interview/module';
import { headFor } from '../../views/interview/seo';
import { applyHead } from './head';

/** Format seconds as m:ss for the countdown. */
const clock = (secs: number): string => `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;

/** Wire one worked case: step-through and timer. */
function wireCase(article: HTMLElement, slug: string, host: HTMLElement): void {
  const caseId = article.dataset.case ?? '';
  const stages = [...article.querySelectorAll<HTMLElement>('[data-stage]')];
  const tools = article.querySelector<HTMLElement>('[data-tools]')!;
  const stepbar = article.querySelector<HTMLElement>('[data-stepbar]')!;
  const stepBtn = tools.querySelector<HTMLButtonElement>('[data-act="step"]')!;
  const timerBtn = tools.querySelector<HTMLButtonElement>('[data-act="timer"]')!;
  const clockEl = tools.querySelector<HTMLElement>('[data-clock]')!;
  const live = tools.querySelector<HTMLElement>('[data-live]')!;
  const count = stepbar.querySelector<HTMLElement>('[data-stepcount]')!;
  const answerBtn = stepbar.querySelector<HTMLButtonElement>('[data-act="answer"]')!;
  const nextBtn = stepbar.querySelector<HTMLButtonElement>('[data-act="next"]')!;
  const allBtn = stepbar.querySelector<HTMLButtonElement>('[data-act="all"]')!;
  tools.hidden = false;

  /* ---- step through ---- */
  let stepping = false;
  let index = 0;
  const detailsOf = (i: number): HTMLDetailsElement => stages[i].querySelector<HTMLDetailsElement>('details.prep-answer')!;

  /** Show only the current stage and set the buttons to match. */
  const showStage = (): void => {
    stages.forEach((s, i) => { s.hidden = stepping && i !== index; });
    count.textContent = `${t(PREP_UI.stage)} ${index + 1} / ${stages.length}`;
    const open = detailsOf(index).open;
    answerBtn.disabled = open;
    nextBtn.disabled = !open || index === stages.length - 1;
  };
  /** Turn step mode on or off. */
  const setStepping = (on: boolean): void => {
    stepping = on;
    stepBtn.setAttribute('aria-pressed', String(on));
    stepbar.hidden = !on;
    article.classList.toggle('is-stepping', on);
    if (on) { index = 0; stages.forEach((_, i) => { detailsOf(i).open = false; }); }
    showStage();
    if (on) { live.textContent = ''; stages[0].querySelector<HTMLElement>('h4')?.focus(); }
  };
  stages.forEach((s) => s.querySelector('h4')?.setAttribute('tabindex', '-1'));
  stepBtn.addEventListener('click', () => setStepping(!stepping));
  allBtn.addEventListener('click', () => { setStepping(false); stepBtn.focus(); });
  answerBtn.addEventListener('click', () => { detailsOf(index).open = true; showStage(); nextBtn.focus(); });
  nextBtn.addEventListener('click', () => {
    index = Math.min(index + 1, stages.length - 1);
    detailsOf(index).open = false;
    showStage();
    stages[index].querySelector<HTMLElement>('h4')?.focus();
    if (index === stages.length - 1) { markCaseDone(slug, caseId); live.textContent = t(PREP_UI.caseDone); }
  });
  // A reader opening or closing an answer by hand keeps the buttons in step. `toggle` does not bubble.
  stages.forEach((_, i) => detailsOf(i).addEventListener('toggle', () => { if (stepping && i === index) showStage(); }));

  /* ---- timer ---- */
  let timer: number | undefined;
  /** Stop the countdown and reset the button. */
  const stopTimer = (): void => {
    window.clearInterval(timer);
    timer = undefined;
    timerBtn.setAttribute('aria-pressed', 'false');
    timerBtn.textContent = `${t(PREP_UI.startTimer)} (${article.dataset.minutes} ${t(PREP_UI.minutes)})`;
  };
  timerBtn.addEventListener('click', () => {
    if (timer !== undefined) { stopTimer(); clockEl.textContent = ''; return; }
    const end = Date.now() + Number(article.dataset.minutes ?? 0) * 60_000;
    timerBtn.setAttribute('aria-pressed', 'true');
    timerBtn.textContent = t(PREP_UI.stopTimer);
    let warned = false;
    const tick = (): void => {
      if (!host.isConnected) { stopTimer(); return; } // the page was replaced
      const left = Math.max(0, Math.round((end - Date.now()) / 1000));
      clockEl.textContent = clock(left);
      if (left <= 60 && left > 0 && !warned) { warned = true; live.textContent = t(PREP_UI.oneMinuteLeft); }
      if (left === 0) { live.textContent = t(PREP_UI.timeUp); stopTimer(); }
    };
    tick();
    timer = window.setInterval(tick, 1000);
  });
}

/** Wire the "I knew this / Review again" buttons of one question. */
function wireQuestion(details: HTMLDetailsElement, slug: string): void {
  const rate = details.querySelector<HTMLElement>('[data-rate]')!;
  const msg = rate.querySelector<HTMLElement>('[data-rate-msg]')!;
  rate.hidden = false;
  rate.querySelectorAll<HTMLButtonElement>('[data-knew]').forEach((button) =>
    button.addEventListener('click', () => {
      const knew = button.dataset.knew === '1';
      rateCard(`${slug}/${details.dataset.q}`, knew);
      msg.textContent = t(knew ? PREP_UI.rated : PREP_UI.ratedReview);
    }));
}

/** Draw the module, then wire it. */
function draw(el: HTMLElement, m: PrepModule, takeover: boolean): void {
  const lang = getLang();
  el.innerHTML = renderModule(m, lang);
  applyHead(headFor({ page: 'module', slug: m.slug }, m, lang));
  el.querySelectorAll<HTMLElement>('.prep-case').forEach((a) => wireCase(a, m.slug, el));
  el.querySelectorAll<HTMLDetailsElement>('details.prep-q').forEach((d) => wireQuestion(d, m.slug));

  // The heading the router focused is gone after the redraw: focus the new one, or scroll to a
  // section named in the URL (/interview-prep/x#cases).
  const target = location.hash.length > 1 && !location.hash.startsWith('#/') ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
  if (target) target.scrollIntoView();
  else if (!takeover && (!el.contains(document.activeElement) || document.activeElement === el)) {
    const h1 = el.querySelector<HTMLElement>('h1');
    h1?.setAttribute('tabindex', '-1');
    h1?.focus({ preventScroll: true });
  }
}

/**
 * Draw a module page: a heading and "Loading…" at once, then the article when its chunk arrives.
 * @param slug  a module slug already checked by parsePrepPath
 */
export async function renderPrepModule(el: HTMLElement, slug: ModuleSlug): Promise<void> {
  const meta = MODULE_META.find((m) => m.slug === slug);
  // A prerendered page already shows the whole article: keep it on screen while the chunk loads, then
  // replace it in place (no "Loading…" flash, and focus is not stolen from the page the reader is reading).
  const takeover = el.hasAttribute('data-prerendered');
  if (!takeover) el.innerHTML = `<h1>${esc(meta ? t(meta.title) : '')}</h1><p role="status">${esc(t(PREP_UI.loading))}</p>`;
  try {
    const m = await loadModule(slug);
    if (el.isConnected) draw(el, m, takeover); // skip if the reader already moved on
  } catch {
    if (el.isConnected && !takeover) el.innerHTML = `<h1>${esc(meta ? t(meta.title) : '')}</h1><p role="alert">${esc(t(PREP_UI.loadFailed))}</p><p><a href="${PREP_BASE}">${esc(pick(PREP_UI.backToHub, getLang()))}</a></p>`;
  }
}
