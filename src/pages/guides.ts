/**
 * Guides (#/guides and #/guides/<id>)
 * ===================================
 *
 * Without an id: a list of guide articles, with tips for the CV's country and role at the top.
 * With an id: that article, followed by the same country and role tips.
 *
 * The articles are plain text in content/guides.ts; ui/richText.ts turns them into HTML.
 */

import { GUIDES } from '../content/guides';
import { UI } from '../content/ui';
import { esc } from '../core/html';
import { textToHtml } from '../ui/richText';
import { t } from '../services/i18n';
import { countryOf, roleOf } from '../core/cvContext';
import { getActive } from '../services/store';

/** Two tip boxes: hiring notes for the CV's target country (with visa sponsorship), then for its role. */
function countryAndRoleTips(): string {
  const cv = getActive();
  const role = roleOf(cv);
  const country = countryOf(cv);
  const countryBox = `<aside class="tip"><h3>${esc(t(country.name))}</h3><ul>${country.guideNotes.map((n) => `<li>${esc(t(n))}</li>`).join('')}</ul>
    <p class="small"><strong>${t(UI.sponsorshipH)}</strong> ${esc(t(country.sponsorship))}</p>
    <p class="small"><a href="#/builder">${t(UI.pickCountry)}</a> · <a href="#/phone">${t(UI.nav2.phone)}</a></p></aside>`;
  const roleBox = `<aside class="tip"><h3>${t(UI.roleTips)}: ${esc(t(role.label))}</h3><ul>${role.guideNotes.map((n) => `<li>${esc(t(n))}</li>`).join('')}</ul>
    <p class="small"><a href="#/builder">${t(UI.pickRole)}</a></p></aside>`;
  return countryBox + roleBox;
}

/**
 * Draw the guide list, or one guide.
 * @param id  the guide's id from the URL; unknown ids show the list rather than an error
 */
export function renderGuides(el: HTMLElement, id?: string): void {
  const guide = id ? GUIDES.find((g) => g.id === id) : undefined;
  if (!guide) {
    el.innerHTML = `<h1>${t(UI.guidesTitle)}</h1>${countryAndRoleTips()}<div class="cards">${GUIDES.map((g) =>
      `<a class="card card-link" href="#/guides/${encodeURIComponent(g.id)}">
        <h2>${esc(t(g.title))}</h2><p>${esc(t(g.summary))}</p></a>`).join('')}</div>`;
    return;
  }
  el.innerHTML = `<p><a href="#/guides">${t(UI.back)}</a></p>
    <article class="guide"><h1>${esc(t(guide.title))}</h1><p class="lead">${esc(t(guide.summary))}</p>
    ${guide.sections.map((s) => `<section><h2>${esc(t(s.heading))}</h2>${textToHtml(t(s.body))}</section>`).join('')}
    ${countryAndRoleTips()}</article>`;
}
