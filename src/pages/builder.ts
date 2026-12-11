import { UI } from '../content/ui';
import { esc, t } from '../lib/i18n';
import * as store from '../lib/store';
import type { Bi, CV } from '../types';
import { renderCV } from './preview';

type Step = keyof typeof UI.steps;
const STEPS: Step[] = ['profile', 'experience', 'education', 'skills', 'extras'];
let step: Step = 'profile';

/** Text input / textarea bound to a dotted path in the CV (e.g. "experience.0.title"). */
function field(path: string, value: string, label: Bi, opts: { area?: number; ph?: Bi; type?: string } = {}): string {
  const ph = opts.ph ? ` placeholder="${esc(t(opts.ph))}"` : '';
  const ctrl = opts.area
    ? `<textarea data-f="${path}" rows="${opts.area}"${ph}>${esc(value)}</textarea>`
    : `<input data-f="${path}" type="${opts.type ?? 'text'}" value="${esc(value)}"${ph}>`;
  return `<label class="field"><span>${esc(t(label))}</span>${ctrl}</label>`;
}

function setPath(cv: CV, path: string, value: string): void {
  const keys = path.split('.');
  const last = keys.pop()!;
  let obj = cv as unknown as Record<string, unknown>;
  for (const k of keys) obj = obj[k] as Record<string, unknown>;
  obj[last] = last === 'bullets' || last === 'skills' ? value.split('\n') : value;
}

function entryTools(kind: string, i: number, n: number): string {
  return `<div class="entry-tools">
    <button type="button" class="btn btn-sm" data-act="up" data-kind="${kind}" data-i="${i}" ${i === 0 ? 'disabled' : ''} aria-label="${t(UI.up)}">↑</button>
    <button type="button" class="btn btn-sm" data-act="down" data-kind="${kind}" data-i="${i}" ${i === n - 1 ? 'disabled' : ''} aria-label="${t(UI.down)}">↓</button>
    <button type="button" class="btn btn-sm btn-danger" data-act="remove" data-kind="${kind}" data-i="${i}">${t(UI.removeEntry)}</button>
  </div>`;
}

function stepForm(cv: CV): string {
  const p = cv.profile;
  switch (step) {
    case 'profile': return `<div class="grid2">
        ${field('profile.fullName', p.fullName, UI.fullName)}${field('profile.headline', p.headline, UI.headline)}
        ${field('profile.email', p.email, UI.email, { type: 'email' })}${field('profile.phone', p.phone, UI.phone, { type: 'tel' })}
        ${field('profile.location', p.location, UI.location)}${field('profile.linkedin', p.linkedin, UI.linkedin)}
      </div>
      ${field('profile.rightToWork', p.rightToWork, UI.rightToWork, { ph: UI.rightToWorkPh })}
      ${field('profile.summary', p.summary, UI.summary, { area: 5 })}`;
    case 'experience': return cv.experience.map((e, i) => `<fieldset class="entry">
        <legend>${esc(e.title || e.employer || `#${i + 1}`)}</legend>${entryTools('experience', i, cv.experience.length)}
        <div class="grid2">
          ${field(`experience.${i}.title`, e.title, UI.jobTitle)}${field(`experience.${i}.employer`, e.employer, UI.employer)}
          ${field(`experience.${i}.location`, e.location, UI.location)}<div class="grid2">
          ${field(`experience.${i}.start`, e.start, UI.startDate)}${field(`experience.${i}.end`, e.end, UI.endDate)}</div>
        </div>
        ${field(`experience.${i}.employerNote`, e.employerNote, UI.employerNote, { ph: UI.employerNotePh })}
        ${field(`experience.${i}.bullets`, e.bullets.join('\n'), UI.bullets, { area: 5 })}
      </fieldset>`).join('') + `<button type="button" class="btn" data-act="add" data-kind="experience">${t(UI.addExperience)}</button>`;
    case 'education': return cv.education.map((e, i) => `<fieldset class="entry">
        <legend>${esc(e.qualification || e.institution || `#${i + 1}`)}</legend>${entryTools('education', i, cv.education.length)}
        ${field(`education.${i}.qualification`, e.qualification, UI.qualification)}
        <div class="grid2">
          ${field(`education.${i}.institution`, e.institution, UI.institution)}${field(`education.${i}.location`, e.location, UI.location)}
          ${field(`education.${i}.start`, e.start, UI.startDate)}${field(`education.${i}.end`, e.end, UI.endDate)}
        </div>
        ${field(`education.${i}.details`, e.details, UI.details, { area: 2 })}
      </fieldset>`).join('') + `<button type="button" class="btn" data-act="add" data-kind="education">${t(UI.addEducation)}</button>`;
    case 'skills': return field('skills', cv.skills.join('\n'), UI.skills, { area: 10 });
    case 'extras': return ['languages', 'certifications', 'interests', 'references'].map((k) =>
      field(`extras.${k}`, cv.extras[k as keyof CV['extras']], UI[k as 'languages'], { area: 2 })).join('');
  }
}

export function renderBuilder(el: HTMLElement): void {
  const cv = store.getActive();
  el.innerHTML = `<div class="toolbar no-print">
      <label class="field inline"><span>${t(UI.version)}</span><select id="ver">${store.list().map((c) =>
        `<option value="${c.id}"${c.id === cv.id ? ' selected' : ''}>${esc(c.label)}</option>`).join('')}</select></label>
      <button class="btn btn-sm" data-v="new">${t(UI.newCv)}</button>
      <button class="btn btn-sm" data-v="dup">${t(UI.duplicate)}</button>
      <button class="btn btn-sm" data-v="ren">${t(UI.rename)}</button>
      <button class="btn btn-sm btn-danger" data-v="del">${t(UI.del)}</button>
      <button class="btn btn-primary" id="print" title="${esc(t(UI.printHint))}">${t(UI.download)}</button>
    </div>
    <div class="builder">
      <div class="editor no-print">
        <div class="tabs" role="tablist">${STEPS.map((s) =>
          `<button role="tab" data-step="${s}" aria-selected="${s === step}">${t(UI.steps[s])}</button>`).join('')}</div>
        <p class="muted small">${t(UI.englishOnly)} <span id="saved"></span></p>
        <form class="form" autocomplete="off">${stepForm(cv)}</form>
        <p class="muted small">${t(UI.printHint)}</p>
      </div>
      <div class="preview-wrap"><div class="muted small no-print">${t(UI.previewTitle)}</div>
        <div class="sheet" id="sheet">${renderCV(cv)}</div></div>
    </div>`;

  const sheet = el.querySelector<HTMLElement>('#sheet')!;
  const saved = el.querySelector<HTMLElement>('#saved')!;
  const rerender = (): void => renderBuilder(el);
  const commit = (): void => { store.save(cv, true); rerender(); };

  el.querySelector('.form')!.addEventListener('input', (ev) => {
    const target = ev.target as HTMLInputElement | HTMLTextAreaElement;
    if (!target.dataset.f) return;
    setPath(cv, target.dataset.f, target.value);
    store.save(cv);
    sheet.innerHTML = renderCV(cv);
    saved.textContent = `· ${t(UI.saved)}`;
  });
  el.querySelector('.form')!.addEventListener('submit', (ev) => ev.preventDefault());

  el.querySelector('.form')!.addEventListener('click', (ev) => {
    const b = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-act]');
    if (!b) return;
    const list = (b.dataset.kind === 'experience' ? cv.experience : cv.education) as unknown[];
    const i = Number(b.dataset.i);
    if (b.dataset.act === 'add') list.push(b.dataset.kind === 'experience' ? store.emptyExperience() : store.emptyEducation());
    else if (b.dataset.act === 'remove') { if (!confirm(t(UI.confirmRemove))) return; list.splice(i, 1); }
    else {
      const j = b.dataset.act === 'up' ? i - 1 : i + 1;
      if (j < 0 || j >= list.length) return;
      [list[i], list[j]] = [list[j], list[i]];
    }
    commit();
  });

  el.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((b) =>
    b.addEventListener('click', () => { step = b.dataset.step as Step; rerender(); }));

  el.querySelector<HTMLSelectElement>('#ver')!.addEventListener('change', (ev) => {
    store.save(cv, true);
    store.setActive((ev.target as HTMLSelectElement).value);
    rerender();
  });
  el.querySelectorAll<HTMLButtonElement>('[data-v]').forEach((b) => b.addEventListener('click', () => {
    store.save(cv, true);
    const v = b.dataset.v;
    if (v === 'new') store.create(`CV ${store.list().length + 1}`);
    else if (v === 'dup') store.duplicate(cv.id);
    else if (v === 'ren') { const name = prompt(t(UI.renamePrompt), cv.label); if (name) store.rename(cv.id, name); }
    else if (v === 'del') { if (!confirm(t(UI.confirmDelete))) return; store.remove(cv.id); }
    rerender();
  }));
  el.querySelector('#print')!.addEventListener('click', () => { store.save(cv, true); window.print(); });
}
