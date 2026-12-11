/**
 * Bullet rewriter (#/rewrite and #/rewrite/<job>.<bullet>)
 * ========================================================
 *
 * Turns one duty line ("주간 매출 보고서 작성", or "Responsible for the weekly report") into an
 * achievement bullet, by asking three short questions instead of asking people to write English
 * from scratch:
 *
 *   1. What did you do?          a verb (suggested from the Korean original) and the object
 *   2. How big, and how?         scale and method, both optional
 *   3. What changed?             direction, before/after or a percentage, and what it was worth
 *
 * The bullet is built live as people answer (core/rewrite.ts), with advice below it
 * (core/bulletAdvice.ts). It can replace the original line or be added to a job.
 *
 * #/rewrite/<job>.<bullet> (for example #/rewrite/0.2, from the builder's "Rewrite" links) opens
 * with that bullet as the original.
 */

import { UI } from '../content/ui';
import { isCurrent } from '../content/native';
import { esc } from '../core/html';
import { getLang, t } from '../services/i18n';
import * as store from '../services/store';
import { countryOf, standardsOf } from '../core/cvContext';
import { VERB_GROUPS, emptyParts, verbForm, verbHints, type BulletParts } from '../core/rewrite';
import { bulletAdvice, finishedBullet, hasRequiredParts, type BulletNote, type BulletSettings } from '../core/bulletAdvice';
import { appendBullet, jobName } from '../core/model';
import type { CV } from '../types';

/*
 * Form state. Module-level so it survives a language switch and the redraws below.
 *   parts   the answers so far
 *   source  the bullet being rewritten, as "<job>.<bullet>", or '' for a brand-new bullet
 *   target  the job a new bullet will be added to
 */
let parts: BulletParts = emptyParts();
let source = '';
let target = 0;

const R = UI.rw;

/** Long bullet options in the picker are cut to this many characters. */
const OPTION_LENGTH = 70;

/** "0.2" → [0, 2]; '' → [-1, -1]. */
const splitSource = (value: string): [number, number] => {
  if (!value) return [-1, -1];
  const [job, bullet] = value.split('.').map(Number);
  return [job, bullet];
};

/** Country, standards and tense for the job the bullet is for. */
function settingsFor(cv: CV): BulletSettings {
  const job = cv.experience[target];
  return { country: countryOf(cv), standards: standardsOf(cv), current: job ? isCurrent(job) : false };
}

/** One note of advice, in the person's language. */
function noteText(note: BulletNote): string {
  switch (note.kind) {
    case 'need-metric': return t(R.needMetric);
    case 'krw': return t(R.krw).replace(/\{c\}/g, note.currency);
    case 'lint': return t(note.issue.message);
    case 'long': return t(R.long).replace('{n}', String(note.words));
  }
}

/** The advice box under the preview: a prompt to start, a list of notes, or a tick. */
function adviceHtml(text: string, cv: CV): string {
  if (!text || !hasRequiredParts(parts)) return `<p class="muted small">${t(R.emptyPreview)}</p>`;
  const notes = bulletAdvice(text, parts, settingsFor(cv));
  return notes.length
    ? `<ul class="rw-notes">${notes.map((n) => `<li>${esc(noteText(n))}</li>`).join('')}</ul>`
    : `<p class="small rw-ok">✓ ${t(R.good)}</p>`;
}

/** A labelled text input bound to one answer, with an optional hint underneath. */
const input = (key: keyof BulletParts, label: string, placeholder: string, hint = ''): string =>
  `<label class="field"><span>${label}</span><input data-k="${key}" value="${esc(String(parts[key] ?? ''))}" placeholder="${esc(placeholder)}" autocomplete="off">${hint ? `<small class="muted">${hint}</small>` : ''}</label>`;

/**
 * Draw the rewriter.
 * @param arg  "<job>.<bullet>" from the URL, to start from that bullet
 */
export function renderRewrite(el: HTMLElement, arg?: string): void {
  const cv = store.getActive();

  // A bullet named in the URL becomes the original, unless it is already the one being edited.
  if (arg && /^\d+\.\d+$/.test(arg) && arg !== source) {
    const [job, bullet] = splitSource(arg);
    if (cv.experience[job]?.bullets[bullet] !== undefined) { source = arg; target = job; parts = emptyParts(); }
  }
  if (target >= cv.experience.length) target = 0;
  const [sourceJob, sourceBullet] = splitSource(source);
  const original = source ? cv.experience[sourceJob]?.bullets[sourceBullet] ?? '' : '';
  if (source && !original) source = ''; // the bullet was deleted since: start fresh

  const hints = verbHints(original); // verbs that match Korean duty words in the original
  const options = cv.experience.flatMap((e, j) => e.bullets.map((b, k) => ({
    value: `${j}.${k}`,
    label: `${jobName(cv, j)} · ${b.slice(0, OPTION_LENGTH)}${b.length > OPTION_LENGTH ? '…' : ''}`,
  })).filter((o) => o.label.trim()));
  // Verb chips show the verb in the tense the bullet will use ("Build" now, "Built" for a past job).
  const current = cv.experience[target] ? isCurrent(cv.experience[target]) : false;
  const verbChip = (v: string): string => `<button type="button" class="chip${parts.verb === v ? ' on' : ''}" data-verb="${esc(v)}" aria-pressed="${parts.verb === v}">${esc(verbForm(v, current))}</button>`;
  const currency = standardsOf(cv).currency.symbol;

  el.innerHTML = `<h1>${t(R.title)}</h1><p class="muted">${t(R.intro)}</p>
    <label class="field"><span>${t(R.pick)}</span><select id="src"><option value="">${t(R.fresh)}</option>
      ${options.map((o) => `<option value="${o.value}"${o.value === source ? ' selected' : ''}>${esc(o.label)}</option>`).join('')}</select></label>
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
        <div class="grid2">${input('worth', t(R.worth).replace('{c}', currency), 'e.g. 120000')}
          <label class="field"><span>${t(R.per)}</span><select data-k="per">${(['year', 'month', 'week', 'once'] as const).map((p) => `<option value="${p}"${parts.per === p ? ' selected' : ''}>${t(R.perOpt[p])}</option>`).join('')}</select></label></div>
        <label class="check"><input type="checkbox" data-k="estimate"${parts.estimate ? ' checked' : ''}> ${t(R.estimate)}</label>
        <p class="small muted">${t(R.honest)}</p></li>
    </ol>
    <p class="rw-mini" id="mini" aria-hidden="true"></p>

    <section class="rw-out" aria-labelledby="rw-h"><h2 id="rw-h">${t(R.result)}</h2>
      <p class="rw-preview" id="preview" lang="en"></p><div id="fb"></div>
      ${original ? `<p class="small">${t(R.jobFixed)}: <strong>${esc(jobName(cv, sourceJob))}</strong></p>` : cv.experience.length ? `<label class="field"><span>${t(R.job)}</span><select id="job">${cv.experience.map((_, i) => `<option value="${i}"${i === target ? ' selected' : ''}>${esc(jobName(cv, i))}</option>`).join('')}</select></label>` : `<p class="small muted">${t(UI.noJobs)}</p>`}
      <div class="actions">
        ${original ? `<button type="button" class="btn btn-primary" id="replace">${t(R.replace)}</button>` : ''}
        <button type="button" class="btn${original ? '' : ' btn-primary'}" id="add">${t(R.add)}</button>
        <button type="button" class="btn btn-ghost" id="reset">${t(R.reset)}</button>
      </div>
      <p id="rw-status" role="status" class="small"></p>
    </section>`;

  const preview = el.querySelector<HTMLElement>('#preview')!;
  const advice = el.querySelector<HTMLElement>('#fb')!;
  const status = el.querySelector<HTMLElement>('#rw-status')!;
  const mini = el.querySelector<HTMLElement>('#mini')!; // the sticky one-line preview on small screens

  /** Rebuild the bullet and its advice, and enable the save buttons once the required answers are in. */
  const refresh = (): void => {
    const active = store.getActive();
    const text = finishedBullet(parts, settingsFor(active));
    preview.textContent = text || '—';
    mini.textContent = text;
    advice.innerHTML = adviceHtml(text, active);
    el.querySelectorAll<HTMLButtonElement>('#replace, #add').forEach((b) => { b.disabled = !hasRequiredParts(parts); });
  };
  refresh();

  /** Show which verb chip is selected (both the hint chips and the grouped chips). */
  const markVerb = (verb: string): void => el.querySelectorAll<HTMLElement>('[data-verb]').forEach((chip) => {
    chip.classList.toggle('on', chip.dataset.verb === verb);
    chip.setAttribute('aria-pressed', String(chip.dataset.verb === verb));
  });

  // Every answer field: store the value (checkboxes store true/false) and refresh.
  el.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-k]').forEach((field) => field.addEventListener(field.type === 'checkbox' || field.tagName === 'SELECT' ? 'change' : 'input', () => {
    const key = field.dataset.k as keyof BulletParts;
    (parts as unknown as Record<string, unknown>)[key] = field instanceof HTMLInputElement && field.type === 'checkbox' ? field.checked : field.value;
    if (key === 'verb') markVerb(field.value);
    refresh();
  }));

  // A verb chip fills the verb box.
  el.querySelectorAll<HTMLButtonElement>('[data-verb]').forEach((chip) => chip.addEventListener('click', () => {
    parts.verb = chip.dataset.verb!;
    el.querySelector<HTMLInputElement>('[data-k="verb"]')!.value = parts.verb;
    markVerb(parts.verb);
    refresh();
  }));

  // Direction of change: the before/after fields only appear once a direction is chosen.
  el.querySelectorAll<HTMLInputElement>('input[name="dir"]').forEach((radio) => radio.addEventListener('change', () => {
    parts.dir = radio.value as BulletParts['dir'];
    el.querySelector<HTMLElement>('[data-show="dir"]')!.hidden = !parts.dir;
    refresh();
  }));

  // Picking another original starts the answers again and puts it in the URL, so it can be bookmarked.
  el.querySelector<HTMLSelectElement>('#src')!.addEventListener('change', (ev) => {
    source = (ev.target as HTMLSelectElement).value;
    parts = emptyParts();
    if (source) target = splitSource(source)[0];
    history.replaceState(null, '', source ? `#/rewrite/${source}` : '#/rewrite');
    renderRewrite(el);
    el.querySelector<HTMLElement>('#src')?.focus();
  });

  // The job for a new bullet. Redraws because the tense (and so the verb chips) may change.
  el.querySelector<HTMLSelectElement>('#job')?.addEventListener('change', (ev) => {
    target = Number((ev.target as HTMLSelectElement).value);
    renderRewrite(el);
    el.querySelector<HTMLElement>('#job')?.focus();
  });

  /**
   * Save the bullet. "replace" overwrites the original line; "add" adds a new line. With an
   * original, both write to the original's job, and the status message names that job.
   */
  const saveBullet = (mode: 'replace' | 'add'): void => {
    const active = store.getActive();
    const text = finishedBullet(parts, settingsFor(active));
    if (!text || !hasRequiredParts(parts)) { status.textContent = t(R.emptyPreview); return; }
    let jobIndex: number;
    if (mode === 'replace' && source) {
      const [job, bullet] = splitSource(source);
      active.experience[job].bullets[bullet] = text;
      jobIndex = job;
    } else {
      // No jobs yet: appendBullet creates one. Otherwise use the original's job, or the chosen one.
      const wanted = !active.experience.length ? -1 : source ? splitSource(source)[0] : Math.min(target, active.experience.length - 1);
      jobIndex = appendBullet(active, wanted, text);
    }
    store.save(active, true);
    const name = jobName(active, jobIndex);
    parts = emptyParts();
    if (mode === 'replace') source = '';
    history.replaceState(null, '', '#/rewrite');
    renderRewrite(el);
    el.querySelector<HTMLElement>('#rw-status')!.innerHTML =
      `${esc(t(mode === 'replace' ? R.replaced : R.added).replace('{job}', name))} <a href="#/builder">${t(UI.editCv)}</a>`;
    el.querySelector<HTMLElement>('#src')?.focus();
  };

  el.querySelector('#replace')?.addEventListener('click', () => saveBullet('replace'));
  el.querySelector('#add')!.addEventListener('click', () => saveBullet('add'));
  el.querySelector('#reset')!.addEventListener('click', () => {
    parts = emptyParts();
    renderRewrite(el);
    el.querySelector<HTMLElement>('[data-k="verb"]')?.focus();
  });
}
