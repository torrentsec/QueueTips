import { UI } from '../content/ui';
import { ROLES } from '../content/roles';
import { esc } from '../ui/html';
import { t } from '../services/i18n';
import { roleOf } from '../core/cvContext';
import { matchKeywords, cvIsEmpty, type Keyword } from '../core/keywords';
import * as store from '../services/store';

/** Only a plain skill can be added in one click: qualifications and either/or options need a human decision. */
const addable = (k: Keyword): boolean => !k.found && k.kind === 'skill' && !k.alts;

const chip = (k: Keyword): string => {
  const tags = [k.kind === 'qual' ? t(UI.kw.qual) : '', k.alts ? t(UI.kw.either) : '', k.desirable ? t(UI.kw.desirable) : '']
    .filter(Boolean).map((x) => `<span class="badge badge-fix">${x}</span>`).join('');
  return `<li class="kw ${k.found ? 'kw-found' : 'kw-missing'}"><span>${esc(k.term)}</span>${tags}${k.count > 1 ? `<span class="kw-n" title="×${k.count}">×${k.count}</span>` : ''}
  ${addable(k) ? `<button type="button" class="chip" data-add="${esc(k.term)}" aria-label="${esc(t(UI.kw.addSkill))}: ${esc(k.term)}">+ ${t(UI.kw.add)}</button>` : ''}</li>`;
};

interface View { html: string; status: string }

function results(ad: string): View {
  if (!ad.trim()) return { html: `<p class="muted">${t(UI.kw.empty)}</p>`, status: '' };
  const cv = store.getActive();
  if (cvIsEmpty(cv)) {
    const msg = t(UI.kw.noCv);
    return { html: `<p class="tip">${msg} <a href="#/builder">${t(UI.editCv)}</a> · <a href="#/import">${t(UI.kw.importCv)}</a></p>`, status: msg };
  }
  const { keywords: kws, korean } = matchKeywords(ad, cv, [roleOf(cv), ...ROLES.filter((r) => r.id !== roleOf(cv).id)]);
  // a score from the few English words in a Korean advert would mislead, so show only the note
  if (korean) return { html: `<p class="tip">${t(UI.kw.korean)}</p>`, status: t(UI.kw.korean) };
  if (!kws.length) return { html: `<p class="muted">${t(UI.kw.none)}</p>`, status: t(UI.kw.none) };
  const found = kws.filter((k) => k.found), missing = kws.filter((k) => !k.found);
  const pct = Math.round((found.length / kws.length) * 100);
  const tone = pct >= 70 ? 'good' : pct >= 40 ? 'ok' : 'bad';
  const score = t(UI.kw.score);
  const core = missing.filter((k) => k.kind !== 'term'), terms = missing.filter((k) => k.kind === 'term');
  return {
    status: score.replace('{n}', String(found.length)).replace('{m}', String(kws.length)),
    html: `<div class="score-box">
      <div class="ring ${tone}" style="--p:${pct}" role="img" aria-label="${pct}%"><span>${pct}%</span></div>
      <p class="kw-score">${score.replace('{n}', `<strong>${found.length}</strong>`).replace('{m}', String(kws.length))}</p>
    </div>
    ${missing.length ? `<h2>${t(UI.kw.missing)} <span class="count">${missing.length}</span></h2>
      <p class="tip small">${t(UI.kw.honest)}</p>
      ${core.length ? `<p class="small muted">${t(UI.kw.skill)}</p><ul class="kw-list">${core.map(chip).join('')}</ul>` : ''}
      ${terms.length ? `<p class="small muted">${t(UI.kw.term)} · ${t(UI.kw.termHint)}</p><ul class="kw-list">${terms.map(chip).join('')}</ul>` : ''}` : ''}
    ${found.length ? `<details class="passed"${missing.length ? '' : ' open'}><summary>${t(UI.kw.found)} <span class="count">${found.length}</span></summary><ul class="kw-list">${found.map(chip).join('')}</ul></details>` : ''}`,
  };
}

export function renderKeywords(el: HTMLElement): void {
  const cv = store.getActive();
  el.innerHTML = `<h1>${t(UI.kw.title)}</h1>
    <p class="muted">${t(UI.kw.intro)}</p>
    <p class="small">${t(UI.activeCv)}: <strong>${esc(cv.label)}</strong> · ${esc(t(roleOf(cv).label))} · <a href="#/builder">${t(UI.editCv)}</a></p>
    <label class="field"><span>${t(UI.kw.paste)}</span>
      <textarea id="ad" rows="6" placeholder="${esc(t(UI.kw.pastePh))}">${esc(cv.jobAd ?? '')}</textarea></label>
    <p><button type="button" class="btn btn-ghost btn-sm" id="clear">${t(UI.kw.clear)}</button></p>
    <p id="kw-status" class="sr-only" role="status" aria-live="polite"></p>
    <div id="kw-out">${results(cv.jobAd ?? '').html}</div>`;
  const ad = el.querySelector<HTMLTextAreaElement>('#ad')!;
  const out = el.querySelector<HTMLElement>('#kw-out')!;
  const status = el.querySelector<HTMLElement>('#kw-status')!;
  let timer: number | undefined;
  const update = (announce?: string): void => {
    const v = results(ad.value);
    out.innerHTML = v.html;
    status.textContent = announce ? `${announce}. ${v.status}` : v.status;
  };
  ad.addEventListener('input', () => {
    const c = store.getActive(); c.jobAd = ad.value; store.save(c);
    clearTimeout(timer); timer = window.setTimeout(() => update(), 400);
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
    update(t(UI.kw.added).replace('{term}', term));
    const target = next ? out.querySelector<HTMLElement>(`[data-add="${CSS.escape(next.dataset.add!)}"]`) : out.querySelector<HTMLElement>('[data-add]');
    (target ?? ad).focus();
  });
}
