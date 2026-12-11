/**
 * Home page (#/)
 * ==============
 *
 * The first screen people see. It has three jobs:
 *
 *   1. explain in one line what the app does, with a live preview of a CV on the right,
 *   2. let people pick a target country and a role (the two choices that shape everything else),
 *   3. show the main differences between a Korean 이력서 and an English-language CV.
 *
 * Picking a country or role saves it to the active CV straight away, so the builder opens with
 * those choices already made.
 */

import { LANDING } from '../content/landing';
import { EXAMPLE_COUNT, EXAMPLE_ROLE_COUNT } from '../content/exemplars';
import { UI } from '../content/ui';
import { esc } from '../core/html';
import { t } from '../services/i18n';
import * as store from '../services/store';
import { setBuilderStep } from '../services/builderNav';
import { firstSection } from '../core/cvContext';
import { countryGrid, roleGrid } from '../ui/pickers';
import { renderFor } from '../ui/cvPreview';

/** Section headings in the copy start with "1. ", but the page shows the number in a badge instead. */
const withoutNumber = (heading: string): string => heading.replace(/^\d+\.\s*/, '');

/** Draw the home page into `el` and wire up the country and role pickers. */
export function renderLanding(el: HTMLElement): void {
  const cv = store.getActive();
  // The hero picture is decorative (aria-hidden): the person's own CV, or a sample while theirs is still mostly empty.
  const diffRows = LANDING.diffs.map((d) =>
    `<tr><td>${esc(t(d.korean))}</td><td>${esc(t(d.uk))}</td></tr>`).join('');

  el.innerHTML = `<section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">CV · résumé · UK · US · CA · AU · NZ</p>
        <h1>${esc(t(LANDING.title))}</h1>
        ${t(LANDING.intro).split(/\n{2,}/).map((p) => `<p class="lead">${esc(p)}</p>`).join('')}
        <div class="actions">
          <a class="btn btn-primary btn-lg" href="#/builder">${t(UI.start)}</a>
          <a class="btn btn-lg" href="#/import">${t(UI.importLink)}</a>
        </div>
        <p class="small"><a href="#/examples">${t(UI.ex.link).replace('{n}', String(EXAMPLE_COUNT)).replace('{r}', String(EXAMPLE_ROLE_COUNT))} →</a></p>
      </div>
      <div class="hero-art" aria-hidden="true"><div class="sheet">${renderFor(cv, { sampleIfSparse: true })}</div></div>
    </section>
    <section class="pick"><h2><span class="num">1</span>${withoutNumber(t(UI.pickCountry))}</h2><p class="muted small">${t(UI.countryIntro)}</p>${countryGrid(cv.countryId)}</section>
    <section class="pick"><h2><span class="num">2</span>${withoutNumber(t(UI.pickRole))}</h2><p class="muted small">${t(UI.roleIntro)}</p>${roleGrid(cv.roleId)}
      ${cv.roleId ? `<div class="actions"><a class="btn btn-primary btn-lg" href="#/builder" id="go">${t(UI.ux.continueRole)} →</a></div>` : ''}</section>
    <table class="diff">
      <thead><tr><th>${t(UI.diffKorean)}</th><th>${t(UI.diffUk)}</th></tr></thead>
      <tbody>${diffRows}</tbody>
    </table>
    <p class="muted small">${t(UI.privacy)}</p>`;

  // Country picker: save, redraw (the preview and wording change), and keep focus on the chosen card.
  el.querySelectorAll<HTMLElement>('[data-country]').forEach((button) => button.addEventListener('click', () => {
    const active = store.getActive();
    active.countryId = button.dataset.country as typeof active.countryId;
    store.save(active, true);
    renderLanding(el);
    el.querySelector<HTMLElement>(`[data-country="${active.countryId}"]`)?.focus({ preventScroll: true });
  }));

  // Role picker: save, point the builder at the role's first section, redraw, and move focus to "Continue".
  el.querySelectorAll<HTMLElement>('[data-role]').forEach((button) => button.addEventListener('click', () => {
    const active = store.getActive();
    active.roleId = button.dataset.role;
    store.save(active, true);
    setBuilderStep(firstSection(active));
    renderLanding(el);
    el.querySelector<HTMLElement>('#go')?.focus({ preventScroll: true });
  }));

  el.querySelector('#go')?.addEventListener('click', () => setBuilderStep(firstSection(store.getActive())));
}
