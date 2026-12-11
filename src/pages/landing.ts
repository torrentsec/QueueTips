import { LANDING } from '../content/landing';
import { UI } from '../content/ui';
import { esc } from '../ui/html';
import { t } from '../services/i18n';
import * as store from '../services/store';
import { setBuilderStep } from '../services/builderNav';
import { firstSection } from '../core/cvContext';
import { countryGrid, roleGrid } from '../ui/pickers';
import { renderFor } from '../ui/cvPreview';

export function renderLanding(el: HTMLElement): void {
  const rows = LANDING.diffs.map((d) =>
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
        <p class="small"><a href="#/examples">${t(UI.ex.link)} →</a></p>
      </div>
      <div class="hero-art" aria-hidden="true"><div class="sheet">${renderFor(store.getActive(), { sampleIfSparse: true })}</div></div>
    </section>
    <section class="pick"><h2><span class="num">1</span>${t(UI.pickCountry).replace(/^\d+\.\s*/, '')}</h2><p class="muted small">${t(UI.countryIntro)}</p>${countryGrid(store.getActive().countryId)}</section>
    <section class="pick"><h2><span class="num">2</span>${t(UI.pickRole).replace(/^\d+\.\s*/, '')}</h2><p class="muted small">${t(UI.roleIntro)}</p>${roleGrid(store.getActive().roleId)}
      ${store.getActive().roleId ? `<div class="actions"><a class="btn btn-primary btn-lg" href="#/builder" id="go">${t(UI.ux.continueRole)} →</a></div>` : ''}</section>
    <table class="diff">
      <thead><tr><th>${t(UI.diffKorean)}</th><th>${t(UI.diffUk)}</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p class="muted small">${t(UI.privacy)}</p>`;
  el.querySelectorAll<HTMLElement>('[data-country]').forEach((b) => b.addEventListener('click', () => {
    const cv = store.getActive();
    cv.countryId = b.dataset.country as typeof cv.countryId;
    store.save(cv, true);
    renderLanding(el);
    el.querySelector<HTMLElement>(`[data-country="${cv.countryId}"]`)?.focus({ preventScroll: true });
  }));
  el.querySelectorAll<HTMLElement>('[data-role]').forEach((b) => b.addEventListener('click', () => {
    const cv = store.getActive();
    cv.roleId = b.dataset.role;
    store.save(cv, true);
    setBuilderStep(firstSection(cv));
    renderLanding(el);
    el.querySelector<HTMLElement>('#go')?.focus({ preventScroll: true });
  }));
  el.querySelector('#go')?.addEventListener('click', () => setBuilderStep(firstSection(store.getActive())));
}
