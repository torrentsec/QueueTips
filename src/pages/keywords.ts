/**
 * Keyword match (#/keywords)
 * ==========================
 *
 * People paste a job advert; the page shows which of its keywords the CV already uses and which
 * are missing, with a percentage score. Missing plain skills can be added to the CV in one
 * click. The matching itself is in core/keywords.ts; this page draws the result.
 *
 * The advert is saved on the CV (cv.jobAd), so the result is still there next time.
 * Everything runs in the browser: the advert is never sent anywhere.
 */

import { UI } from '../content/ui';
import { ROLES } from '../content/roles';
import { esc } from '../core/html';
import { t } from '../services/i18n';
import * as store from '../services/store';
import { roleOf } from '../core/cvContext';
import { addSkill } from '../core/model';
import { matchKeywords, cvIsEmpty, summariseMatch, type Keyword } from '../core/keywords';

/** Wait this long after the last keystroke before matching again, so typing stays smooth. */
const TYPING_PAUSE_MS = 400;

/**
 * Only a plain skill can be added in one click. Qualifications ("ACCA") and either/or options
 * ("Python or R") need a person to decide whether they honestly apply.
 */
const addable = (k: Keyword): boolean => !k.found && k.kind === 'skill' && !k.alts;

/** One keyword as a chip, with tags (qualification, either/or, desirable), a count, and an add button if addable. */
const chip = (k: Keyword): string => {
  const tags = [k.kind === 'qual' ? t(UI.kw.qual) : '', k.alts ? t(UI.kw.either) : '', k.desirable ? t(UI.kw.desirable) : '']
    .filter(Boolean).map((x) => `<span class="badge badge-fix">${x}</span>`).join('');
  return `<li class="kw ${k.found ? 'kw-found' : 'kw-missing'}"><span>${esc(k.term)}</span>${tags}${k.count > 1 ? `<span class="kw-n" title="×${k.count}">×${k.count}</span>` : ''}
  ${addable(k) ? `<button type="button" class="chip" data-add="${esc(k.term)}" aria-label="${esc(t(UI.kw.addSkill))}: ${esc(k.term)}">+ ${t(UI.kw.add)}</button>` : ''}</li>`;
};

/** What to show for an advert: the visible HTML, and a short sentence for screen readers. */
interface View { html: string; status: string }

/** Match the advert against the active CV and build the result view. */
function results(ad: string): View {
  if (!ad.trim()) return { html: `<p class="muted">${t(UI.kw.empty)}</p>`, status: '' };

  const cv = store.getActive();
  if (cvIsEmpty(cv)) {
    const message = t(UI.kw.noCv);
    return { html: `<p class="tip">${message} <a href="#/builder">${t(UI.editCv)}</a> · <a href="#/import">${t(UI.kw.importCv)}</a></p>`, status: message };
  }

  // The CV's own role is searched first, then every other role's vocabulary, so cross-over skills are still caught.
  const role = roleOf(cv);
  const { keywords, korean } = matchKeywords(ad, cv, [role, ...ROLES.filter((r) => r.id !== role.id)]);
  // A score from the few English words in a Korean advert would mislead, so show only the note.
  if (korean) return { html: `<p class="tip">${t(UI.kw.korean)}</p>`, status: t(UI.kw.korean) };
  if (!keywords.length) return { html: `<p class="muted">${t(UI.kw.none)}</p>`, status: t(UI.kw.none) };

  const m = summariseMatch(keywords);
  const score = t(UI.kw.score); // "{n} of {m} keywords found"
  return {
    status: score.replace('{n}', String(m.found.length)).replace('{m}', String(keywords.length)),
    html: `<div class="score-box">
      <div class="ring ${m.tone}" style="--p:${m.percent}" role="img" aria-label="${m.percent}%"><span>${m.percent}%</span></div>
      <p class="kw-score">${score.replace('{n}', `<strong>${m.found.length}</strong>`).replace('{m}', String(keywords.length))}</p>
    </div>
    ${m.missing.length ? `<h2>${t(UI.kw.missing)} <span class="count">${m.missing.length}</span></h2>
      <p class="tip small">${t(UI.kw.honest)}</p>
      ${m.missingCore.length ? `<p class="small muted">${t(UI.kw.skill)}</p><ul class="kw-list">${m.missingCore.map(chip).join('')}</ul>` : ''}
      ${m.missingTerms.length ? `<p class="small muted">${t(UI.kw.term)} · ${t(UI.kw.termHint)}</p><ul class="kw-list">${m.missingTerms.map(chip).join('')}</ul>` : ''}` : ''}
    ${m.found.length ? `<details class="passed"${m.missing.length ? '' : ' open'}><summary>${t(UI.kw.found)} <span class="count">${m.found.length}</span></summary><ul class="kw-list">${m.found.map(chip).join('')}</ul></details>` : ''}`,
  };
}

/** Draw the keywords page and wire the advert box, the clear button and the add-skill chips. */
export function renderKeywords(el: HTMLElement): void {
  const cv = store.getActive();
  el.innerHTML = `<h1>${t(UI.kw.title)}</h1>
    <p class="muted">${t(UI.kw.intro)}</p>
    <p class="small">${t(UI.activeCv)}: <strong>${esc(cv.label)}</strong> · ${esc(t(roleOf(cv).label))} · <a href="#/builder">${t(UI.editCv)}</a></p>
    <label class="field"><span>${t(UI.kw.paste)}</span>
      <textarea id="ad" rows="6" placeholder="${esc(t(UI.kw.pastePh))}">${esc(cv.jobAd ?? '')}</textarea></label>
    <p><button type="button" class="btn btn-ghost btn-sm" id="clear">${t(UI.kw.clear)}</button></p>
    <p id="kw-status" class="sr-only" role="status" aria-live="polite"></p>
    <div id="kw-out">${results(cv.jobAd ?? '').html}</div>`;

  const advert = el.querySelector<HTMLTextAreaElement>('#ad')!;
  const output = el.querySelector<HTMLElement>('#kw-out')!;
  const status = el.querySelector<HTMLElement>('#kw-status')!;
  let timer: number | undefined;

  /** Redraw the result and announce it; `announce` is said first (for example "Added Python"). */
  const update = (announce?: string): void => {
    const view = results(advert.value);
    output.innerHTML = view.html;
    status.textContent = announce ? `${announce}. ${view.status}` : view.status;
  };

  // Typing: save the advert on every keystroke, but only re-match once the person pauses.
  advert.addEventListener('input', () => {
    const active = store.getActive();
    active.jobAd = advert.value;
    store.save(active);
    clearTimeout(timer);
    timer = window.setTimeout(() => update(), TYPING_PAUSE_MS);
  });

  el.querySelector('#clear')!.addEventListener('click', () => {
    const active = store.getActive();
    active.jobAd = '';
    store.save(active, true);
    advert.value = '';
    update();
    advert.focus();
  });

  // Add a missing skill. The list is redrawn, so focus moves on to the next "add" button
  // (or the first one, or back to the advert) instead of being lost.
  output.addEventListener('click', (ev) => {
    const button = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-add]');
    if (!button) return;
    const active = store.getActive();
    const term = button.dataset.add!;
    addSkill(active, term);
    store.save(active, true);
    const nextTerm = button.closest('li')?.nextElementSibling?.querySelector<HTMLElement>('[data-add]')?.dataset.add;
    update(t(UI.kw.added).replace('{term}', term));
    const target = nextTerm
      ? output.querySelector<HTMLElement>(`[data-add="${CSS.escape(nextTerm)}"]`)
      : output.querySelector<HTMLElement>('[data-add]');
    (target ?? advert).focus();
  });
}
