/** Polish → Rewrite: turn one duty line (Korean or English) into an achievement bullet, step by step. */
import { UI } from '../content/ui';
import { esc } from '../ui/html';
import { getLang, t } from '../services/i18n';
import { countryOf, standardsOf } from '../core/cvContext';
import { isCurrent } from '../content/native';
import { lint } from '../core/lint';
import { respell } from '../core/spelling';
import { VERB_GROUPS, buildBullet, emptyParts, isKrw, verbForm, verbHints, type BulletParts } from '../core/rewrite';
import * as store from '../services/store';
import { emptyExperience } from '../core/model';

/** Form state survives language switches and re-renders. */
let parts: BulletParts = emptyParts();
let source = ''; // "job.bullet" or '' for a new bullet
let target = 0;

const R = UI.rw;

function bulletText(cv = store.getActive()): string {
  const job = cv.experience[target];
  const p = { ...parts, current: job ? isCurrent(job) : false };
  return respell(buildBullet(p, standardsOf(cv).currency.symbol), countryOf(cv).spelling);
}

function feedback(text: string): string {
  if (!text || !parts.verb.trim() || !parts.what.trim()) return `<p class="muted small">${t(R.emptyPreview)}</p>`;
  const cv = store.getActive(), job = cv.experience[target];
  const issues = lint(text, { country: countryOf(cv), standards: standardsOf(cv), field: 'bullet', current: job ? isCurrent(job) : false });
  const words = text.split(/\s+/).length;
  const sym = standardsOf(cv).currency.symbol;
  const ask = [
    ...(parts.dir && (parts.pct.trim() || (parts.from.trim() && parts.to.trim())) && !parts.metric.trim() && !/^(cut|reduce|lower|halve|decrease|eliminate|grow|increase|raise|boost|double|triple|expand|improve)/i.test(parts.verb.trim()) ? [t(R.needMetric)] : []),
    ...(isKrw(parts.worth) ? [t(R.krw).replace(/\{c\}/g, sym)] : []),
  ];
  const notes = [...ask, ...issues.map((i) => t(i.message)), ...(words > 32 ? [t(R.long).replace('{n}', String(words))] : [])];
  return notes.length ? `<ul class="rw-notes">${notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : `<p class="small rw-ok">✓ ${t(R.good)}</p>`;
}

const input = (k: keyof BulletParts, label: string, ph: string, hint = ''): string =>
  `<label class="field"><span>${label}</span><input data-k="${k}" value="${esc(String(parts[k] ?? ''))}" placeholder="${esc(ph)}" autocomplete="off">${hint ? `<small class="muted">${hint}</small>` : ''}</label>`;

export function renderRewrite(el: HTMLElement, arg?: string): void {
  const cv = store.getActive();
  if (arg && /^\d+\.\d+$/.test(arg) && arg !== source) {
    const [j, b] = arg.split('.').map(Number);
    if (cv.experience[j]?.bullets[b] !== undefined) { source = arg; target = j; parts = emptyParts(); }
  }
  if (target >= cv.experience.length) target = 0;
  const [sj, sb] = source ? source.split('.').map(Number) : [-1, -1];
  const original = source ? cv.experience[sj]?.bullets[sb] ?? '' : '';
  if (source && !original) source = '';
  const hints = verbHints(original);
  const jobName = (i: number): string => { const e = cv.experience[i]; return e ? (e.title || e.employer || `#${i + 1}`) : ''; };
  const options = cv.experience.flatMap((e, j) => e.bullets.map((b, k) => ({ v: `${j}.${k}`, label: `${jobName(j)} · ${b.slice(0, 70)}${b.length > 70 ? '…' : ''}` })).filter((o) => o.label.trim()));
  const now = cv.experience[target] ? isCurrent(cv.experience[target]) : false; // chips show the tense the bullet will use
  const verbChip = (v: string): string => `<button type="button" class="chip${parts.verb === v ? ' on' : ''}" data-verb="${esc(v)}" aria-pressed="${parts.verb === v}">${esc(verbForm(v, now))}</button>`;

  el.innerHTML = `<h1>${t(R.title)}</h1><p class="muted">${t(R.intro)}</p>
    <label class="field"><span>${t(R.pick)}</span><select id="src"><option value="">${t(R.fresh)}</option>
      ${options.map((o) => `<option value="${o.v}"${o.v === source ? ' selected' : ''}>${esc(o.label)}</option>`).join('')}</select></label>
    ${original ? `<blockquote class="rw-orig" lang="${/[가-힣]/.test(original) ? 'ko' : 'en'}">${esc(original)}</blockquote>` : ''}

    <ol class="rw-steps">
      <li><h2>${t(R.s1)}</h2>
        ${hints.length ? `<p class="small">${t(R.hint)}</p><div class="chips">${hints.map(verbChip).join('')}</div>` : ''}
        ${VERB_GROUPS.map((g) => `<details class="rw-group"${g.verbs.includes(parts.verb) ? ' open' : ''}><summary>${esc(getLang() === 'ko' ? g.ko : g.en)}</summary><div class="chips">${g.verbs.map(verbChip).join('')}</div></details>`).join('')}
        ${input('verb', t(R.verb), 'e.g. automate')}
        ${input('what', t(R.what), 'e.g. the weekly sales report', t(R.whatHint))}</li>
      <li><h2>${t(R.s2)}</h2>
        ${input('scale', t(R.scale), 'e.g. 12 regional managers / across 3 markets', t(R.scaleHint))}
        ${input('how', t(R.how), 'e.g. Python and SQL', t(R.howHint))}</li>
      <li><h2>${t(R.s3)}</h2>
        <fieldset class="rw-dir"><legend>${t(R.dir)}</legend>
          ${(['', 'down', 'up'] as const).map((d) => `<label class="check"><input type="radio" name="dir" value="${d}"${parts.dir === d ? ' checked' : ''}> ${t(d === 'down' ? R.down : d === 'up' ? R.up : R.none)}</label>`).join('')}</fieldset>
        <div data-show="dir"${parts.dir ? '' : ' hidden'}>
          ${input('metric', t(R.metric), parts.dir === 'up' ? 'e.g. repeat orders' : 'e.g. preparation time')}
          <div class="grid2">${input('from', t(R.from), parts.dir === 'up' ? 'e.g. 20%' : 'e.g. 2 days')}${input('to', t(R.to), parts.dir === 'up' ? 'e.g. 31%' : 'e.g. 3 hours')}</div>
          ${input('pct', t(R.pct), 'e.g. 30')}
        </div>
        <div class="grid2">${input('worth', t(R.worth).replace('{c}', standardsOf(cv).currency.symbol), 'e.g. 120000')}
          <label class="field"><span>${t(R.per)}</span><select data-k="per">${(['year', 'month', 'week', 'once'] as const).map((p) => `<option value="${p}"${parts.per === p ? ' selected' : ''}>${t(R.perOpt[p])}</option>`).join('')}</select></label></div>
        <label class="check"><input type="checkbox" data-k="estimate"${parts.estimate ? ' checked' : ''}> ${t(R.estimate)}</label>
        <p class="small muted">${t(R.honest)}</p></li>
    </ol>
    <p class="rw-mini" id="mini" aria-hidden="true"></p>

    <section class="rw-out" aria-labelledby="rw-h"><h2 id="rw-h">${t(R.result)}</h2>
      <p class="rw-preview" id="preview" lang="en"></p><div id="fb"></div>
      ${original ? `<p class="small">${t(R.jobFixed)}: <strong>${esc(jobName(sj))}</strong></p>` : cv.experience.length ? `<label class="field"><span>${t(R.job)}</span><select id="job">${cv.experience.map((_, i) => `<option value="${i}"${i === target ? ' selected' : ''}>${esc(jobName(i))}</option>`).join('')}</select></label>` : `<p class="small muted">${t(UI.noJobs)}</p>`}
      <div class="actions">
        ${original ? `<button type="button" class="btn btn-primary" id="replace">${t(R.replace)}</button>` : ''}
        <button type="button" class="btn${original ? '' : ' btn-primary'}" id="add">${t(R.add)}</button>
        <button type="button" class="btn btn-ghost" id="reset">${t(R.reset)}</button>
      </div>
      <p id="rw-status" role="status" class="small"></p>
    </section>`;

  const preview = el.querySelector<HTMLElement>('#preview')!;
  const fb = el.querySelector<HTMLElement>('#fb')!;
  const status = el.querySelector<HTMLElement>('#rw-status')!;
  const mini = el.querySelector<HTMLElement>('#mini')!;
  const ready = (): boolean => !!parts.verb.trim() && !!parts.what.trim();
  const refresh = (): void => {
    const s = bulletText(); preview.textContent = s || '—'; mini.textContent = s; fb.innerHTML = feedback(s);
    el.querySelectorAll<HTMLButtonElement>('#replace, #add').forEach((b) => { b.disabled = !ready(); });
  };
  refresh();

  el.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-k]').forEach((f) => f.addEventListener(f.type === 'checkbox' || f.tagName === 'SELECT' ? 'change' : 'input', () => {
    const k = f.dataset.k as keyof BulletParts;
    (parts as unknown as Record<string, unknown>)[k] = f instanceof HTMLInputElement && f.type === 'checkbox' ? f.checked : f.value;
    if (k === 'verb') el.querySelectorAll<HTMLElement>('[data-verb]').forEach((c) => { c.classList.toggle('on', c.dataset.verb === f.value); c.setAttribute('aria-pressed', String(c.dataset.verb === f.value)); });
    refresh();
  }));
  el.querySelectorAll<HTMLButtonElement>('[data-verb]').forEach((c) => c.addEventListener('click', () => {
    parts.verb = c.dataset.verb!;
    el.querySelector<HTMLInputElement>('[data-k="verb"]')!.value = parts.verb;
    el.querySelectorAll<HTMLElement>('[data-verb]').forEach((x) => { x.classList.toggle('on', x.dataset.verb === parts.verb); x.setAttribute('aria-pressed', String(x.dataset.verb === parts.verb)); });
    refresh();
  }));
  el.querySelectorAll<HTMLInputElement>('input[name="dir"]').forEach((r) => r.addEventListener('change', () => {
    parts.dir = r.value as BulletParts['dir'];
    el.querySelector<HTMLElement>('[data-show="dir"]')!.hidden = !parts.dir;
    refresh();
  }));
  el.querySelector<HTMLSelectElement>('#src')!.addEventListener('change', (ev) => {
    source = (ev.target as HTMLSelectElement).value; parts = emptyParts();
    if (source) target = Number(source.split('.')[0]);
    history.replaceState(null, '', source ? `#/rewrite/${source}` : '#/rewrite');
    renderRewrite(el); el.querySelector<HTMLElement>('#src')?.focus();
  });
  el.querySelector<HTMLSelectElement>('#job')?.addEventListener('change', (ev) => { target = Number((ev.target as HTMLSelectElement).value); renderRewrite(el); el.querySelector<HTMLElement>('#job')?.focus(); });

  const save = (mode: 'replace' | 'add'): void => {
    const text = bulletText();
    if (!text || !ready()) { status.textContent = t(R.emptyPreview); return; }
    const c = store.getActive();
    if (!c.experience.length) c.experience.push(emptyExperience());
    // With a source line, both buttons write to that line's job, and the status names it.
    const j = source ? Number(source.split('.')[0]) : Math.min(target, c.experience.length - 1);
    const job = c.experience[j];
    if (mode === 'replace' && source) job.bullets[Number(source.split('.')[1])] = text;
    else job.bullets = [...job.bullets.filter((x) => x.trim()), text];
    store.save(c, true);
    const name = job.title || job.employer || `#${j + 1}`;
    parts = emptyParts();
    if (mode === 'replace') source = '';
    history.replaceState(null, '', '#/rewrite');
    renderRewrite(el);
    const s = el.querySelector<HTMLElement>('#rw-status')!;
    s.innerHTML = `${esc(t(mode === 'replace' ? R.replaced : R.added).replace('{job}', name))} <a href="#/builder">${t(UI.editCv)}</a>`;
    el.querySelector<HTMLElement>('#src')?.focus();
  };
  el.querySelector('#replace')?.addEventListener('click', () => save('replace'));
  el.querySelector('#add')!.addEventListener('click', () => save('add'));
  el.querySelector('#reset')!.addEventListener('click', () => { parts = emptyParts(); renderRewrite(el); el.querySelector<HTMLElement>('[data-k="verb"]')?.focus(); });
}
