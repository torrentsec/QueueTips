/**
 * About (#/about and #/about/<section>)
 * =====================================
 *
 * Who the app is for, why it is free, what happens to people's data, where every rule comes
 * from, and what the app cannot do. It also has the "delete everything" button.
 *
 * This page uses tr() rather than t(): it talks about all five countries at once, so the
 * per-country wording swap (CV → résumé, British → American spelling) must not apply.
 *
 * A section id in the URL (#/about/privacy, #/about/sources) scrolls to and focuses that heading.
 */

import { UI } from '../content/ui';
import { COUNTRIES } from '../content/countries';
import { STANDARDS } from '../content/standards';
import { esc } from '../core/html';
import { tr as t } from '../services/i18n';
import * as store from '../services/store';
import { countrySources } from '../core/sources';

/** How long the "deleted" message stays before the app reloads, so people can read it. */
const RELOAD_AFTER_WIPE_MS = 2500;

/** One collapsible list of sources per country, links opening in a new tab. */
function sourcesByCountry(): string {
  return COUNTRIES.map((country) => {
    const links = countrySources(country, STANDARDS[country.id], t);
    return `<details class="help"><summary>${esc(t(country.name))} · ${links.length}</summary><ul class="small src-list">
      ${links.map((l) => `<li><a href="${esc(l.url)}" rel="noopener noreferrer" target="_blank">${esc(l.label)}</a></li>`).join('')}</ul></details>`;
  }).join('');
}

/**
 * Draw the About page.
 * @param section  optional heading id to jump to ("privacy" or "sources")
 */
export function renderAbout(el: HTMLElement, section?: string): void {
  const A = UI.info;
  const cvCount = store.list().length;
  el.innerHTML = `<h1>${t(A.title)}</h1>
    <p class="lead">${t(A.lead)}</p>
    <section class="about-grid">
      ${A.facts.map((f) => `<div class="about-fact"><h2>${t(f.h)}</h2><p>${t(f.p)}</p></div>`).join('')}
    </section>
    <h2 id="privacy">${t(A.privacyH)}</h2>
    <ul class="about-list">${A.privacy.map((x) => `<li>${t(x)}</li>`).join('')}</ul>
    <div class="danger-zone">
      <p><strong>${t(A.wipeH)}</strong> ${t(A.wipeP).replace('{n}', String(cvCount))}</p>
      <p class="small muted">${t(A.wipeBackup)} <a href="#/builder">${t(UI.nav.builder)}</a></p>
      <button type="button" class="btn btn-danger" id="wipe">${t(A.wipeBtn)}</button>
      <p id="wipe-status" role="status" class="small"></p>
    </div>
    <h2 id="sources">${t(A.sourcesH)}</h2>
    <p>${t(A.sourcesP)}</p>${sourcesByCountry()}
    <h2>${t(A.limitsH)}</h2>
    <ul class="about-list">${A.limits.map((x) => `<li>${t(x)}</li>`).join('')}</ul>`;

  // Deep link to a section: focus the heading (tabIndex -1 makes it focusable) after layout settles.
  const heading = section && el.querySelector<HTMLElement>(`#${CSS.escape(section)}`);
  if (heading) requestAnimationFrame(() => { heading.tabIndex = -1; heading.focus({ preventScroll: true }); heading.scrollIntoView({ block: 'start' }); });

  // Delete everything: confirm with the number of CVs, wipe, say so, then reload on the home page.
  // The store also tells other open tabs to reload, so none of them saves the data back.
  el.querySelector('#wipe')!.addEventListener('click', () => {
    if (!confirm(t(A.wipeConfirm).replace('{n}', String(cvCount)))) return;
    store.wipeAll();
    el.querySelector('#wipe-status')!.textContent = t(A.wiped);
    setTimeout(() => { location.hash = '#/'; location.reload(); }, RELOAD_AFTER_WIPE_MS);
  });
}
