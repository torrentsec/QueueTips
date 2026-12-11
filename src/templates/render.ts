/**
 * CV and cover letter renderer
 * ============================
 *
 * Turns a CV into the HTML that is shown in the preview and printed to PDF. Every template uses
 * this same renderer: a template only changes the CSS, a few headings, the section order and a
 * handful of optional features (sidebar, skills band, impact box). Keeping one renderer means
 * a fix here reaches every template, and the Word export (export/docx.ts) can follow the same
 * rules.
 *
 * Rules that hold everywhere in this file:
 *   - The CV itself is always in English, whatever language the app is in.
 *   - Every piece of user text goes through esc(). Nothing the person typed is ever inserted raw.
 *   - Empty sections and empty entries are left out rather than shown with blank headings.
 *   - The main column comes first in the markup, so screen readers, PDF text and applicant
 *     tracking systems (ATS) read name, profile and experience before the sidebar.
 */

import { officialLine } from '../content/native';
import type { CVContent, CountryProfile, CoverLetter, LayoutChoice, RoleProfile, SectionKey, TemplateDef } from '../types';
import { ACCENTS } from './accents';
import { esc } from '../core/html';
import { PLACEHOLDER_NAME } from '../core/model';
import { refereePlan, workRightsLabel } from '../core/cvContext';
import { coverLines } from '../core/coverLetter';

/** True when a string has something other than spaces in it. */
const has = (s: string | undefined): s is string => !!s && !!s.trim();

/** "Mar 2020 – Feb 2024", or just one end if the other is blank. */
const range = (start: string, end: string): string => esc([start, end].filter(has).join(' – '));

/** Free text to paragraphs: a blank line starts a new paragraph, a single line break stays a line break. */
const para = (s: string): string =>
  s.trim().split(/\n{2,}/).map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');

/** Section headings, unless a template renames one (for example "Professional experience"). */
const DEFAULT_HEADINGS: Record<SectionKey, string> = {
  profile: 'Profile', experience: 'Experience', education: 'Education', skills: 'Skills', extras: 'Additional information',
};

/** How many bullets the "Selected impact" box shows at most. */
const IMPACT_BOX_SIZE = 4;

/**
 * The bullets for the "Selected impact" box some templates show at the top: the first few
 * bullets that contain a number, since those are the measurable results.
 */
function impactBullets(cv: CVContent): string[] {
  return cv.experience.flatMap((e) => e.bullets).map((b) => b.trim()).filter((b) => /\d/.test(b)).slice(0, IMPACT_BOX_SIZE);
}

/**
 * Render a CV with a template.
 *
 * @param cv       the CV's content (the person's own, or an example)
 * @param role     the role profile, which decides the default section order
 * @param tpl      the template: headings, features, fonts and section order override
 * @param layout   the person's choices for this CV: template, accent colour and font pair
 * @param country  the target country, which decides referees and the work-rights label
 * @returns an <article class="cv …"> element as an HTML string
 */
export function renderCV(cv: CVContent, role: RoleProfile, tpl: TemplateDef, layout: LayoutChoice, country: CountryProfile): string {
  const p = cv.profile;
  const features = tpl.features ?? {};
  const headings = { ...DEFAULT_HEADINGS, ...tpl.headings };
  const fonts = tpl.fontPairs[layout.fontPair] ?? tpl.fontPairs[0];
  const accent = (ACCENTS.find((a) => a.id === layout.accent) ?? ACCENTS[0]).hex;
  const style = `--accent:${accent};--font-head:${fonts.heading};--font-body:${fonts.body}`;

  // ---- Header: name, headline and one contact line ----
  const links = [p.linkedin, p.github, p.portfolio].filter(has).map((l) => `<span class="cv-link">${esc(l)}</span>`);
  // Each item carries its own separator, so the line can wrap between items; a separator that
  // would start a new line is clipped by base.css.
  const contact = [p.location, p.phone, p.email].filter(has).map((x) => `<span>${esc(x)}</span>`).concat(links)
    .map((x, i) => `<span class="ci">${i ? '<span class="sep"> | </span>' : ''}${x}</span>`).join('');
  const head = `<header class="cv-head">
    <h1 class="cv-name">${has(p.fullName) ? esc(p.fullName) : `<span class="cv-ph">${PLACEHOLDER_NAME}</span>`}</h1>
    ${has(p.headline) ? `<div class="cv-headline">${esc(p.headline)}</div>` : ''}
    ${contact ? `<div class="cv-contact">${contact}</div>` : ''}
  </header>`;

  /** Wrap a section body with its heading, or drop the section entirely when the body is empty. */
  const section = (key: SectionKey, body: string): string =>
    body.trim() ? `<section class="cv-sec cv-${key}"><h2>${headings[key]}</h2>${body}</section>` : '';

  const skills = cv.skills.map((s) => s.trim()).filter(Boolean);
  const extras = cv.extras;

  /** "Label: value" rows for the extras section, skipping rows with no value. */
  const extrasList = (rows: [string, string | undefined][]): string => {
    const items = rows.filter(([, v]) => has(v)).map(([k, v]) => `<li><strong>${k}:</strong> ${esc(v!)}</li>`).join('');
    return items ? `<ul class="cv-extras">${items}</ul>` : '';
  };

  // Country rules: what the work-rights line is called, and whether referees are listed in full,
  // replaced by "References available on request", or left out.
  const workRights = workRightsLabel(country);
  const referees = refereePlan(cv, country);
  const referencesLine = referees.referencesLine ? extras.references : '';

  // ---- Each section's body, built once and placed by the layout below ----
  const body: Record<SectionKey, string> = {
    profile: section('profile', has(p.summary) ? para(p.summary) : ''),

    // A job is shown once it has a title, an employer or at least one bullet.
    experience: section('experience', cv.experience.filter((e) => has(e.title) || has(e.employer) || e.bullets.some(has)).map((e) => {
      const bullets = e.bullets.filter(has);
      // The meta line: location, a note on what the employer is, and the official Korean job title if it differs.
      const meta = [e.location, e.employerNote, officialLine(e)].filter(has).map(esc).join(' · ');
      return `<div class="cv-entry">
        <div class="cv-entry-head"><span><span class="cv-role">${esc(e.title)}</span>${has(e.employer) ? `<span class="cv-sepc">, </span><span class="cv-org">${esc(e.employer)}</span>` : ''}</span><span class="cv-dates">${range(e.start, e.end)}</span></div>
        ${meta ? `<div class="cv-meta">${meta}</div>` : ''}
        ${has(e.scope) ? `<div class="cv-scope">${esc(e.scope)}</div>` : ''}
        ${bullets.length ? `<ul>${bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
      </div>`;
    }).join('')),

    education: section('education', cv.education.filter((e) => has(e.qualification) || has(e.institution)).map((e) => `<div class="cv-entry">
        <div class="cv-entry-head"><span><span class="cv-role">${esc(e.qualification)}</span>${has(e.institution) ? `<span class="cv-sepc">, </span><span class="cv-org">${esc(e.institution)}</span>` : ''}</span><span class="cv-dates">${range(e.start, e.end)}</span></div>
        ${has(e.location) ? `<div class="cv-meta">${esc(e.location)}</div>` : ''}
        ${has(e.details) ? `<div class="cv-details">${para(e.details)}</div>` : ''}
      </div>`).join('')),

    // Templates with a skills band show skills at the top instead, so the section is left empty here.
    skills: features.skillsBand ? '' : section('skills', skills.length ? `<p>${skills.map(esc).join(' · ')}</p>` : ''),

    // In the sidebar layout, languages and certifications move to the sidebar, so extras keeps the rest.
    extras: section('extras', features.sidebar
      ? extrasList([[workRights, p.rightToWork], ['Interests', extras.interests], ['References', referencesLine]])
      : extrasList([[workRights, p.rightToWork], ['Languages', extras.languages], ['Certifications', extras.certifications], ['Interests', extras.interests], ['References', referencesLine]])),
  };

  // Referees in full: shown by default in Australia and New Zealand, and in the UK and Canada when
  // the person switches them on (refereePlan in core/cvContext.ts decides).
  const refereeSection = referees.list.length ? `<section class="cv-sec cv-referees"><h2>Referees</h2><div class="cv-ref-grid">${referees.list.map((r) => `<div class="cv-entry">
      <div class="cv-role">${esc(r.name)}</div>
      <div>${[r.title, r.organisation].filter(has).map(esc).join(', ')}</div>
      ${has(r.relationship) ? `<div class="cv-meta">${esc(r.relationship)}</div>` : ''}
      <div class="cv-meta">${[r.email, r.phone].filter(has).map(esc).join(' · ')}</div></div>`).join('')}</div></section>` : '';

  // ---- Optional template features ----
  // The profile always comes first, straight after the header, so it is not part of `order`.
  const order = (tpl.sectionOrderOverride ?? role.sectionOrder).filter((k) => k !== 'profile');
  const skillsBand = features.skillsBand && skills.length
    ? `<section class="cv-band"><h2>${headings.skills}</h2><p>${skills.map(esc).join(' · ')}</p></section>` : '';
  const wins = features.impactBox ? impactBullets(cv) : [];
  const impactBox = wins.length
    ? `<section class="cv-impact"><h2>Selected impact</h2><ul>${wins.map((w) => `<li>${esc(w)}</li>`).join('')}</ul></section>` : '';

  // ---- Layout: two columns with a sidebar, or one column ----
  let main: string;
  if (features.sidebar) {
    const side = [
      skills.length ? `<section class="cv-sec cv-skills"><h2>${headings.skills}</h2><ul class="cv-skill-groups">${skills.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></section>` : '',
      has(extras.languages) ? `<section class="cv-sec"><h2>Languages</h2>${para(extras.languages)}</section>` : '',
      has(extras.certifications) ? `<section class="cv-sec"><h2>Certifications</h2>${para(extras.certifications)}</section>` : '',
    ].join('');
    const mainColumn = [body.profile, ...order.filter((k) => k !== 'skills').map((k) => body[k])].join('');
    // Main column first in the markup so a PDF (and any ATS reading it) gets name, profile and experience before the sidebar.
    main = `<div class="cv-cols"><div class="cv-main">${mainColumn}${refereeSection}</div><aside class="cv-side">${side}</aside></div>`;
  } else {
    main = skillsBand + body.profile + impactBox + order.map((k) => body[k]).join('') + refereeSection;
  }
  return `<article class="cv tpl-${tpl.id} dens-${tpl.density}" style="${esc(style)}">${head}${main}</article>`;
}

/**
 * Render a cover letter in the same style as the CV: the CV's header (name and contact line),
 * then the date, address, greeting, the three parts the person wrote, and the sign-off.
 * Greeting and sign-off follow the target country's conventions (core/coverLetter.ts).
 */
export function renderCover(cv: CVContent, cover: CoverLetter, role: RoleProfile, tpl: TemplateDef, layout: LayoutChoice, country: CountryProfile): string {
  // Reuse the CV renderer for the header only, by giving it a CV with every section emptied.
  const headerOnly = renderCV({ ...cv, experience: [], education: [], skills: [], referees: undefined,
    profile: { ...cv.profile, summary: '' }, extras: { languages: '', certifications: '', interests: '', references: '' } }, role, { ...tpl, features: {} }, layout, country);
  const lines = coverLines(cover, country);
  const blocks = (s: string): string => s.trim() ? s.trim().split(/\n{2,}/).map((p) => `<p class="cl-block">${esc(p).replace(/\n/g, '<br>')}</p>`).join('') : '';
  // Dates are written the local way: "11 December 2026" in the UK, "December 11, 2026" in the US.
  const date = new Date().toLocaleDateString(country.spelling, { day: 'numeric', month: 'long', year: 'numeric' });
  const letter = `<div class="cl">
    <p class="cl-block cl-date">${esc(date)}</p>
    ${lines.recipient.length ? `<p class="cl-block">${lines.recipient.map(esc).join('<br>')}</p>` : ''}
    ${has(cover.jobTitle) ? `<p class="cl-block"><strong>Re: ${esc(cover.jobTitle)}</strong></p>` : ''}
    <p class="cl-block">${esc(lines.greeting)}</p>
    ${blocks(cover.opening)}${blocks(cover.body)}${blocks(cover.closing)}
    <p class="cl-block cl-sign">${esc(lines.signOff)}<br><strong>${esc(cv.profile.fullName || PLACEHOLDER_NAME)}</strong></p></div>`;
  return headerOnly.replace(/<\/article>$/, `${letter}</article>`);
}
