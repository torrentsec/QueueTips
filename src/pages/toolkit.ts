import { EXEMPLAR_LEVELS } from '../types';
import { EXEMPLARS } from '../content/exemplars';
import { UI } from '../content/ui';
import { PHONE_GROUPS, aboutPrompt, linkedinHeadlines, outreachPrompts, starPrompt } from '../content/toolkit';
import { L, esc, t } from '../lib/i18n';
import { countryOf, roleOf } from '../lib/active';
import * as store from '../lib/store';
import { copyText } from './prompts';

const ctx = () => { const cv = store.getActive(); return { cv, role: roleOf(cv), country: countryOf(cv) }; };
const who = (): string => { const { cv, role, country } = ctx();
  return `<p class="small">${t(UI.activeCv)}: <strong>${esc(cv.label)}</strong> · ${esc(t(country.name))} · ${esc(t(role.label))} · <a href="#/builder">${t(UI.editCv)}</a></p>`; };

/** A read-only block with a Copy button. */
export const copyBlock = (text: string, rows = 6): string =>
  `<div class="copyblock"><textarea readonly rows="${rows}">${esc(text)}</textarea><button type="button" class="btn btn-sm btn-primary" data-copy>${t(UI.copy)}</button></div>`;
export function wireCopy(el: HTMLElement): void {
  el.addEventListener('click', async (ev) => {
    const btn = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-copy]');
    if (!btn) return;
    const ta = btn.parentElement!.querySelector('textarea')!;
    if (await copyText(ta.value)) { btn.textContent = t(UI.copied); setTimeout(() => { btn.textContent = t(UI.copy); }, 1500); }
    else { ta.focus(); ta.select(); }
  });
}

/* 4. Phrase bank */
let query = '';
export function renderPhrases(el: HTMLElement): void {
  const { cv, role } = ctx();
  const ex = EXEMPLARS[role.id];
  const native = ex ? EXEMPLAR_LEVELS.flatMap((lvl) => (ex[lvl]?.experience ?? []).flatMap((e) =>
    e.bullets.map((after) => ({ before: `${t(UI.nativeExample)} · ${t(UI.ex.levels[lvl])} · ${e.title}`, after: L(after) })))) : [];
  const pairs = [...role.bulletPairs, ...role.phraseBank].map((p) => ({ before: p.before, after: L(p.after) })).concat(native);
  const q = query.trim().toLowerCase();
  const shown = q ? pairs.filter((p) => `${p.before} ${p.after}`.toLowerCase().includes(q)) : pairs;
  el.innerHTML = `<h1>${t(UI.phrasesTitle)}</h1><p class="muted">${t(UI.phrasesIntro)}</p>${who()}
    <div class="grid2"><label class="field"><span>${t(UI.search)}</span><input id="q" value="${esc(query)}" placeholder="e.g. 매출 / conversion"></label>
    <label class="field"><span>${t(UI.addTo)}</span><select id="job">${cv.experience.length ? cv.experience.map((e, i) =>
      `<option value="${i}">${esc(e.title || e.employer || `#${i + 1}`)}</option>`).join('') : `<option value="-1">—</option>`}</select></label></div>
    ${cv.experience.length ? '' : `<p class="muted small">${t(UI.noJobs)}</p>`}
    <ul class="checks">${shown.map((p) => `<li><p class="muted">${esc(p.before)}</p><p>→ <strong>${esc(p.after)}</strong></p>
      <button type="button" class="btn btn-sm" data-use="${esc(p.after)}">${t(UI.useThis)}</button></li>`).join('')}</ul>`;
  const qi = el.querySelector<HTMLInputElement>('#q')!;
  qi.addEventListener('input', () => { query = qi.value; renderPhrases(el); const n = el.querySelector<HTMLInputElement>('#q')!; n.focus(); n.setSelectionRange(n.value.length, n.value.length); });
  el.querySelectorAll<HTMLButtonElement>('[data-use]').forEach((b) => b.addEventListener('click', () => {
    let i = Number(el.querySelector<HTMLSelectElement>('#job')!.value);
    if (i < 0) { cv.experience.push(store.emptyExperience()); i = cv.experience.length - 1; }
    const e = cv.experience[i];
    e.bullets = [...e.bullets.filter((x) => x.trim()), b.dataset.use!];
    store.save(cv, true);
    b.textContent = `✓ ${t(UI.usedIn)} ${e.title || e.employer || `#${i + 1}`}`; b.disabled = true;
  }));
}

/* 5. Interview prep */
export function renderInterview(el: HTMLElement): void {
  const { cv, role, country } = ctx();
  el.innerHTML = `<h1>${t(UI.interviewTitle)}</h1><p class="muted">${t(UI.interviewIntro)}</p>${who()}
    <p><a href="#/phone">${t(UI.nav2.phone)} →</a></p>
    <ol class="checks">${role.interviewQuestions.map((q) => `<li>
      <div class="check-head"><span class="badge badge-dens">${t(UI.kind[q.kind])}</span><strong>${esc(L(q.q))}</strong></div>
      <p class="muted small">${esc(q.ko)}</p>
      <details class="help"><summary>${t(UI.starPrompt)}</summary>${copyBlock(starPrompt(q, cv, role, country), 8)}</details></li>`).join('')}</ol>`;
  wireCopy(el);
}

/* Phone screen survival (shared) */
export function renderPhone(el: HTMLElement): void {
  const { cv, country } = ctx();
  const wr = cv.profile.rightToWork.trim() || country.workRights[0].template;
  el.innerHTML = `<h1>${t(UI.phoneTitle)}</h1><p class="muted">${t(UI.phoneIntro)}</p>
    ${PHONE_GROUPS.map((g) => `<h2>${t(g.title)}</h2><ul class="checks">${g.phrases.map((p) =>
      `<li><strong>${esc(L(p.en.replace('{WORK_RIGHTS}', wr)))}</strong><p class="muted small">${esc(p.ko)}</p></li>`).join('')}</ul>`).join('')}`;
}

/* 6. LinkedIn kit */
export function renderLinkedin(el: HTMLElement): void {
  const { cv, role, country } = ctx();
  el.innerHTML = `<h1>${t(UI.linkedinTitle)}</h1><p class="muted">${t(UI.linkedinIntro)}</p>${who()}
    <h2>${t(UI.headlines)}</h2>${linkedinHeadlines(cv, role, country).map((h) => copyBlock(h, 2)).join('')}
    <h2>${t(UI.about)}</h2>${copyBlock(aboutPrompt(cv, role, country), 8)}
    <h2>${t(UI.outreach)}</h2>${outreachPrompts(cv, role, country).map((o) => `<h3>${t(o.title)}</h3>${copyBlock(o.text, 6)}`).join('')}
    <h2>${t(UI.findRecruiters)}</h2><ul>${country.recruiterTips.map((x) => `<li>${esc(t(x))}</li>`).join('')}</ul>`;
  wireCopy(el);
}
