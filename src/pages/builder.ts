import { UI } from '../content/ui';
import { esc, t } from '../lib/i18n';
import * as store from '../lib/store';
import type { Bi, CV, Referee, RoleProfile, SectionKey } from '../types';
import { ROLES } from '../content/roles';
import { TEMPLATES } from '../templates';
import { ACCENTS } from '../templates/accents';
import { countryOf, estimatePages, layoutOf, recommendedTemplates, renderFor, roleOf, templateOf } from '../lib/active';
import { COUNTRIES } from '../content/countries';
import { TITLE_UI, gradesFor, suggestTitles } from '../content/toolkit';
import { ENGLISH_NATIVE_UI, NATIVE_UI, REQUIRED_TESTS, isCurrent, languagesLine } from '../content/native';
import { applyLintAction, isLintPath, lintBody, lintPanel } from './lintpanel';
import { L } from '../lib/i18n';
import { printAs } from '../lib/filename';

type Step = 'country' | 'role' | SectionKey | 'layout';
let step: Step = 'country';
/** Open the builder on a given step (used by the landing page role picker). */
export const setStep = (s: Step): void => { step = s; };
let pendingFocus: string | null = null;
let nextFocus: string | null = null;
/** Listeners on the page container are removed on every re-render so they never pile up or keep a stale CV. */
let listeners: AbortController | null = null;
/** Open a step and focus a field in it (used by the checker's Fix buttons). */
export const setStepFocus = (s: Step, selector: string): void => { step = s; pendingFocus = selector; };
/** First content step after picking a role, so a new user walks the steps in order. */
export const firstSection = (cv: CV): Step => roleOf(cv).sectionOrder[0];
const motion = (): ScrollBehavior => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
const focusKey = (a: HTMLElement): string | null => {
  if (a.id) return `#${CSS.escape(a.id)}`;
  const sel = Array.from(a.attributes).filter((at) => at.name.startsWith('data-')).map((at) => `[${at.name}="${CSS.escape(at.value)}"]`).join('');
  return sel || null;
};
const en = (s: string): Bi => ({ en: s, ko: s });
const list = (items: string[]): string => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;

/** Text input / textarea bound to a dotted path in the CV (e.g. "experience.0.title"). */
function field(path: string, value: string | undefined, label: Bi, opts: { area?: number; ph?: Bi; type?: string } = {}): string {
  value = value ?? '';
  const ph = opts.ph ? ` placeholder="${esc(t(opts.ph))}"` : '';
  const ctrl = opts.area
    ? `<textarea data-f="${path}" rows="${opts.area}"${ph}>${esc(value)}</textarea>`
    : `<input data-f="${path}" type="${opts.type ?? 'text'}" value="${esc(value)}"${ph}>`;
  return `<label class="field"><span>${esc(t(label))}</span>${ctrl}</label>`;
}

function setPath(cv: CV, path: string, value: string): void {
  const keys = path.split('.');
  const last = keys.pop()!;
  let obj = cv as unknown as Record<string, unknown>;
  for (const k of keys) obj = obj[k] as Record<string, unknown>;
  obj[last] = last === 'bullets' || last === 'skills' ? value.split('\n') : value;
}

function setBool(cv: CV, path: string, value: boolean): void {
  const keys = path.split('.');
  const last = keys.pop()!;
  let obj = cv as unknown as Record<string, unknown>;
  for (const k of keys) obj = obj[k] as Record<string, unknown>;
  obj[last] = value;
}

function entryTools(kind: string, i: number, n: number): string {
  return `<div class="entry-tools">
    <button type="button" class="btn btn-sm" data-act="up" data-kind="${kind}" data-i="${i}" ${i === 0 ? 'disabled' : ''} aria-label="${t(UI.up)}">↑</button>
    <button type="button" class="btn btn-sm" data-act="down" data-kind="${kind}" data-i="${i}" ${i === n - 1 ? 'disabled' : ''} aria-label="${t(UI.down)}">↓</button>
    <button type="button" class="btn btn-sm btn-danger" data-act="remove" data-kind="${kind}" data-i="${i}">${t(UI.removeEntry)}</button>
  </div>`;
}

/** Country picker grid (also used on the landing page). */
export function countryGrid(selected: string | undefined): string {
  return `<div class="role-grid">${COUNTRIES.map((c) => `<button type="button" class="role-card" data-country="${c.id}" aria-pressed="${c.id === (selected ?? 'uk')}">
    <strong>${esc(t(c.name))}</strong><span>${esc(c.docName)} · ${c.typicalPages}p · ${c.spelling}</span></button>`).join('')}</div>`;
}

/** Role picker grid (also used on the landing page). */
export function roleGrid(selected: string | undefined): string {
  return `<div class="role-grid">${ROLES.map((r) => `<button type="button" class="role-card" data-role="${r.id}" aria-pressed="${r.id === (selected ?? 'other')}">
    <strong>${esc(t(r.label))}</strong><span>${esc(r.ukTitles.slice(0, 2).join(' · '))}</span></button>`).join('')}</div>`;
}

function roleHelp(role: RoleProfile, s: SectionKey): string {
  switch (s) {
    case 'profile': return `<div class="tip"><h4>${t(UI.profileTips)}</h4><p>${esc(t(role.profileGuidance))}</p>
      <details class="help"><summary>${t(UI.examples)}</summary>${role.exampleProfiles.map((x) => `<p class="small">${esc(L(x))}</p>`).join('')}</details></div>`;
    case 'experience': return `<div class="tip"><details class="help"><summary>${t(UI.bulletPairsH)}</summary>
        <table class="pairs">${role.bulletPairs.map((b) => `<tr><td>${esc(b.before)}</td><td>→</td><td>${esc(L(b.after))}</td></tr>`).join('')}</table></details>
      <details class="help"><summary>${t(UI.titleMapH)}</summary>
        <table class="pairs">${role.titleMap.map((m) => `<tr><td>${esc(m.ko)}</td><td>→</td><td><strong>${esc(L(m.uk))}</strong>${m.note ? ` <span class="muted">${esc(m.note)}</span>` : ''}</td></tr>`).join('')}</table></details>
      <p class="small"><a href="#/phrases">${t(UI.phraseLink)}</a></p>
      <details class="help"><summary>${t(UI.verbsH)} · ${t(UI.metricsH)}</summary><p class="small">${esc(L(role.actionVerbs.join(', ')))}</p>${list(role.metrics.map(L))}</details></div>`;
    case 'skills': return `<div class="tip"><h4>${t(UI.taxonomyH)}</h4>${role.skillsTaxonomy.map((g) =>
        `<p class="small"><strong>${esc(g.name)}</strong></p><div class="chips">${g.items.map((i) => `<button type="button" class="chip" data-skill="${esc(i)}">+ ${esc(i)}</button>`).join('')}</div>`).join('')}
      <details class="help"><summary>${t(UI.keywordsH)}</summary><p class="small">${esc(L(role.ukKeywords.join(', ')))}</p></details></div>`;
    default: return '';
  }
}

function stepForm(cv: CV, role: RoleProfile): string {
  const p = cv.profile;
  const ph = role.placeholders;
  switch (step) {
    case 'country': {
      const c = countryOf(cv);
      return `<h2>${t(UI.countryQ)}</h2><p class="muted small">${t(UI.countryIntro)}</p>${countryGrid(cv.countryId)}
        <div class="tip"><h4>${esc(t(c.name))}: ${esc(c.docName)}, ${esc(c.typicalPages)} ${t(UI.pagesNow)}, ${c.spelling}</h4><p>${esc(t(c.personalDetails))}</p>
        <ul>${c.guideNotes.map((n) => `<li>${esc(t(n))}</li>`).join('')}</ul></div>`;
    }
    case 'role': return `<h2>${t(UI.roleQ)}</h2><p class="muted small">${t(UI.roleIntro)}</p>${roleGrid(cv.roleId)}`;
    case 'layout': return layoutForm(cv);
    case 'profile': return `${roleHelp(role, 'profile')}<div class="grid2">
        ${field('profile.fullName', p.fullName, UI.fullName)}${field('profile.headline', p.headline, UI.headline, { ph: en(ph.headline) })}
        ${field('profile.email', p.email, UI.email, { type: 'email' })}${field('profile.phone', p.phone, UI.phone, { type: 'tel' })}
        ${field('profile.location', p.location, UI.location)}${field('profile.linkedin', p.linkedin, UI.linkedin)}
        ${field('profile.github', p.github, UI.github)}${field('profile.portfolio', p.portfolio, UI.portfolio)}
      </div>
      ${field('profile.rightToWork', p.rightToWork, UI.rightToWork, { ph: UI.rightToWorkPh })}
      ${workRightsHelp(cv)}
      ${field('profile.summary', p.summary, UI.summary, { area: 5, ph: en(ph.summary) })}${lintPanel(cv, 'profile.summary')}`;
    case 'experience': return roleHelp(role, 'experience') + cv.experience.map((e, i) => `<fieldset class="entry">
        <legend>${esc(e.title || e.employer || `#${i + 1}`)}</legend>${entryTools('experience', i, cv.experience.length)}
        <div class="grid2">
          ${field(`experience.${i}.title`, e.title, UI.jobTitle, { ph: en(ph.jobTitle) })}${field(`experience.${i}.employer`, e.employer, UI.employer, { ph: en(ph.employer) })}
          ${field(`experience.${i}.location`, e.location, UI.location)}<div class="grid2">
          ${field(`experience.${i}.start`, e.start, UI.startDate)}${field(`experience.${i}.end`, e.end, UI.endDate)}</div>
        </div>
        ${lintPanel(cv, `experience.${i}.start`)}${lintPanel(cv, `experience.${i}.end`)}
        <label class="check"><input type="checkbox" data-bool="experience.${i}.current"${isCurrent(e) ? ' checked' : ''}> ${t(NATIVE_UI.current)}</label>
        ${titleHelper(cv, role, i)}
        ${field(`experience.${i}.officialTitle`, e.officialTitle, NATIVE_UI.official, { ph: NATIVE_UI.officialPh })}
        <p class="muted small">${t(NATIVE_UI.officialNote)}</p>
        ${field(`experience.${i}.scope`, e.scope, TITLE_UI.scope, { ph: TITLE_UI.scopePh })}
        ${field(`experience.${i}.employerNote`, e.employerNote, UI.employerNote, { ph: UI.employerNotePh })}
        ${field(`experience.${i}.bullets`, e.bullets.join('\n'), UI.bullets, { area: 5, ph: en(ph.bullets) })}${lintPanel(cv, `experience.${i}.bullets`)}
        <p class="small"><a href="#/rewrite/${i}.0">${t(UI.rw.link)} →</a></p>
      </fieldset>`).join('') + `<button type="button" class="btn" data-act="add" data-kind="experience">${t(UI.addExperience)}</button>`;
    case 'education': return cv.education.map((e, i) => `<fieldset class="entry">
        <legend>${esc(e.qualification || e.institution || `#${i + 1}`)}</legend>${entryTools('education', i, cv.education.length)}
        ${field(`education.${i}.qualification`, e.qualification, UI.qualification)}
        <div class="grid2">
          ${field(`education.${i}.institution`, e.institution, UI.institution)}${field(`education.${i}.location`, e.location, UI.location)}
          ${field(`education.${i}.start`, e.start, UI.startDate)}${field(`education.${i}.end`, e.end, UI.endDate)}
        </div>${lintPanel(cv, `education.${i}.start`)}${lintPanel(cv, `education.${i}.end`)}
        ${field(`education.${i}.details`, e.details, UI.details, { area: 2 })}
      </fieldset>`).join('') + `<button type="button" class="btn" data-act="add" data-kind="education">${t(UI.addEducation)}</button>`;
    case 'skills': return roleHelp(role, 'skills') + field('skills', cv.skills.join('\n'), UI.skills, { area: 10, ph: en(ph.skills) });
    case 'extras': return englishHelper(cv) + ['languages', 'certifications', 'interests', 'references'].map((k) =>
      field(`extras.${k}`, cv.extras[k as keyof CV['extras']], UI[k as 'languages'], { area: 2 })).join('') + refereesForm(cv);
  }
}

function workRightsHelp(cv: CV): string {
  const c = countryOf(cv);
  return `<details class="help"><summary>${t(UI.workRightsH)}</summary><p class="muted small">${t(UI.noLegal)}</p>
    <ul class="wr">${c.workRights.map((w) => `<li><button type="button" class="chip" data-wr="${esc(w.template)}">${esc(t(w.label))}</button>
      <a href="${esc(w.link.url)}" target="_blank" rel="noopener">${esc(t(w.link.label))}</a>
      <span class="muted small">${t(UI.lastChecked)} ${esc(w.link.lastChecked)}${w.link.verified ? '' : ` · ${t(UI.unverified)}`}</span></li>`).join('')}</ul>
    <p class="small"><strong>${t(UI.sponsorshipH)}</strong> ${esc(t(c.sponsorship))}</p></details>`;
}

function titleHelper(cv: CV, role: RoleProfile, i: number): string {
  const e = cv.experience[i];
  const grade = e.grade ?? '';
  const sugg = grade ? suggestTitles(role, grade, !!e.managedPeople) : [];
  return `<div class="grid2">
      <label class="field"><span>${t(TITLE_UI.grade)}</span><select data-f="experience.${i}.grade"><option value="">—</option>${gradesFor(role).map((g) =>
        `<option${g === grade ? ' selected' : ''}>${esc(g)}</option>`).join('')}</select></label>
      <label class="field check"><input type="checkbox" data-bool="experience.${i}.managedPeople"${e.managedPeople ? ' checked' : ''}> <span>${t(TITLE_UI.managed)}</span></label>
    </div>
    ${sugg.length ? `<p class="small">${t(TITLE_UI.suggest)}</p><div class="chips">${sugg.map((x) =>
      `<button type="button" class="chip" data-title="${i}" data-value="${esc(L(x))}">${esc(L(x))}</button>`).join('')}</div>
      ${e.managedPeople ? '' : `<p class="muted small">${t(TITLE_UI.icNote)}</p>`}` : ''}`;
}

function englishHelper(cv: CV): string {
  const en = cv.english ?? { test: '', score: '', tasks: [] };
  const line = languagesLine(cv, cv.extras.languages);
  const U = ENGLISH_NATIVE_UI;
  return `<fieldset class="entry"><legend>${t(U.title)}</legend>
    <p class="small">${t(U.why)}</p>
    <label class="check"><input type="checkbox" data-en-req${en.required ? ' checked' : ''}> ${t(U.required)}</label>
    ${en.required ? `<div class="grid2"><label class="field"><span>${t(U.test)}</span><select data-en="test"><option value="">—</option>${REQUIRED_TESTS.map((x) =>
      `<option${x === en.test ? ' selected' : ''}>${x}</option>`).join('')}</select></label>
      <label class="field"><span>${t(U.score)}</span><input data-en="score" value="${esc(en.score)}" placeholder="7.5"></label></div>
      <label class="field"><span>${t(U.detail)}</span><input data-en="detail" value="${esc(en.detail ?? '')}" placeholder="${esc(t(U.detailPh))}"></label>
      <p class="muted small">${t(U.whyRequired)}</p>` : ''}
    <p class="small"><strong>${esc(line).replace(/\n/g, '<br>')}</strong>
      <button type="button" class="btn btn-sm" data-en-use>${t(U.use)}</button></p></fieldset>`;
}

function refereesForm(cv: CV): string {
  const c = countryOf(cv);
  if (c.referees === 'omit') return `<p class="muted small">${t(UI.refOmit)}</p>`;
  const r = cv.referees ?? { list: [] };
  const on = r.enabled ?? c.referees === 'with-contacts';
  const F: [keyof Referee, Bi][] = [['name', UI.refName], ['title', UI.jobTitle], ['organisation', UI.employer], ['relationship', UI.refRel], ['email', UI.email], ['phone', UI.phone]];
  return `<fieldset class="entry"><legend>${t(UI.referees)}</legend>
    <label class="check"><input type="checkbox" data-ref-on${on ? ' checked' : ''}> ${t(UI.refShow)}</label>
    <p class="muted small">${t(c.referees === 'with-contacts' ? UI.refHintOn : UI.refHintOff)}</p>
    ${on ? r.list.map((x, i) => `<div class="grid2">${F.map(([k, lab]) => field(`referees.list.${i}.${k}`, x[k], lab)).join('')}</div>
      <button type="button" class="btn btn-sm btn-danger" data-ref-del="${i}">${t(UI.removeEntry)}</button>`).join('<hr>') +
      `<p><button type="button" class="btn btn-sm" data-ref-add>${t(UI.refAdd)}</button></p>` : ''}</fieldset>`;
}

/** Template gallery: live thumbnails (user data, or role sample when blank), recommended first. */
function layoutForm(cv: CV): string {
  const role = roleOf(cv);
  const layout = layoutOf(cv);
  const tpl = templateOf(cv);
  const rec = recommendedTemplates(cv);
  const sorted = [...TEMPLATES].sort((a, b) => (rec.indexOf(a.id) + 1 || 99) - (rec.indexOf(b.id) + 1 || 99));
  const cards = sorted.map((tp) => `<button type="button" class="tpl-card" data-tpl="${tp.id}" aria-pressed="${tp.id === tpl.id}">
      <div class="thumb"><div class="sheet">${renderFor(cv, { tpl: tp, sampleIfBlank: true })}</div></div>
      <strong>${esc(t(tp.name))}</strong>
      <div class="badges">
        ${rec.includes(tp.id) ? `<span class="badge badge-rec">${t(UI.recommendedFor)} ${esc(t(role.label))}</span>` : ''}
        ${tp.atsSafe ? `<span class="badge badge-ats">${t(UI.ats)}</span>` : `<span class="badge badge-warn">${t(UI.atsWarnBadge)}</span>`}
        <span class="badge badge-dens">${t(UI.density[tp.density])}</span>
      </div></button>`).join('');
  return `<h2>${t(UI.layoutStep)}</h2><p class="muted small">${t(UI.layoutIntro)} ${t(UI.sampleNote)}</p>
    ${tpl.atsWarning ? `<p class="tip">${esc(t(tpl.atsWarning))}</p>` : ''}
    <p><strong>${t(UI.accent)}</strong></p><div class="swatches">${ACCENTS.map((a) =>
      `<button type="button" class="swatch" data-accent="${a.id}" style="background:${a.hex}" title="${esc(t(a.name))}" aria-label="${esc(t(a.name))}" aria-pressed="${a.id === layout.accent}"></button>`).join('')}</div>
    <p><strong>${t(UI.fonts)}</strong></p><div class="chips">${tpl.fontPairs.map((f, i) =>
      `<button type="button" class="chip" data-font="${i}" aria-pressed="${i === layout.fontPair}">${i === layout.fontPair ? '✓ ' : ''}${esc(f.label)}</button>`).join('')}</div>
    <div class="gallery">${cards}</div>`;
}

function pageInfo(cv: CV): string {
  const n = estimatePages(cv);
  const max = countryOf(cv).maxPages;
  const over = n > max;
  const words = (renderFor(cv).replace(/<[^>]+>/g, ' ').match(/[\p{L}\p{N}£$€%][\p{L}\p{N}'’.,%-]*/gu) ?? []).length;
  return `<div class="pagecount no-print${over ? ' over' : ''}" id="pagecount">~${n} ${t(UI.pagesNow)} · ${words} ${t(UI.wordsNow)}
    ${over ? `<span>${t(UI.overTwo).replace(/\{max\}/g, String(max))}</span>${templateOf(cv).id !== 'compact' ? `<button type="button" class="btn btn-sm" data-tpl="compact">${t(UI.useCompact)}</button>` : ''}` : ''}</div>`;
}

function download(name: string, text: string, type: string): void {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

async function exportWord(cv: CV): Promise<void> {
  try {
    const { downloadDocx } = await import('../export/docx');
    await downloadDocx(cv, roleOf(cv), templateOf(cv), layoutOf(cv), countryOf(cv));
  } catch (e) { console.error(e); alert(t(UI.wordFail)); }
}

/** Completion state per step, for the stepper and progress bar (goal-gradient). */
function stepDone(cv: CV, s: Step): boolean {
  const has = (x?: string) => !!x && x.trim().length > 0;
  switch (s) {
    case 'country': return !!cv.countryId;
    case 'role': return !!cv.roleId;
    case 'profile': return has(cv.profile.fullName) && has(cv.profile.email) && has(cv.profile.summary);
    case 'experience': return cv.experience.some((e) => has(e.title) && e.bullets.filter(has).length >= 2);
    case 'education': return cv.education.some((e) => has(e.qualification));
    case 'skills': return cv.skills.filter(has).length >= 3;
    case 'extras': return has(cv.extras.languages);
    case 'layout': return !!cv.layout;
  }
}

export function renderBuilder(el: HTMLElement): void {
  listeners?.abort();
  listeners = new AbortController();
  const { signal } = listeners;
  const cv = store.getActive();
  const role = roleOf(cv);
  const steps: Step[] = ['country', 'role', ...role.sectionOrder, 'layout'];
  const label = (s: Step): string => s === 'country' ? t(UI.countryStep) : s === 'role' ? t(UI.roleStep) : s === 'layout' ? t(UI.layoutStep) : t(UI.steps[s]);
  const i = steps.indexOf(step);
  const doneCount = steps.filter((x) => stepDone(cv, x)).length;
  const prev = steps[i - 1], next = steps[i + 1];
  el.innerHTML = `<h1 class="sr-only">${t(UI.nav.builder)}</h1><div class="toolbar no-print">
      <div class="tb-group">
        <select id="ver" aria-label="${esc(t(UI.version))}">${store.list().map((c) =>
          `<option value="${c.id}"${c.id === cv.id ? ' selected' : ''}>${esc(c.label)}</option>`).join('')}</select>
        <button type="button" class="btn btn-icon" popovertarget="vmenu" aria-label="${esc(t(UI.ux.manage))}" title="${esc(t(UI.ux.manage))}">⋯</button>
        <div id="vmenu" popover class="menu">
          <button class="menu-item" data-v="new">${t(UI.newCv)}</button>
          <button class="menu-item" data-v="dup">${t(UI.duplicate)}</button>
          <button class="menu-item" data-v="ren">${t(UI.rename)}</button>
          <hr><button class="menu-item" data-v="backup">${t(UI.backup)}</button>
          <button class="menu-item" data-v="restore">${t(UI.restore)}</button><input type="file" id="restore" accept="application/json,.json" hidden>
          <hr><button class="menu-item danger" data-v="del">${t(UI.del)}</button>
        </div>
        <span class="save-chip" id="saved" aria-live="polite">${t(UI.ux.autosave)}</span>
      </div>
      <div class="tb-group tb-export">
        <button class="btn" id="word">Word</button>
        <button class="btn btn-primary" id="print" title="${esc(t(UI.printHint))}">PDF</button>
      </div>
    </div>
    <dialog id="worddlg"><p>${t(UI.wordTwoCol)}</p><form method="dialog" class="actions">
      <button class="btn" value="cancel">${t(UI.cancel)}</button><button class="btn btn-primary" value="go">${t(UI.wordGo)}</button></form></dialog>
    <div class="builder">
      <div class="editor no-print">
        <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${steps.length}" aria-valuenow="${doneCount}"
          aria-label="${doneCount}/${steps.length} ${esc(t(UI.ux.done))}"><span style="--p:${(doneCount / steps.length) * 100}%"></span></div>
        <nav class="stepper" aria-label="${esc(t(UI.ux.steps))}">${steps.map((s, n) =>
          `<button type="button" data-step="${s}"${s === step ? ' aria-current="step"' : ''} class="${stepDone(cv, s) ? 'is-done' : ''}">
            <span class="dot" aria-hidden="true">${stepDone(cv, s) ? '✓' : n + 1}</span>${label(s)}${stepDone(cv, s) ? `<span class="sr-only"> (${esc(t(UI.ux.done))})</span>` : ''}</button>`).join('')}</nav>
        <p class="context small"><span>${esc(t(countryOf(cv).name))}</span><span>${esc(t(role.label))}</span><span class="muted">${t(UI.englishOnly)}</span></p>
        <form class="form" autocomplete="off">${stepForm(cv, role)}</form>
        <div class="step-nav">
          ${prev ? `<button type="button" class="btn btn-ghost" data-step="${prev}">← ${label(prev)}</button>` : '<span></span>'}
          ${next ? `<button type="button" class="btn btn-primary" data-step="${next}">${t(UI.ux.next)}: ${label(next)} →</button>`
            : `<a class="btn btn-primary" href="#/check">${t(UI.nav.check)} →</a>`}
        </div>
      </div>
      <div class="preview-wrap" id="preview" tabindex="-1"><div class="preview-head no-print"><span>${t(UI.previewTitle)}</span><span id="pc">${pageInfo(cv)}</span></div>
        <div class="sheet" id="sheet">${renderFor(cv)}</div></div>
    </div>
    <button type="button" class="fab no-print" id="fab">${t(UI.ux.showPreview)}</button>`;

  const vmenu = el.querySelector<HTMLElement>('#vmenu')!;
  vmenu.addEventListener('toggle', (ev) => {
    if ((ev as ToggleEvent).newState !== 'open') return;
    const r = el.querySelector<HTMLElement>('[popovertarget="vmenu"]')!.getBoundingClientRect();
    vmenu.style.top = `${r.bottom + 6}px`;
    vmenu.style.left = `${Math.max(8, Math.min(r.left, innerWidth - vmenu.offsetWidth - 8))}px`;
  });
  const sheet = el.querySelector<HTMLElement>('#sheet')!;
  const pc = el.querySelector<HTMLElement>('#pc')!;
  const saved = el.querySelector<HTMLElement>('#saved')!;
  /** Re-render, then put focus back on the same control (by id or data-* key) so keyboard users keep their place. */
  const rerender = (): void => {
    const a = document.activeElement as HTMLElement | null;
    const key = nextFocus ?? (a && el.contains(a) ? focusKey(a) : null);
    nextFocus = null;
    renderBuilder(el);
    const back = key ? el.querySelector<HTMLElement>(key) : null;
    if (back) back.focus({ preventScroll: true });
    // The control is gone (e.g. a role card after moving on): land on the step's first field instead of <body>.
    else if (key) el.querySelector<HTMLElement>('.form input, .form textarea, .form select, .form button')?.focus({ preventScroll: true });
  };
  const commit = (): void => { store.save(cv, true); rerender(); };
  let pcTimer: number | undefined;
  let lintTimer: number | undefined;

  el.querySelector('.form')!.addEventListener('input', (ev) => {
    const target = ev.target as HTMLInputElement | HTMLTextAreaElement;
    if (!target.dataset.f) return;
    setPath(cv, target.dataset.f, target.value);
    store.save(cv);
    sheet.innerHTML = renderFor(cv);
    clearTimeout(pcTimer);
    pcTimer = window.setTimeout(() => { pc.innerHTML = pageInfo(cv); }, 300);
    const lp = target.dataset.f;
    if (isLintPath(lp)) {
      clearTimeout(lintTimer);
      lintTimer = window.setTimeout(() => {
        const box = el.querySelector<HTMLElement>(`[data-lint-for="${lp}"]`);
        if (box) box.innerHTML = lintBody(cv, lp);
      }, 400);
    }
    saved.textContent = t(UI.ux.autosave);
    saved.classList.remove('pulse'); void saved.offsetWidth; saved.classList.add('pulse');
  });
  el.querySelector('.form')!.addEventListener('submit', (ev) => ev.preventDefault());
  // selects, checkboxes and the English helper commit on change (they also re-render dependent hints)
  el.querySelector('.form')!.addEventListener('change', (ev) => {
    const x = ev.target as HTMLInputElement;
    if (x.dataset.bool) { setBool(cv, x.dataset.bool, x.checked); return commit(); }
    if (x.tagName === 'SELECT' && x.dataset.f) return commit();
    if (x.dataset.refOn !== undefined) { cv.referees = { list: [], ...cv.referees, enabled: x.checked }; return commit(); }
    const en = cv.english ?? (cv.english = { test: '', score: '', tasks: [] });
    if (x.dataset.enReq !== undefined) { en.required = x.checked; if (!x.checked) { en.test = ''; en.score = ''; } return commit(); }
    if (x.dataset.en === 'test') { en.test = x.value as typeof en.test; return commit(); }
    if (x.dataset.en === 'score') { en.score = x.value; return commit(); }
    if (x.dataset.en === 'detail') { en.detail = x.value; return commit(); }
  });

  el.addEventListener('click', (ev) => {
    const tgt = ev.target as HTMLElement;
    const cBtn = tgt.closest<HTMLElement>('[data-country]');
    if (cBtn) { cv.countryId = cBtn.dataset.country as CV['countryId']; step = 'role'; return commit(); }
    const wr = tgt.closest<HTMLElement>('[data-wr]');
    if (wr) { cv.profile.rightToWork = wr.dataset.wr!; return commit(); }
    const ti = tgt.closest<HTMLElement>('[data-title]');
    if (ti) { cv.experience[Number(ti.dataset.title)].title = ti.dataset.value!; return commit(); }
    const enUse = tgt.closest<HTMLElement>('[data-en-use]');
    if (enUse) { cv.extras.languages = languagesLine(cv, cv.extras.languages); return commit(); }
    const lb = tgt.closest<HTMLElement>('[data-lint-fix],[data-lint-krw],[data-lint-set]');
    if (lb) {
      const r = applyLintAction(cv, lb);
      if (r) { setPath(cv, r.path, r.value); return commit(); }
    }
    if (tgt.closest('[data-ref-add]')) {
      cv.referees = { ...(cv.referees ?? { list: [] }), list: [...(cv.referees?.list ?? []), { id: store.uid(), name: '', title: '', organisation: '', email: '', phone: '', relationship: '' }] };
      return commit();
    }
    const rd = tgt.closest<HTMLElement>('[data-ref-del]');
    if (rd && cv.referees) { if (!confirm(t(UI.confirmRemove))) return; nextFocus = '[data-ref-add]'; cv.referees.list.splice(Number(rd.dataset.refDel), 1); return commit(); }
    const roleBtn = tgt.closest<HTMLElement>('[data-role]');
    if (roleBtn) { cv.roleId = roleBtn.dataset.role; step = firstSection(cv); return commit(); }
    const tplBtn = tgt.closest<HTMLElement>('[data-tpl]');
    if (tplBtn) { cv.layout = { ...layoutOf(cv), templateId: tplBtn.dataset.tpl as never, fontPair: 0 }; return commit(); }
    const acc = tgt.closest<HTMLElement>('[data-accent]');
    if (acc) { cv.layout = { ...layoutOf(cv), accent: acc.dataset.accent as never }; return commit(); }
    const font = tgt.closest<HTMLElement>('[data-font]');
    if (font) { cv.layout = { ...layoutOf(cv), fontPair: Number(font.dataset.font) }; return commit(); }
    const chip = tgt.closest<HTMLElement>('[data-skill]');
    if (chip) {
      const s = chip.dataset.skill!;
      if (!cv.skills.some((x) => x.trim().toLowerCase() === s.toLowerCase())) cv.skills = [...cv.skills.filter((x) => x.trim()), s];
      return commit();
    }
  }, { signal });

  el.querySelector('.form')!.addEventListener('click', (ev) => {
    const b = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-act]');
    if (!b) return;
    const items = (b.dataset.kind === 'experience' ? cv.experience : cv.education) as unknown[];
    const i = Number(b.dataset.i);
    const k = b.dataset.kind!;
    if (b.dataset.act === 'add') items.push(b.dataset.kind === 'experience' ? store.emptyExperience() : store.emptyEducation());
    else if (b.dataset.act === 'remove') {
      if (!confirm(t(UI.confirmRemove))) return;
      items.splice(i, 1);
      nextFocus = items.length ? `[data-act="remove"][data-kind="${k}"][data-i="${Math.min(i, items.length - 1)}"]` : `[data-act="add"][data-kind="${k}"]`;
    } else {
      const j = b.dataset.act === 'up' ? i - 1 : i + 1;
      if (j < 0 || j >= items.length) return;
      [items[i], items[j]] = [items[j], items[i]];
      const dir = (j === 0 && b.dataset.act === 'up') || (j === items.length - 1 && b.dataset.act === 'down') ? (b.dataset.act === 'up' ? 'down' : 'up') : b.dataset.act;
      nextFocus = `[data-act="${dir}"][data-kind="${k}"][data-i="${j}"]`; // follow the entry that moved
    }
    commit();
  });

  el.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((b) =>
    b.addEventListener('click', () => {
      const fromBottom = !!b.closest('.step-nav');
      step = b.dataset.step as Step; rerender();
      const cur = el.querySelector<HTMLElement>(`.stepper [data-step="${step}"]`);
      if (fromBottom) el.querySelector('.stepper')?.scrollIntoView({ block: 'start', behavior: motion() });
      cur?.scrollIntoView({ inline: 'center', block: 'nearest' });
      cur?.focus({ preventScroll: true });
    }));

  el.querySelector<HTMLSelectElement>('#ver')!.addEventListener('change', (ev) => {
    store.save(cv, true);
    store.setActive((ev.target as HTMLSelectElement).value);
    rerender();
  });
  el.querySelectorAll<HTMLButtonElement>('[data-v]').forEach((b) => b.addEventListener('click', () => {
    store.save(cv, true);
    const v = b.dataset.v;
    if (v === 'restore') { vmenu.hidePopover(); return el.querySelector<HTMLInputElement>('#restore')!.click(); }
    if (v === 'backup') return download(`queuetips-backup-${new Date().toISOString().slice(0, 10)}.json`, store.backupJSON(), 'application/json');
    if (v === 'new') { store.create(`CV ${store.list().length + 1}`); step = 'role'; }
    else if (v === 'dup') store.duplicate(cv.id);
    else if (v === 'ren') { const name = prompt(t(UI.renamePrompt), cv.label); if (name) store.rename(cv.id, name); }
    else if (v === 'del') { if (!confirm(t(UI.confirmDelete))) return; store.remove(cv.id); }
    vmenu.hidePopover?.();
    nextFocus = '#ver';
    rerender();
  }));
  el.querySelector<HTMLInputElement>('#restore')!.addEventListener('change', async (ev) => {
    const file = (ev.target as HTMLInputElement).files?.[0];
    if (!file) return;
    try { const n = store.restoreJSON(await file.text()); alert(`${n} ${t(UI.restored)}`); nextFocus = '#ver'; rerender(); }
    catch { alert(t(UI.restoreFail)); }
  });
  const fab = el.querySelector<HTMLElement>('#fab')!;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { fab.classList.toggle('is-hidden', e.isIntersecting); }, { threshold: 0.15 })
      .observe(el.querySelector('#preview')!);
  }
  fab.addEventListener('click', () => {
    const pv = el.querySelector<HTMLElement>('#preview')!;
    pv.focus({ preventScroll: true }); // the button hides once the preview is in view: move focus with it
    pv.scrollIntoView({ block: 'start', behavior: motion() });
  });
  const dlg = el.querySelector<HTMLDialogElement>('#worddlg')!;
  dlg.addEventListener('close', () => { if (dlg.returnValue === 'go') void exportWord(cv); });
  el.querySelector('#word')!.addEventListener('click', () => {
    store.save(cv, true);
    if (templateOf(cv).docx.twoColumn) { dlg.returnValue = ''; dlg.showModal(); } else void exportWord(cv);
  });
  el.querySelector('#print')!.addEventListener('click', () => { store.save(cv, true); printAs(cv.profile.fullName, 'CV'); });
  if (pendingFocus) {
    const f = el.querySelector<HTMLElement>(pendingFocus) ?? el.querySelector<HTMLElement>('.form input, .form textarea, .form select, .form button');
    pendingFocus = null;
    if (f) requestAnimationFrame(() => { f.focus({ preventScroll: true }); f.scrollIntoView({ block: 'center' }); });
  }
}
