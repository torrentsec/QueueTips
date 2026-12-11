import { UI } from '../content/ui';
import { ROLES } from '../content/roles';
import { esc, t } from '../lib/i18n';
import { roleOf } from '../lib/active';
import { matchKeywords, type Keyword } from '../lib/keywords';
import * as store from '../lib/store';

const chip = (k: Keyword): string => `<li class="kw ${k.found ? 'kw-found' : 'kw-missing'}"><span>${esc(k.term)}</span>${k.count > 1 ? `<span class="kw-n" title="×${k.count}">×${k.count}</span>` : ''}
  ${!k.found && k.kind === 'skill' ? `<button type="button" class="chip" data-add="${esc(k.term)}">+ ${t(UI.kw.addSkill)}</button>` : ''}</li>`;

function results(ad: string): string {
  if (!ad.trim()) return `<p class="muted">${t(UI.kw.empty)}</p>`;
  const cv = store.getActive();
  const kws = matchKeywords(ad, cv, [roleOf(cv), ...ROLES.filter((r) => r.id !== roleOf(cv).id)]);
  if (!kws.length) return `<p class="muted">${t(UI.kw.none)}</p>`;
  const found = kws.filter((k) => k.found), missing = kws.filter((k) => !k.found);
  const pct = Math.round((found.length / kws.length) * 100);
  const tone = pct >= 70 ? 'good' : pct >= 40 ? 'ok' : 'bad';
  const skills = missing.filter((k) => k.kind === 'skill'), terms = missing.filter((k) => k.kind === 'term');
  return `<div class="score-box">
      <div class="ring ${tone}" style="--p:${pct}" role="img" aria-label="${pct}%"><span>${pct}%</span></div>
      <p class="kw-score">${t(UI.kw.score).replace('{n}', `<strong>${found.length}</strong>`).replace('{m}', String(kws.length))}</p>
    </div>
    ${missing.length ? `<h2>${t(UI.kw.missing)} <span class="count">${missing.length}</span></h2>
      ${skills.length ? `<p class="small muted">${t(UI.kw.skill)}</p><ul class="kw-list">${skills.map(chip).join('')}</ul>` : ''}
      ${terms.length ? `<p class="small muted">${t(UI.kw.term)} · ${t(UI.kw.termHint)}</p><ul class="kw-list">${terms.map(chip).join('')}</ul>` : ''}
      <p class="tip small">${t(UI.kw.honest)}</p>` : ''}
    ${found.length ? `<details class="passed"${missing.length ? '' : ' open'}><summary>${t(UI.kw.found)} <span class="count">${found.length}</span></summary><ul class="kw-list">${found.map(chip).join('')}</ul></details>` : ''}`;
}

export function renderKeywords(el: HTMLElement): void {
  const cv = store.getActive();
  el.innerHTML = `<h1>${t(UI.kw.title)}</h1>
    <p class="muted">${t(UI.kw.intro)}</p>
    <p class="small">${t(UI.activeCv)}: <strong>${esc(cv.label)}</strong> · ${esc(t(roleOf(cv).label))} · <a href="#/builder">${t(UI.editCv)}</a></p>
    <label class="field"><span>${t(UI.kw.paste)}</span>
      <textarea id="ad" rows="10" placeholder="${esc(t(UI.kw.pastePh))}">${esc(cv.jobAd ?? '')}</textarea></label>
    <p><button type="button" class="btn btn-ghost btn-sm" id="clear">${t(UI.kw.clear)}</button></p>
    <div id="kw-out" aria-live="polite">${results(cv.jobAd ?? '')}</div>`;
  const ad = el.querySelector<HTMLTextAreaElement>('#ad')!;
  const out = el.querySelector<HTMLElement>('#kw-out')!;
  let timer: number | undefined;
  const update = (): void => { out.innerHTML = results(ad.value); };
  ad.addEventListener('input', () => {
    const c = store.getActive(); c.jobAd = ad.value; store.save(c);
    clearTimeout(timer); timer = window.setTimeout(update, 250);
  });
  el.querySelector('#clear')!.addEventListener('click', () => {
    const c = store.getActive(); c.jobAd = ''; store.save(c, true); ad.value = ''; update(); ad.focus();
  });
  out.addEventListener('click', (ev) => {
    const b = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-add]');
    if (!b) return;
    const c = store.getActive(); const term = b.dataset.add!;
    if (!c.skills.some((s) => s.trim().toLowerCase() === term.toLowerCase())) c.skills = [...c.skills.filter((s) => s.trim()), term];
    store.save(c, true);
    const next = b.closest('li')?.nextElementSibling?.querySelector<HTMLElement>('[data-add]');
    update();
    const target = next ? out.querySelector<HTMLElement>(`[data-add="${CSS.escape(next.dataset.add!)}"]`) : out.querySelector<HTMLElement>('[data-add]');
    (target ?? ad).focus();
  });
}
