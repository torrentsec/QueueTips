/**
 * Job-search toolkit pages
 * ========================
 *
 * Four smaller pages that help after the CV is written, all driven by the active CV's role and
 * target country:
 *
 *   #/phrases    the phrase bank: Korean-style lines next to strong English bullets
 *   #/interview  ten likely interview questions for the role, each with a STAR-answer prompt
 *   #/phone      phrases for the first phone screen with a recruiter
 *   #/linkedin   LinkedIn headlines, an About-section prompt and outreach messages
 *
 * The data comes from content/toolkit.ts and the role profiles; the gathering logic for the
 * phrase bank is in core/phrases.ts. These functions only draw and wire events.
 */

import { EXEMPLARS } from '../content/exemplars';
import { UI } from '../content/ui';
import { PHONE_GROUPS, aboutPrompt, linkedinHeadlines, outreachPrompts, starPrompt } from '../content/toolkit';
import { L, t } from '../services/i18n';
import * as store from '../services/store';
import { esc } from '../core/html';
import { copyBlock, wireCopy } from '../ui/copyBlock';
import { countryOf, roleOf } from '../core/cvContext';
import { appendBullet, jobName } from '../core/model';
import { filterPairs, phrasePairs } from '../core/phrases';

/** The active CV with its role and country, which every toolkit page needs. */
const context = () => {
  const cv = store.getActive();
  return { cv, role: roleOf(cv), country: countryOf(cv) };
};

/** One line under each page title saying which CV, country and role the page is using, with a link to change them. */
const activeCvLine = (): string => {
  const { cv, role, country } = context();
  return `<p class="small">${t(UI.activeCv)}: <strong>${esc(cv.label)}</strong> · ${esc(t(country.name))} · ${esc(t(role.label))} · <a href="#/builder">${t(UI.editCv)}</a></p>`;
};

/* ------------------------------------------------------------------------------------------------
 * Phrase bank (#/phrases)
 * --------------------------------------------------------------------------------------------- */

/** The search box text. Module-level so it survives the redraw on every keystroke and on language change. */
let query = '';

/** Draw the phrase bank, filtered by the search box, with a "Use this" button on every line. */
export function renderPhrases(el: HTMLElement): void {
  const { cv, role } = context();
  const all = phrasePairs(role, EXEMPLARS[role.id],
    (level, title) => `${t(UI.nativeExample)} · ${t(UI.ex.levels[level])} · ${title}`, L);
  const shown = filterPairs(all, query);
  const jobOptions = cv.experience.length
    ? cv.experience.map((_, i) => `<option value="${i}">${esc(jobName(cv, i))}</option>`).join('')
    : `<option value="-1">—</option>`; // no jobs yet: "Use this" will create one

  el.innerHTML = `<h1>${t(UI.phrasesTitle)}</h1><p class="muted">${t(UI.phrasesIntro)}</p>${activeCvLine()}
    <div class="grid2"><label class="field"><span>${t(UI.search)}</span><input id="q" value="${esc(query)}" placeholder="e.g. 매출 / conversion"></label>
    <label class="field"><span>${t(UI.addTo)}</span><select id="job">${jobOptions}</select></label></div>
    ${cv.experience.length ? '' : `<p class="muted small">${t(UI.noJobs)}</p>`}
    <ul class="checks">${shown.map((p) => `<li><p class="muted">${esc(p.before)}</p><p>→ <strong>${esc(p.after)}</strong></p>
      <button type="button" class="btn btn-sm" data-use="${esc(p.after)}">${t(UI.useThis)}</button></li>`).join('')}</ul>`;

  // Search: redraw the list, then put the caret back at the end of the box (the redraw replaced it).
  const search = el.querySelector<HTMLInputElement>('#q')!;
  search.addEventListener('input', () => {
    query = search.value;
    renderPhrases(el);
    const fresh = el.querySelector<HTMLInputElement>('#q')!;
    fresh.focus();
    fresh.setSelectionRange(fresh.value.length, fresh.value.length);
  });

  // "Use this": add the English bullet to the chosen job, save, and confirm on the button itself.
  el.querySelectorAll<HTMLButtonElement>('[data-use]').forEach((button) => button.addEventListener('click', () => {
    const chosen = Number(el.querySelector<HTMLSelectElement>('#job')!.value);
    const jobIndex = appendBullet(cv, chosen, button.dataset.use!);
    store.save(cv, true);
    button.textContent = `✓ ${t(UI.usedIn)} ${jobName(cv, jobIndex)}`;
    button.disabled = true;
  }));
}

/* ------------------------------------------------------------------------------------------------
 * Interview prep (#/interview)
 * --------------------------------------------------------------------------------------------- */

/** Draw the role's interview questions; each opens a STAR-method prompt to copy into an AI tool. */
export function renderInterview(el: HTMLElement): void {
  const { cv, role, country } = context();
  el.innerHTML = `<h1>${t(UI.interviewTitle)}</h1><p class="muted">${t(UI.interviewIntro)}</p>${activeCvLine()}
    <p><a href="#/phone">${t(UI.nav2.phone)} →</a></p>
    <ol class="checks">${role.interviewQuestions.map((q) => `<li>
      <div class="check-head"><span class="badge badge-dens">${t(UI.kind[q.kind])}</span><strong>${esc(L(q.q))}</strong></div>
      <p class="muted small">${esc(q.ko)}</p>
      <details class="help"><summary>${t(UI.starPrompt)}</summary>${copyBlock(starPrompt(q, cv, role, country), 8)}</details></li>`).join('')}</ol>`;
  wireCopy(el);
}

/* ------------------------------------------------------------------------------------------------
 * Phone screen (#/phone)
 * --------------------------------------------------------------------------------------------- */

/**
 * Draw the phone-screen phrases. The work-rights line uses the person's own wording from the CV,
 * or the country's most common visa wording when they have not written one yet.
 */
export function renderPhone(el: HTMLElement): void {
  const { cv, country } = context();
  const workRights = cv.profile.rightToWork.trim() || country.workRights[0].template;
  el.innerHTML = `<h1>${t(UI.phoneTitle)}</h1><p class="muted">${t(UI.phoneIntro)}</p>
    ${PHONE_GROUPS.map((g) => `<h2>${t(g.title)}</h2><ul class="checks">${g.phrases.map((p) =>
      `<li><strong>${esc(L(p.en.replace('{WORK_RIGHTS}', workRights)))}</strong><p class="muted small">${esc(p.ko)}</p></li>`).join('')}</ul>`).join('')}`;
}

/* ------------------------------------------------------------------------------------------------
 * LinkedIn kit (#/linkedin)
 * --------------------------------------------------------------------------------------------- */

/** Draw headline options, an About-section prompt, outreach messages and where to find recruiters. */
export function renderLinkedin(el: HTMLElement): void {
  const { cv, role, country } = context();
  el.innerHTML = `<h1>${t(UI.linkedinTitle)}</h1><p class="muted">${t(UI.linkedinIntro)}</p>${activeCvLine()}
    <h2>${t(UI.headlines)}</h2>${linkedinHeadlines(cv, role, country).map((h) => copyBlock(h, 2)).join('')}
    <h2>${t(UI.about)}</h2>${copyBlock(aboutPrompt(cv, role, country), 8)}
    <h2>${t(UI.outreach)}</h2>${outreachPrompts(cv, role, country).map((o) => `<h3>${t(o.title)}</h3>${copyBlock(o.text, 6)}`).join('')}
    <h2>${t(UI.findRecruiters)}</h2><ul>${country.recruiterTips.map((x) => `<li>${esc(t(x))}</li>`).join('')}</ul>`;
  wireCopy(el);
}
