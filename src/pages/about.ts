/** Home → About: who it is for, why it is free, what happens to your data, where the rules come from. */
import { UI } from '../content/ui';
import { COUNTRIES } from '../content/countries';
import { STANDARDS } from '../content/standards';
import { esc } from '../ui/html';
import { tr as t } from '../services/i18n'; // About describes the product and all five countries: no per-country wording swap
import * as store from '../services/store';

export function renderAbout(el: HTMLElement, section?: string): void {
  const A = UI.info;
  const sources = COUNTRIES.map((c) => {
    const seen = new Map<string, { publisher: string; title: string; url: string }>();
    for (const r of STANDARDS[c.id].rules) if (!seen.has(r.source.url)) seen.set(r.source.url, r.source);
    const visas = c.workRights.map((w) => w.link).filter((l): l is NonNullable<typeof l> => !!l);
    return `<details class="help"><summary>${esc(t(c.name))} · ${seen.size + visas.length}</summary><ul class="small src-list">
      ${[...seen.values()].map((s) => `<li><a href="${esc(s.url)}" rel="noopener noreferrer" target="_blank">${esc(s.publisher)}: ${esc(s.title)}</a></li>`).join('')}
      ${visas.map((l) => `<li><a href="${esc(l.url)}" rel="noopener noreferrer" target="_blank">${esc(t(l.label))}</a></li>`).join('')}</ul></details>`;
  }).join('');
  const count = store.list().length;
  el.innerHTML = `<h1>${t(A.title)}</h1>
    <p class="lead">${t(A.lead)}</p>
    <section class="about-grid">
      ${A.facts.map((f) => `<div class="about-fact"><h2>${t(f.h)}</h2><p>${t(f.p)}</p></div>`).join('')}
    </section>
    <h2 id="privacy">${t(A.privacyH)}</h2>
    <ul class="about-list">${A.privacy.map((x) => `<li>${t(x)}</li>`).join('')}</ul>
    <div class="danger-zone">
      <p><strong>${t(A.wipeH)}</strong> ${t(A.wipeP).replace('{n}', String(count))}</p>
      <p class="small muted">${t(A.wipeBackup)} <a href="#/builder">${t(UI.nav.builder)}</a></p>
      <button type="button" class="btn btn-danger" id="wipe">${t(A.wipeBtn)}</button>
      <p id="wipe-status" role="status" class="small"></p>
    </div>
    <h2 id="sources">${t(A.sourcesH)}</h2>
    <p>${t(A.sourcesP)}</p>${sources}
    <h2>${t(A.limitsH)}</h2>
    <ul class="about-list">${A.limits.map((x) => `<li>${t(x)}</li>`).join('')}</ul>`;
  const jump = section && el.querySelector<HTMLElement>(`#${CSS.escape(section)}`);
  if (jump) requestAnimationFrame(() => { jump.tabIndex = -1; jump.focus({ preventScroll: true }); jump.scrollIntoView({ block: 'start' }); });
  el.querySelector('#wipe')!.addEventListener('click', () => {
    if (!confirm(t(A.wipeConfirm).replace('{n}', String(count)))) return;
    store.wipeAll();
    el.querySelector('#wipe-status')!.textContent = t(A.wiped);
    setTimeout(() => { location.hash = '#/'; location.reload(); }, 2500);
  });
}
