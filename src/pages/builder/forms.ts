/**
 * CV builder: the form for each step
 * ==================================
 *
 * Builds the HTML for whichever builder step is showing. The page (./index.ts) puts it in the
 * form and handles every event; nothing here touches the DOM or saves anything.
 *
 * How the form talks to the page, through data attributes:
 *
 *   data-f="<path>"       a text field bound to a CV path ("experience.0.title"); saved on input
 *   data-bool="<path>"    a checkbox bound to a CV path; saved on change
 *   data-act, data-kind,  add / remove / move a job or degree
 *     data-i
 *   data-country, data-role, data-tpl, data-accent, data-font   picker buttons
 *   data-skill, data-title, data-wr                             one-click suggestions
 *   data-en*, data-ref*                                         English level and referee controls
 *
 * Help text is in the app's language; anything that goes onto the CV is English.
 */

import { UI } from '../../content/ui';
import { TITLE_UI, gradesFor, suggestTitles } from '../../content/toolkit';
import { ENGLISH_NATIVE_UI, NATIVE_UI, REQUIRED_TESTS, isCurrent, languagesLine } from '../../content/native';
import { t, L } from '../../services/i18n';
import { builderStep } from '../../services/builderNav';
import { esc } from '../../core/html';
import { lintPanel } from '../../ui/lintPanel';
import { countryGrid, roleGrid } from '../../ui/pickers';
import { countWords, estimatePages, renderFor, templateOf } from '../../ui/cvPreview';
import { countryOf, layoutOf, recommendedTemplates, roleOf } from '../../core/cvContext';
import { TEMPLATES } from '../../templates';
import { ACCENTS } from '../../templates/accents';
import type { Bi, CV, Referee, RoleProfile, SectionKey, TemplateId } from '../../types';

/** Example text in placeholders is English in both languages (it shows what to write on the CV). */
const english = (s: string): Bi => ({ en: s, ko: s });

/** A plain bullet list, escaped. */
const list = (items: string[]): string => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;

/**
 * A labelled text input (or a textarea, with `area` rows) bound to a CV path.
 * The path doubles as the hook the check page's "Fix" buttons use to focus a field.
 */
function field(path: string, value: string | undefined, label: Bi, opts: { area?: number; ph?: Bi; type?: string } = {}): string {
  const text = value ?? '';
  const placeholder = opts.ph ? ` placeholder="${esc(t(opts.ph))}"` : '';
  const control = opts.area
    ? `<textarea data-f="${path}" rows="${opts.area}"${placeholder}>${esc(text)}</textarea>`
    : `<input data-f="${path}" type="${opts.type ?? 'text'}" value="${esc(text)}"${placeholder}>`;
  return `<label class="field"><span>${esc(t(label))}</span>${control}</label>`;
}

/** ↑, ↓ and Remove buttons for entry `i` of `count` jobs or degrees. The ends disable the arrow that cannot move. */
function entryTools(kind: 'experience' | 'education', i: number, count: number): string {
  return `<div class="entry-tools">
    <button type="button" class="btn btn-sm" data-act="up" data-kind="${kind}" data-i="${i}" ${i === 0 ? 'disabled' : ''} aria-label="${t(UI.up)}">↑</button>
    <button type="button" class="btn btn-sm" data-act="down" data-kind="${kind}" data-i="${i}" ${i === count - 1 ? 'disabled' : ''} aria-label="${t(UI.down)}">↓</button>
    <button type="button" class="btn btn-sm btn-danger" data-act="remove" data-kind="${kind}" data-i="${i}">${t(UI.removeEntry)}</button>
  </div>`;
}

/** Role-specific help above a section: example profiles, before/after bullets, title mapping, skill chips. */
function roleHelp(role: RoleProfile, section: SectionKey): string {
  switch (section) {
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

/** Work-rights wording for the country: one chip per visa type (fills the field), the official link, and how sponsorship works. */
function workRightsHelp(cv: CV): string {
  const country = countryOf(cv);
  return `<details class="help"><summary>${t(UI.workRightsH)}</summary><p class="muted small">${t(UI.noLegal)}</p>
    <ul class="wr">${country.workRights.map((w) => `<li><button type="button" class="chip" data-wr="${esc(w.template)}">${esc(t(w.label))}</button>
      <a href="${esc(w.link.url)}" target="_blank" rel="noopener">${esc(t(w.link.label))}</a>
      <span class="muted small">${t(UI.lastChecked)} ${esc(w.link.lastChecked)}${w.link.verified ? '' : ` · ${t(UI.unverified)}`}</span></li>`).join('')}</ul>
    <p class="small"><strong>${t(UI.sponsorshipH)}</strong> ${esc(t(country.sponsorship))}</p></details>`;
}

/**
 * Job title helper: pick the Korean grade (사원, 대리, 과장…) and whether you managed people,
 * and get suggested English titles as chips. Individual contributors get a note that "Manager"
 * would overstate the role in English.
 */
function titleHelper(cv: CV, role: RoleProfile, i: number): string {
  const job = cv.experience[i];
  const grade = job.grade ?? '';
  const suggestions = grade ? suggestTitles(role, grade, !!job.managedPeople) : [];
  return `<div class="grid2">
      <label class="field"><span>${t(TITLE_UI.grade)}</span><select data-f="experience.${i}.grade"><option value="">—</option>${gradesFor(role).map((g) =>
        `<option${g === grade ? ' selected' : ''}>${esc(g)}</option>`).join('')}</select></label>
      <label class="field check"><input type="checkbox" data-bool="experience.${i}.managedPeople"${job.managedPeople ? ' checked' : ''}> <span>${t(TITLE_UI.managed)}</span></label>
    </div>
    ${suggestions.length ? `<p class="small">${t(TITLE_UI.suggest)}</p><div class="chips">${suggestions.map((x) =>
      `<button type="button" class="chip" data-title="${i}" data-value="${esc(L(x))}">${esc(L(x))}</button>`).join('')}</div>
      ${job.managedPeople ? '' : `<p class="muted small">${t(TITLE_UI.icNote)}</p>`}` : ''}`;
}

/**
 * English level helper. Most employers only need "Fluent English"; a test score is shown only
 * when the job or visa requires one. Builds a suggested Languages line to use with one click.
 */
function englishHelper(cv: CV): string {
  const level = cv.english ?? { test: '', score: '', tasks: [] };
  const suggestedLine = languagesLine(cv, cv.extras.languages);
  const U = ENGLISH_NATIVE_UI;
  return `<fieldset class="entry"><legend>${t(U.title)}</legend>
    <p class="small">${t(U.why)}</p>
    <label class="check"><input type="checkbox" data-en-req${level.required ? ' checked' : ''}> ${t(U.required)}</label>
    ${level.required ? `<div class="grid2"><label class="field"><span>${t(U.test)}</span><select data-en="test"><option value="">—</option>${REQUIRED_TESTS.map((x) =>
      `<option${x === level.test ? ' selected' : ''}>${x}</option>`).join('')}</select></label>
      <label class="field"><span>${t(U.score)}</span><input data-en="score" value="${esc(level.score)}" placeholder="7.5"></label></div>
      <label class="field"><span>${t(U.detail)}</span><input data-en="detail" value="${esc(level.detail ?? '')}" placeholder="${esc(t(U.detailPh))}"></label>
      <p class="muted small">${t(U.whyRequired)}</p>` : ''}
    <p class="small"><strong>${esc(suggestedLine).replace(/\n/g, '<br>')}</strong>
      <button type="button" class="btn btn-sm" data-en-use>${t(U.use)}</button></p></fieldset>`;
}

/**
 * Referees, following the country: left out entirely in the US, optional in the UK and Canada
 * ("available on request"), and listed with contact details by default in Australia and NZ.
 */
function refereesForm(cv: CV): string {
  const country = countryOf(cv);
  if (country.referees === 'omit') return `<p class="muted small">${t(UI.refOmit)}</p>`;
  const referees = cv.referees ?? { list: [] };
  const shown = referees.enabled ?? country.referees === 'with-contacts';
  const fields: [keyof Referee, Bi][] = [['name', UI.refName], ['title', UI.jobTitle], ['organisation', UI.employer], ['relationship', UI.refRel], ['email', UI.email], ['phone', UI.phone]];
  return `<fieldset class="entry"><legend>${t(UI.referees)}</legend>
    <label class="check"><input type="checkbox" data-ref-on${shown ? ' checked' : ''}> ${t(UI.refShow)}</label>
    <p class="muted small">${t(country.referees === 'with-contacts' ? UI.refHintOn : UI.refHintOff)}</p>
    ${shown ? referees.list.map((r, i) => `<div class="grid2">${fields.map(([key, label]) => field(`referees.list.${i}.${key}`, r[key], label)).join('')}</div>
      <button type="button" class="btn btn-sm btn-danger" data-ref-del="${i}">${t(UI.removeEntry)}</button>`).join('<hr>') +
      `<p><button type="button" class="btn btn-sm" data-ref-add>${t(UI.refAdd)}</button></p>` : ''}</fieldset>`;
}

/**
 * The layout step: accent colours, font pairs for the current template, and a gallery of every
 * template with a live thumbnail of this CV (or the role's sample CV while it is still blank).
 * Templates recommended for the role come first.
 */
function layoutForm(cv: CV): string {
  const role = roleOf(cv);
  const layout = layoutOf(cv);
  const current = templateOf(cv);
  const recommended = recommendedTemplates(cv);
  // Recommended templates first, in recommendation order; the rest keep their order.
  const rank = (id: TemplateId): number => recommended.indexOf(id) + 1 || 99;
  const sorted = [...TEMPLATES].sort((a, b) => rank(a.id) - rank(b.id));
  const cards = sorted.map((tpl) => `<button type="button" class="tpl-card" data-tpl="${tpl.id}" aria-pressed="${tpl.id === current.id}">
      <div class="thumb"><div class="sheet">${renderFor(cv, { tpl, sampleIfBlank: true })}</div></div>
      <strong>${esc(t(tpl.name))}</strong>
      <div class="badges">
        ${recommended.includes(tpl.id) ? `<span class="badge badge-rec">${t(UI.recommendedFor)} ${esc(t(role.label))}</span>` : ''}
        ${tpl.atsSafe ? `<span class="badge badge-ats">${t(UI.ats)}</span>` : `<span class="badge badge-warn">${t(UI.atsWarnBadge)}</span>`}
        <span class="badge badge-dens">${t(UI.density[tpl.density])}</span>
      </div></button>`).join('');
  return `<h2>${t(UI.layoutStep)}</h2><p class="muted small">${t(UI.layoutIntro)} ${t(UI.sampleNote)}</p>
    ${current.atsWarning ? `<p class="tip">${esc(t(current.atsWarning))}</p>` : ''}
    <p><strong>${t(UI.accent)}</strong></p><div class="swatches">${ACCENTS.map((a) =>
      `<button type="button" class="swatch" data-accent="${a.id}" style="background:${a.hex}" title="${esc(t(a.name))}" aria-label="${esc(t(a.name))}" aria-pressed="${a.id === layout.accent}"></button>`).join('')}</div>
    <p><strong>${t(UI.fonts)}</strong></p><div class="chips">${current.fontPairs.map((f, i) =>
      `<button type="button" class="chip" data-font="${i}" aria-pressed="${i === layout.fontPair}">${i === layout.fontPair ? '✓ ' : ''}${esc(f.label)}</button>`).join('')}</div>
    <div class="gallery">${cards}</div>`;
}

/** The fields for one job. */
function jobFields(cv: CV, role: RoleProfile, i: number): string {
  const job = cv.experience[i];
  const ph = role.placeholders;
  return `<fieldset class="entry">
    <legend>${esc(job.title || job.employer || `#${i + 1}`)}</legend>${entryTools('experience', i, cv.experience.length)}
    <div class="grid2">
      ${field(`experience.${i}.title`, job.title, UI.jobTitle, { ph: english(ph.jobTitle) })}${field(`experience.${i}.employer`, job.employer, UI.employer, { ph: english(ph.employer) })}
      ${field(`experience.${i}.location`, job.location, UI.location)}<div class="grid2">
      ${field(`experience.${i}.start`, job.start, UI.startDate)}${field(`experience.${i}.end`, job.end, UI.endDate)}</div>
    </div>
    ${lintPanel(cv, `experience.${i}.start`)}${lintPanel(cv, `experience.${i}.end`)}
    <label class="check"><input type="checkbox" data-bool="experience.${i}.current"${isCurrent(job) ? ' checked' : ''}> ${t(NATIVE_UI.current)}</label>
    ${titleHelper(cv, role, i)}
    ${field(`experience.${i}.officialTitle`, job.officialTitle, NATIVE_UI.official, { ph: NATIVE_UI.officialPh })}
    <p class="muted small">${t(NATIVE_UI.officialNote)}</p>
    ${field(`experience.${i}.scope`, job.scope, TITLE_UI.scope, { ph: TITLE_UI.scopePh })}
    ${field(`experience.${i}.employerNote`, job.employerNote, UI.employerNote, { ph: UI.employerNotePh })}
    ${field(`experience.${i}.bullets`, job.bullets.join('\n'), UI.bullets, { area: 5, ph: english(ph.bullets) })}${lintPanel(cv, `experience.${i}.bullets`)}
    <p class="small"><a href="#/rewrite/${i}.0">${t(UI.rw.link)} →</a></p>
  </fieldset>`;
}

/** The fields for one degree or qualification. */
function educationFields(cv: CV, i: number): string {
  const entry = cv.education[i];
  return `<fieldset class="entry">
    <legend>${esc(entry.qualification || entry.institution || `#${i + 1}`)}</legend>${entryTools('education', i, cv.education.length)}
    ${field(`education.${i}.qualification`, entry.qualification, UI.qualification)}
    <div class="grid2">
      ${field(`education.${i}.institution`, entry.institution, UI.institution)}${field(`education.${i}.location`, entry.location, UI.location)}
      ${field(`education.${i}.start`, entry.start, UI.startDate)}${field(`education.${i}.end`, entry.end, UI.endDate)}
    </div>${lintPanel(cv, `education.${i}.start`)}${lintPanel(cv, `education.${i}.end`)}
    ${field(`education.${i}.details`, entry.details, UI.details, { area: 2 })}
  </fieldset>`;
}

/** The form for the step the builder is on. */
export function stepForm(cv: CV, role: RoleProfile): string {
  const p = cv.profile;
  const ph = role.placeholders;
  switch (builderStep()) {
    case 'country': {
      const country = countryOf(cv);
      return `<h2>${t(UI.countryQ)}</h2><p class="muted small">${t(UI.countryIntro)}</p>${countryGrid(cv.countryId)}
        <div class="tip"><h4>${esc(t(country.name))}: ${esc(country.docName)}, ${esc(country.typicalPages)} ${t(UI.pagesNow)}, ${country.spelling}</h4><p>${esc(t(country.personalDetails))}</p>
        <ul>${country.guideNotes.map((n) => `<li>${esc(t(n))}</li>`).join('')}</ul></div>`;
    }
    case 'role':
      return `<h2>${t(UI.roleQ)}</h2><p class="muted small">${t(UI.roleIntro)}</p>${roleGrid(cv.roleId)}`;
    case 'layout':
      return layoutForm(cv);
    case 'profile':
      return `${roleHelp(role, 'profile')}<div class="grid2">
        ${field('profile.fullName', p.fullName, UI.fullName, { ph: UI.fullNamePh })}${field('profile.headline', p.headline, UI.headline, { ph: english(ph.headline) })}
        ${field('profile.email', p.email, UI.email, { type: 'email', ph: UI.emailPh })}${field('profile.phone', p.phone, UI.phone, { type: 'tel' })}
        ${field('profile.location', p.location, UI.location)}${field('profile.linkedin', p.linkedin, UI.linkedin, { ph: UI.linkedinPh })}
        ${field('profile.github', p.github, UI.github)}${field('profile.portfolio', p.portfolio, UI.portfolio)}
      </div>
      ${field('profile.rightToWork', p.rightToWork, UI.rightToWork, { ph: UI.rightToWorkPh })}
      ${workRightsHelp(cv)}
      ${field('profile.summary', p.summary, UI.summary, { area: 5, ph: english(ph.summary) })}${lintPanel(cv, 'profile.summary')}`;
    case 'experience':
      return roleHelp(role, 'experience') + cv.experience.map((_, i) => jobFields(cv, role, i)).join('')
        + `<button type="button" class="btn" data-act="add" data-kind="experience">${t(UI.addExperience)}</button>`;
    case 'education':
      return cv.education.map((_, i) => educationFields(cv, i)).join('')
        + `<button type="button" class="btn" data-act="add" data-kind="education">${t(UI.addEducation)}</button>`;
    case 'skills':
      // One skill per line in a textarea: quicker to type and paste than one box per skill.
      return roleHelp(role, 'skills') + field('skills', cv.skills.join('\n'), UI.skills, { area: 10, ph: english(ph.skills) });
    case 'extras':
      return englishHelper(cv)
        + (['languages', 'certifications', 'interests', 'references'] as const).map((key) => field(`extras.${key}`, cv.extras[key], UI[key], { area: 2 })).join('')
        + refereesForm(cv);
  }
}

/**
 * The page count and word count above the preview. Over the country's page limit, it turns
 * red and offers the Compact template (unless that is already in use).
 */
export function pageInfo(cv: CV): string {
  const pages = estimatePages(cv);
  const max = countryOf(cv).maxPages;
  const over = pages > max;
  return `<div class="pagecount no-print${over ? ' over' : ''}" id="pagecount">~${pages} ${t(UI.pagesNow)} · ${countWords(cv)} ${t(UI.wordsNow)}
    ${over ? `<span>${t(UI.overTwo).replace(/\{max\}/g, String(max))}</span>${templateOf(cv).id !== 'compact' ? `<button type="button" class="btn btn-sm" data-tpl="compact">${t(UI.useCompact)}</button>` : ''}` : ''}</div>`;
}
