import type { CV } from '../types';
import { esc } from '../lib/i18n';

const range = (a: string, b: string): string => esc([a, b].filter(Boolean).join(' – '));
const section = (title: string, body: string): string =>
  body.trim() ? `<section class="cv-sec"><h2>${title}</h2>${body}</section>` : '';
const para = (s: string): string =>
  s.trim() ? s.trim().split(/\n{2,}/).map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('') : '';

/** English-only CV HTML for live preview and print. All user text is escaped. */
export function renderCV(cv: CV): string {
  const p = cv.profile;
  const contact = [p.location, p.phone, p.email, p.linkedin].filter((x) => x.trim()).map(esc).join(' &nbsp;|&nbsp; ');
  const head = `<header class="cv-head">
    <h1>${esc(p.fullName) || '<span class="cv-ph">Your Name</span>'}</h1>
    ${p.headline.trim() ? `<div class="cv-headline">${esc(p.headline)}</div>` : ''}
    ${contact ? `<div class="cv-contact">${contact}</div>` : ''}
  </header>`;

  const exp = cv.experience.filter((e) => e.title || e.employer || e.bullets.some(Boolean)).map((e) => {
    const bullets = e.bullets.map((b) => b.trim()).filter(Boolean);
    return `<div class="cv-item">
      <div class="cv-row"><strong>${esc(e.title)}</strong><span>${range(e.start, e.end)}</span></div>
      <div class="cv-row cv-sub"><span>${esc(e.employer)}${e.location ? `, ${esc(e.location)}` : ''}</span></div>
      ${e.employerNote.trim() ? `<div class="cv-note">${esc(e.employerNote)}</div>` : ''}
      ${bullets.length ? `<ul>${bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
    </div>`;
  }).join('');

  const edu = cv.education.filter((e) => e.qualification || e.institution).map((e) => `<div class="cv-item">
      <div class="cv-row"><strong>${esc(e.qualification)}</strong><span>${range(e.start, e.end)}</span></div>
      <div class="cv-row cv-sub"><span>${esc(e.institution)}${e.location ? `, ${esc(e.location)}` : ''}</span></div>
      ${e.details.trim() ? `<div class="cv-details">${esc(e.details)}</div>` : ''}
    </div>`).join('');

  const skills = cv.skills.map((s) => s.trim()).filter(Boolean);
  const x = cv.extras;
  const extras = ([
    ['Right to work', p.rightToWork], ['Languages', x.languages], ['Certifications', x.certifications],
    ['Interests', x.interests], ['References', x.references],
  ] as const).filter(([, v]) => v.trim()).map(([k, v]) => `<li><strong>${k}:</strong> ${esc(v)}</li>`).join('');

  return `<article class="cv">${head}
    ${section('Profile', para(p.summary))}
    ${section('Experience', exp)}
    ${section('Education', edu)}
    ${section('Skills', skills.length ? `<p>${skills.map(esc).join(' · ')}</p>` : '')}
    ${section('Additional information', extras ? `<ul class="cv-extras">${extras}</ul>` : '')}
  </article>`;
}
