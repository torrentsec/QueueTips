/** Make → Examples: every role's exemplar CV at four levels, from graduate to senior, shown for the active CV's country. */
import { EXEMPLARS } from '../content/exemplars';
import { ROLES, getRole } from '../content/roles';
import { UI } from '../content/ui';
import { esc } from '../ui/html';
import { t } from '../services/i18n';
import { countryOf } from '../core/cvContext';
import { localiseSample } from '../core/sample';
import { DEFAULT_LAYOUT } from '../core/model';
import { getTemplate } from '../templates';
import { isBlank } from '../core/cvContext';
import { renderCV } from '../templates/render';
import { setBuilderStep } from '../services/builderNav';
import { firstSection } from '../core/cvContext';
import * as store from '../services/store';
import { EXEMPLAR_LEVELS, type ExemplarLevel as Level } from '../types';

let roleId = '';
let level: Level = 'mid';

export function renderExamples(el: HTMLElement): void {
  const cv = store.getActive();
  if (!roleId) roleId = cv.roleId && EXEMPLARS[cv.roleId] ? cv.roleId : 'data';
  const ex = EXEMPLARS[roleId];
  const levels = EXEMPLAR_LEVELS.filter((l) => ex[l]);
  if (!ex[level]) level = 'mid';
  const role = getRole(roleId), country = countryOf(cv);
  const content = localiseSample(ex[level]!, country);
  const tpl = getTemplate(level === 'graduate' ? 'graduate' : role.recommendedTemplates[0]);
  const count = Object.values(EXEMPLARS).reduce((n, e) => n + EXEMPLAR_LEVELS.filter((l) => e[l]).length, 0);
  const E = UI.ex;

  el.innerHTML = `<h1>${t(E.title)}</h1>
    <p class="muted">${t(E.intro).replace('{n}', String(count))}</p>
    <div class="grid2">
      <label class="field"><span>${t(E.role)}</span><select id="ex-role">${ROLES.filter((r) => EXEMPLARS[r.id]).map((r) =>
        `<option value="${r.id}"${r.id === roleId ? ' selected' : ''}>${esc(t(r.label))}</option>`).join('')}</select></label>
      <fieldset class="seg"><legend>${t(E.level)}</legend>${levels.map((l) =>
        `<label><input type="radio" name="lvl" value="${l}"${l === level ? ' checked' : ''}><span>${t(E.levels[l])}</span></label>`).join('')}</fieldset>
    </div>
    <div class="ex-card">
      <p class="ex-who"><strong>${esc(content.profile.fullName)}</strong> · ${esc(content.profile.headline)}</p>
      <details class="help"><summary>${t(E.notice)}</summary><ul class="small">${E.points.map((p) => `<li>${t(p)}</li>`).join('')}</ul></details>
      <p class="small muted">${t(E.honest)} · ${t(E.country).replace('{c}', esc(t(country.name)))}</p>
      <div class="actions"><button type="button" class="btn btn-primary" id="ex-start">${t(E.start).replace('{role}', esc(t(role.label)))}</button>
        <a class="btn" href="#/phrases">${t(E.phrases)}</a></div>
    </div>
    <div class="preview-wrap"><div class="sheet" role="document" aria-label="${esc(content.profile.fullName)}">${renderCV(content, role, tpl, { ...DEFAULT_LAYOUT, templateId: tpl.id }, country)}</div></div>`;

  el.querySelector<HTMLSelectElement>('#ex-role')!.addEventListener('change', (ev) => {
    roleId = (ev.target as HTMLSelectElement).value; renderExamples(el); el.querySelector<HTMLElement>('#ex-role')?.focus();
  });
  el.querySelectorAll<HTMLInputElement>('input[name="lvl"]').forEach((r) => r.addEventListener('change', () => {
    level = r.value as Level; renderExamples(el); el.querySelector<HTMLElement>(`input[name="lvl"][value="${level}"]`)?.focus();
  }));
  el.querySelector('#ex-start')!.addEventListener('click', () => {
    const cur = store.getActive();
    const target = isBlank(cur) ? cur : store.create(`${t(role.label)} CV`, { countryId: cur.countryId });
    target.roleId = roleId;
    if (level === 'graduate') target.layout = { ...DEFAULT_LAYOUT, ...target.layout, templateId: 'graduate' };
    store.save(target, true);
    setBuilderStep(firstSection(target));
    location.hash = '#/builder';
  });
}
