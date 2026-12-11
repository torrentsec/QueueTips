/**
 * Example CVs (#/examples)
 * ========================
 *
 * A full example CV for every role at four levels (graduate, junior, mid-level, senior), shown
 * in the target country's spelling and currency. People pick a role and a level, read the CV
 * and the notes on what makes it work, and can start their own CV from that role.
 *
 * The CVs are in content/exemplars; they are fictional and lint-clean.
 */

import { EXAMPLE_COUNT, EXEMPLARS, levelsFor } from '../content/exemplars';
import { ROLES, getRole } from '../content/roles';
import { UI } from '../content/ui';
import { esc } from '../core/html';
import { t } from '../services/i18n';
import * as store from '../services/store';
import { setBuilderStep } from '../services/builderNav';
import { countryOf, firstSection, isBlank } from '../core/cvContext';
import { localiseSample } from '../core/sample';
import { DEFAULT_LAYOUT } from '../core/model';
import { getTemplate } from '../templates';
import { renderCV } from '../templates/render';
import type { ExemplarLevel } from '../types';

/** The role and level being shown. Module-level so they survive a redraw and a language change. */
let roleId = '';
let level: ExemplarLevel = 'mid';

/** The role to show first: the CV's own role if it has examples, otherwise data analyst. */
const FALLBACK_ROLE = 'data';

/** Draw the example picker and the chosen example CV. */
export function renderExamples(el: HTMLElement): void {
  const cv = store.getActive();
  if (!roleId) roleId = cv.roleId && EXEMPLARS[cv.roleId] ? cv.roleId : FALLBACK_ROLE;
  const examples = EXEMPLARS[roleId];
  if (!examples[level]) level = 'mid'; // every role has a mid-level CV
  const role = getRole(roleId);
  const country = countryOf(cv);
  const content = localiseSample(examples[level]!, country);
  // Graduate CVs use the graduate template (education first); others use the role's recommended one.
  const template = getTemplate(level === 'graduate' ? 'graduate' : role.recommendedTemplates[0]);
  const E = UI.ex;

  el.innerHTML = `<h1>${t(E.title)}</h1>
    <p class="muted">${t(E.intro).replace('{n}', String(EXAMPLE_COUNT))}</p>
    <div class="grid2">
      <label class="field"><span>${t(E.role)}</span><select id="ex-role">${ROLES.filter((r) => EXEMPLARS[r.id]).map((r) =>
        `<option value="${r.id}"${r.id === roleId ? ' selected' : ''}>${esc(t(r.label))}</option>`).join('')}</select></label>
      <fieldset class="seg"><legend>${t(E.level)}</legend>${levelsFor(examples).map((l) =>
        `<label><input type="radio" name="lvl" value="${l}"${l === level ? ' checked' : ''}><span>${t(E.levels[l])}</span></label>`).join('')}</fieldset>
    </div>
    <div class="ex-card">
      <p class="ex-who"><strong>${esc(content.profile.fullName)}</strong> · ${esc(content.profile.headline)}</p>
      <details class="help"><summary>${t(E.notice)}</summary><ul class="small">${E.points.map((p) => `<li>${t(p)}</li>`).join('')}</ul></details>
      <p class="small muted">${t(E.honest)} · ${t(E.country).replace('{c}', esc(t(country.name)))}</p>
      <div class="actions"><button type="button" class="btn btn-primary" id="ex-start">${t(E.start).replace('{role}', esc(t(role.label)))}</button>
        <a class="btn" href="#/phrases">${t(E.phrases)}</a></div>
    </div>
    <div class="preview-wrap"><div class="sheet" role="document" aria-label="${esc(content.profile.fullName)}">${renderCV(content, role, template, { ...DEFAULT_LAYOUT, templateId: template.id }, country)}</div></div>`;

  // Changing role or level redraws the page, so focus is put back on the control that changed.
  el.querySelector<HTMLSelectElement>('#ex-role')!.addEventListener('change', (ev) => {
    roleId = (ev.target as HTMLSelectElement).value;
    renderExamples(el);
    el.querySelector<HTMLElement>('#ex-role')?.focus();
  });
  el.querySelectorAll<HTMLInputElement>('input[name="lvl"]').forEach((radio) => radio.addEventListener('change', () => {
    level = radio.value as ExemplarLevel;
    renderExamples(el);
    el.querySelector<HTMLElement>(`input[name="lvl"][value="${level}"]`)?.focus();
  }));

  // "Start my CV": never copies the example's text. It sets the role (and the graduate template
  // for graduates) on the current CV if it is still blank, or on a new CV so nothing is overwritten.
  el.querySelector('#ex-start')!.addEventListener('click', () => {
    const current = store.getActive();
    const target = isBlank(current) ? current : store.create(`${t(role.label)} CV`, { countryId: current.countryId });
    target.roleId = roleId;
    if (level === 'graduate') target.layout = { ...DEFAULT_LAYOUT, ...target.layout, templateId: 'graduate' };
    store.save(target, true);
    setBuilderStep(firstSection(target));
    location.hash = '#/builder';
  });
}
