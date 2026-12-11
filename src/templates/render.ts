import { officialLine } from '../content/native';
import type { CVContent, CountryProfile, LayoutChoice, Referee, RoleProfile, SectionKey, TemplateDef } from '../types';
import { ACCENTS } from './accents';

const esc = (s: string): string =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const has = (s: string | undefined): s is string => !!s && !!s.trim();
const range = (a: string, b: string): string => esc([a, b].filter(has).join(' – '));
const para = (s: string): string =>
  s.trim().split(/\n{2,}/).map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');

const DEFAULT_HEADINGS: Record<SectionKey, string> = {
  profile: 'Profile', experience: 'Experience', education: 'Education', skills: 'Skills', extras: 'Additional information',
};

/** Label for the work-rights line, by country. */
export const workRightsLabel = (c: CountryProfile): string =>
  c.id === 'us' ? 'Work authorization' : c.id === 'uk' ? 'Right to work' : 'Work rights';

/** Referees shown as a section (AU/NZ style) or not; and whether a "references" line is allowed at all. */
export function refereePlan(cv: CVContent, c: CountryProfile): { list: Referee[]; referencesLine: boolean } {
  if (c.referees === 'omit') return { list: [], referencesLine: false };
  const on = cv.referees?.enabled ?? c.referees === 'with-contacts';
  const list = on ? (cv.referees?.list ?? []).filter((r) => r.name.trim()) : [];
  return { list, referencesLine: !list.length };
}

/** True when the CV has no meaningful user content yet (gallery then shows the role sample). */
export function isBlank(cv: CVContent): boolean {
  const p = cv.profile;
  return !has(p.fullName) && !has(p.summary) && !cv.experience.length && !cv.education.length && !cv.skills.length;
}

/** Bullets with a number in them, used by templates with an impact box. */
function impactBullets(cv: CVContent): string[] {
  return cv.experience.flatMap((e) => e.bullets).map((b) => b.trim()).filter((b) => /\d/.test(b)).slice(0, 4);
}

/** Render a CV (always English) with a template. All user text is escaped. */
export function renderCV(cv: CVContent, role: RoleProfile, tpl: TemplateDef, layout: LayoutChoice, country: CountryProfile): string {
  const p = cv.profile;
  const f = tpl.features ?? {};
  const H = { ...DEFAULT_HEADINGS, ...tpl.headings };
  const fonts = tpl.fontPairs[layout.fontPair] ?? tpl.fontPairs[0];
  const accent = (ACCENTS.find((a) => a.id === layout.accent) ?? ACCENTS[0]).hex;
  const style = `--accent:${accent};--font-head:${fonts.heading};--font-body:${fonts.body}`;

  const links = [p.linkedin, p.github, p.portfolio].filter(has).map((l) => `<span class="cv-link">${esc(l)}</span>`);
  // Each item carries its own separator, so the line can wrap between items; a separator that would start a line is clipped (base.css).
  const contact = [p.location, p.phone, p.email].filter(has).map((x) => `<span>${esc(x)}</span>`).concat(links)
    .map((x, i) => `<span class="ci">${i ? '<span class="sep"> | </span>' : ''}${x}</span>`).join('');
  const head = `<header class="cv-head">
    <h1 class="cv-name">${has(p.fullName) ? esc(p.fullName) : '<span class="cv-ph">Your Name</span>'}</h1>
    ${has(p.headline) ? `<div class="cv-headline">${esc(p.headline)}</div>` : ''}
    ${contact ? `<div class="cv-contact">${contact}</div>` : ''}
  </header>`;

  const sec = (key: SectionKey, body: string): string =>
    body.trim() ? `<section class="cv-sec cv-${key}"><h2>${H[key]}</h2>${body}</section>` : '';

  const skills = cv.skills.map((s) => s.trim()).filter(Boolean);
  const x = cv.extras;
  const extrasList = (rows: [string, string | undefined][]): string => {
    const li = rows.filter(([, v]) => has(v)).map(([k, v]) => `<li><strong>${k}:</strong> ${esc(v!)}</li>`).join('');
    return li ? `<ul class="cv-extras">${li}</ul>` : '';
  };

  const WR = workRightsLabel(country);
  const refs = refereePlan(cv, country);
  const body: Record<SectionKey, string> = {
    profile: sec('profile', has(p.summary) ? para(p.summary) : ''),
    experience: sec('experience', cv.experience.filter((e) => has(e.title) || has(e.employer) || e.bullets.some(has)).map((e) => {
      const bullets = e.bullets.filter(has);
      const meta = [e.location, e.employerNote, officialLine(e)].filter(has).map(esc).join(' · ');
      return `<div class="cv-entry">
        <div class="cv-entry-head"><span><span class="cv-role">${esc(e.title)}</span>${has(e.employer) ? `<span class="cv-sepc">, </span><span class="cv-org">${esc(e.employer)}</span>` : ''}</span><span class="cv-dates">${range(e.start, e.end)}</span></div>
        ${meta ? `<div class="cv-meta">${meta}</div>` : ''}
        ${has(e.scope) ? `<div class="cv-scope">${esc(e.scope)}</div>` : ''}
        ${bullets.length ? `<ul>${bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
      </div>`;
    }).join('')),
    education: sec('education', cv.education.filter((e) => has(e.qualification) || has(e.institution)).map((e) => `<div class="cv-entry">
        <div class="cv-entry-head"><span><span class="cv-role">${esc(e.qualification)}</span>${has(e.institution) ? `<span class="cv-sepc">, </span><span class="cv-org">${esc(e.institution)}</span>` : ''}</span><span class="cv-dates">${range(e.start, e.end)}</span></div>
        ${has(e.location) ? `<div class="cv-meta">${esc(e.location)}</div>` : ''}
        ${has(e.details) ? `<div class="cv-details">${para(e.details)}</div>` : ''}
      </div>`).join('')),
    skills: f.skillsBand ? '' : sec('skills', skills.length ? `<p>${skills.map(esc).join(' · ')}</p>` : ''),
    extras: sec('extras', f.sidebar
      ? extrasList([[WR, p.rightToWork], ['Interests', x.interests], ['References', refs.referencesLine ? x.references : '']])
      : extrasList([[WR, p.rightToWork], ['Languages', x.languages], ['Certifications', x.certifications], ['Interests', x.interests], ['References', refs.referencesLine ? x.references : '']])),
  };
  const referees = refs.list.length ? `<section class="cv-sec cv-referees"><h2>Referees</h2><div class="cv-ref-grid">${refs.list.map((r) => `<div class="cv-entry">
      <div class="cv-role">${esc(r.name)}</div>
      <div>${[r.title, r.organisation].filter(has).map(esc).join(', ')}</div>
      ${has(r.relationship) ? `<div class="cv-meta">${esc(r.relationship)}</div>` : ''}
      <div class="cv-meta">${[r.email, r.phone].filter(has).map(esc).join(' · ')}</div></div>`).join('')}</div></section>` : '';

  const order = (tpl.sectionOrderOverride ?? role.sectionOrder).filter((k) => k !== 'profile');
  const band = f.skillsBand && skills.length
    ? `<section class="cv-band"><h2>${H.skills}</h2><p>${skills.map(esc).join(' · ')}</p></section>` : '';
  const wins = f.impactBox ? impactBullets(cv) : [];
  const impact = wins.length
    ? `<section class="cv-impact"><h2>Selected impact</h2><ul>${wins.map((w) => `<li>${esc(w)}</li>`).join('')}</ul></section>` : '';

  let main: string;
  if (f.sidebar) {
    const side = [
      skills.length ? `<section class="cv-sec cv-skills"><h2>${H.skills}</h2><ul class="cv-skill-groups">${skills.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></section>` : '',
      has(x.languages) ? `<section class="cv-sec"><h2>Languages</h2>${para(x.languages)}</section>` : '',
      has(x.certifications) ? `<section class="cv-sec"><h2>Certifications</h2>${para(x.certifications)}</section>` : '',
    ].join('');
    const mainCol = [body.profile, ...order.filter((k) => k !== 'skills').map((k) => body[k])].join('');
    // Main column first in the markup so a PDF (and any ATS reading it) gets name, profile and experience before the sidebar.
    main = `<div class="cv-cols"><div class="cv-main">${mainCol}${referees}</div><aside class="cv-side">${side}</aside></div>`;
  } else {
    main = band + body.profile + impact + order.map((k) => body[k]).join('') + referees;
  }
  return `<article class="cv tpl-${tpl.id} dens-${tpl.density}" style="${esc(style)}">${head}${main}</article>`;
}

/** Cover letter with the CV's template styling: same header, then the letter. */
export function renderCover(cv: CVContent, cover: import('../types').CoverLetter, role: RoleProfile, tpl: TemplateDef, layout: LayoutChoice, country: CountryProfile,
  lines: { greeting: string; signOff: string; recipient: string[] }): string {
  const sheet = renderCV({ ...cv, experience: [], education: [], skills: [], referees: undefined,
    profile: { ...cv.profile, summary: '' }, extras: { languages: '', certifications: '', interests: '', references: '' } }, role, { ...tpl, features: {} }, layout, country);
  const para = (s: string): string => s.trim() ? s.trim().split(/\n{2,}/).map((p) => `<p class="cl-block">${esc(p).replace(/\n/g, '<br>')}</p>`).join('') : '';
  const date = new Date().toLocaleDateString(country.spelling, { day: 'numeric', month: 'long', year: 'numeric' });
  const letter = `<div class="cl">
    <p class="cl-block cl-date">${esc(date)}</p>
    ${lines.recipient.length ? `<p class="cl-block">${lines.recipient.map(esc).join('<br>')}</p>` : ''}
    ${has(cover.jobTitle) ? `<p class="cl-block"><strong>Re: ${esc(cover.jobTitle)}</strong></p>` : ''}
    <p class="cl-block">${esc(lines.greeting)}</p>
    ${para(cover.opening)}${para(cover.body)}${para(cover.closing)}
    <p class="cl-block cl-sign">${esc(lines.signOff)}<br><strong>${esc(cv.profile.fullName || 'Your Name')}</strong></p></div>`;
  return sheet.replace(/<\/article>$/, `${letter}</article>`);
}
