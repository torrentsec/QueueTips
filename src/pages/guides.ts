import { GUIDES } from '../content/guides';
import { UI } from '../content/ui';
import { esc } from '../ui/html';
import { t } from '../services/i18n';
import { countryOf, roleOf } from '../core/cvContext';
import { getActive } from '../services/store';

/** Role-specific UK hiring tips, shown on every guide screen. */
function roleNotes(): string {
  const role = roleOf(getActive());
  const c = countryOf(getActive());
  const country = `<aside class="tip"><h3>${esc(t(c.name))}</h3><ul>${c.guideNotes.map((n) => `<li>${esc(t(n))}</li>`).join('')}</ul>
    <p class="small"><strong>${t(UI.sponsorshipH)}</strong> ${esc(t(c.sponsorship))}</p>
    <p class="small"><a href="#/builder">${t(UI.pickCountry)}</a> · <a href="#/phone">${t(UI.nav2.phone)}</a></p></aside>`;
  return country + `<aside class="tip"><h3>${t(UI.roleTips)}: ${esc(t(role.label))}</h3><ul>${role.guideNotes.map((n) => `<li>${esc(t(n))}</li>`).join('')}</ul>
    <p class="small"><a href="#/builder">${t(UI.pickRole)}</a></p></aside>`;
}

/** Paragraphs split by blank lines; lines starting "- " become bullet lists. */
function body(text: string): string {
  return text.split(/\n{2,}/).map((block) => {
    const lines = block.split('\n');
    let html = '', items: string[] = [], para: string[] = [];
    const flush = (): void => {
      if (para.length) html += `<p>${para.map(esc).join('<br>')}</p>`;
      if (items.length) html += `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
      para = []; items = [];
    };
    for (const l of lines) {
      if (l.startsWith('- ')) { if (para.length) flush(); items.push(l.slice(2)); }
      else { if (items.length) flush(); para.push(l); }
    }
    flush();
    return html;
  }).join('');
}

export function renderGuides(el: HTMLElement, id?: string): void {
  const g = id ? GUIDES.find((x) => x.id === id) : undefined;
  if (!g) {
    el.innerHTML = `<h1>${t(UI.guidesTitle)}</h1>${roleNotes()}<div class="cards">${GUIDES.map((x) =>
      `<a class="card card-link" href="#/guides/${encodeURIComponent(x.id)}">
        <h2>${esc(t(x.title))}</h2><p>${esc(t(x.summary))}</p></a>`).join('')}</div>`;
    return;
  }
  el.innerHTML = `<p><a href="#/guides">${t(UI.back)}</a></p>
    <article class="guide"><h1>${esc(t(g.title))}</h1><p class="lead">${esc(t(g.summary))}</p>
    ${g.sections.map((s) => `<section><h2>${esc(t(s.heading))}</h2>${body(t(s.body))}</section>`).join('')}
    ${roleNotes()}</article>`;
}
