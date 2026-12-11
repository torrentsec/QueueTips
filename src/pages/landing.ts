import { LANDING } from '../content/landing';
import { UI } from '../content/ui';
import { esc, t } from '../lib/i18n';
import * as store from '../lib/store';
import { countryGrid, roleGrid, setStep } from './builder';

export function renderLanding(el: HTMLElement): void {
  const rows = LANDING.diffs.map((d) =>
    `<tr><td>${esc(t(d.korean))}</td><td>${esc(t(d.uk))}</td></tr>`).join('');
  el.innerHTML = `<section class="hero">
      <h1>${esc(t(LANDING.title))}</h1>
      ${t(LANDING.intro).split(/\n{2,}/).map((p) => `<p class="lead">${esc(p)}</p>`).join('')}
      <div class="actions">
        <a class="btn btn-primary" href="#/builder">${t(UI.start)}</a>
        <a class="btn" href="#/import">${t(UI.importLink)}</a>
      </div>
    </section>
    <section><h2>${t(UI.pickCountry)}</h2><p class="muted small">${t(UI.countryIntro)}</p>${countryGrid(store.getActive().countryId)}</section>
    <section><h2>2. ${t(UI.pickRole)}</h2><p class="muted small">${t(UI.roleIntro)}</p>${roleGrid(store.getActive().roleId)}</section>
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
  }));
  el.querySelectorAll<HTMLElement>('[data-role]').forEach((b) => b.addEventListener('click', () => {
    const cv = store.getActive();
    cv.roleId = b.dataset.role;
    store.save(cv, true);
    setStep('layout');
    location.hash = '#/builder';
  }));
}
