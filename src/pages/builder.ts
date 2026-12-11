import { UI } from '../content/ui';
import { esc, t } from '../lib/i18n';
import * as store from '../lib/store';
import type { Bi, CV, RoleProfile, SectionKey } from '../types';
import { ROLES } from '../content/roles';
import { TEMPLATES } from '../templates';
import { ACCENTS } from '../templates/accents';
import { estimatePages, layoutOf, renderFor, roleOf, templateOf } from '../lib/active';

type Step = 'role' | SectionKey | 'layout';
let step: Step = 'role';
/** Open the builder on a given step (used by the landing page role picker). */
export const setStep = (s: Step): void => { step = s; };
const en = (s: string): Bi => ({ en: s, ko: s });
const list = (items: string[]): string => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;

/** Text input / textarea bound to a dotted path in the CV (e.g. "experience.0.title"). */
function field(path: string, value: string | undefined, label: Bi, opts: { area?: number; ph?: Bi; type?: string } = {}): string {
  value = value ?? '';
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

/** Role picker grid (also used on the landing page). */
export function roleGrid(selected: string | undefined): string {
  return `<div class="role-grid">${ROLES.map((r) => `<button type="button" class="role-card" data-role="${r.id}" aria-pressed="${r.id === (selected ?? 'other')}">
    <strong>${esc(t(r.label))}</strong><span>${esc(r.ukTitles.slice(0, 2).join(' · '))}</span></button>`).join('')}</div>`;
}

function roleHelp(role: RoleProfile, s: SectionKey): string {
  switch (s) {
    case 'profile': return `<div class="tip"><h4>${t(UI.profileTips)}</h4><p>${esc(t(role.profileGuidance))}</p>
      <details class="help"><summary>${t(UI.examples)}</summary>${role.exampleProfiles.map((x) => `<p class="small">${esc(x)}</p>`).join('')}</details></div>`;
    case 'experience': return `<div class="tip"><details class="help" open><summary>${t(UI.bulletPairsH)}</summary>
        <table class="pairs">${role.bulletPairs.map((b) => `<tr><td>${esc(b.before)}</td><td>→</td><td>${esc(b.after)}</td></tr>`).join('')}</table></details>
      <details class="help"><summary>${t(UI.titleMapH)}</summary>
        <table class="pairs">${role.titleMap.map((m) => `<tr><td>${esc(m.ko)}</td><td>→</td><td><strong>${esc(m.uk)}</strong>${m.note ? ` <span class="muted">${esc(m.note)}</span>` : ''}</td></tr>`).join('')}</table></details>
      <details class="help"><summary>${t(UI.verbsH)} · ${t(UI.metricsH)}</summary><p class="small">${esc(role.actionVerbs.join(', '))}</p>${list(role.metrics)}</details></div>`;
    case 'skills': return `<div class="tip"><h4>${t(UI.taxonomyH)}</h4>${role.skillsTaxonomy.map((g) =>
        `<p class="small"><strong>${esc(g.name)}</strong></p><div class="chips">${g.items.map((i) => `<button type="button" class="chip" data-skill="${esc(i)}">+ ${esc(i)}</button>`).join('')}</div>`).join('')}
      <details class="help"><summary>${t(UI.keywordsH)}</summary><p class="small">${esc(role.ukKeywords.join(', '))}</p></details></div>`;
    default: return '';
  }
}

function stepForm(cv: CV, role: RoleProfile): string {
  const p = cv.profile;
  const ph = role.placeholders;
  switch (step) {
    case 'role': return `<h2>${t(UI.roleQ)}</h2><p class="muted small">${t(UI.roleIntro)}</p>${roleGrid(cv.roleId)}`;
    case 'layout': return layoutForm(cv);
    case 'profile': return `${roleHelp(role, 'profile')}<div class="grid2">
        ${field('profile.fullName', p.fullName, UI.fullName)}${field('profile.headline', p.headline, UI.headline, { ph: en(ph.headline) })}
        ${field('profile.email', p.email, UI.email, { type: 'email' })}${field('profile.phone', p.phone, UI.phone, { type: 'tel' })}
        ${field('profile.location', p.location, UI.location)}${field('profile.linkedin', p.linkedin, UI.linkedin)}
        ${field('profile.github', p.github, UI.github)}${field('profile.portfolio', p.portfolio, UI.portfolio)}
      </div>
      ${field('profile.rightToWork', p.rightToWork, UI.rightToWork, { ph: UI.rightToWorkPh })}
      ${field('profile.summary', p.summary, UI.summary, { area: 5, ph: en(ph.summary) })}`;
    case 'experience': return roleHelp(role, 'experience') + cv.experience.map((e, i) => `<fieldset class="entry">
        <legend>${esc(e.title || e.employer || `#${i + 1}`)}</legend>${entryTools('experience', i, cv.experience.length)}
        <div class="grid2">
          ${field(`experience.${i}.title`, e.title, UI.jobTitle, { ph: en(ph.jobTitle) })}${field(`experience.${i}.employer`, e.employer, UI.employer, { ph: en(ph.employer) })}
          ${field(`experience.${i}.location`, e.location, UI.location)}<div class="grid2">
          ${field(`experience.${i}.start`, e.start, UI.startDate)}${field(`experience.${i}.end`, e.end, UI.endDate)}</div>
        </div>
        ${field(`experience.${i}.employerNote`, e.employerNote, UI.employerNote, { ph: UI.employerNotePh })}
        ${field(`experience.${i}.bullets`, e.bullets.join('\n'), UI.bullets, { area: 5, ph: en(ph.bullets) })}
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
    case 'skills': return roleHelp(role, 'skills') + field('skills', cv.skills.join('\n'), UI.skills, { area: 10, ph: en(ph.skills) });
    case 'extras': return ['languages', 'certifications', 'interests', 'references'].map((k) =>
      field(`extras.${k}`, cv.extras[k as keyof CV['extras']], UI[k as 'languages'], { area: 2 })).join('');
  }
}

/** Template gallery: live thumbnails (user data, or role sample when blank), recommended first. */
function layoutForm(cv: CV): string {
  const role = roleOf(cv);
  const layout = layoutOf(cv);
  const tpl = templateOf(cv);
  const rec = role.recommendedTemplates;
  const sorted = [...TEMPLATES].sort((a, b) => (rec.indexOf(a.id) + 1 || 99) - (rec.indexOf(b.id) + 1 || 99));
  const cards = sorted.map((tp) => `<button type="button" class="tpl-card" data-tpl="${tp.id}" aria-pressed="${tp.id === tpl.id}">
      <div class="thumb"><div class="sheet">${renderFor(cv, { tpl: tp, sampleIfBlank: true })}</div></div>
      <strong>${esc(t(tp.name))}</strong>
      <div class="badges">
        ${rec.includes(tp.id) ? `<span class="badge badge-rec">${t(UI.recommendedFor)} ${esc(t(role.label))}</span>` : ''}
        ${tp.atsSafe ? `<span class="badge badge-ats">${t(UI.ats)}</span>` : `<span class="badge badge-warn">${t(UI.atsWarnBadge)}</span>`}
        <span class="badge badge-dens">${t(UI.density[tp.density])}</span>
      </div></button>`).join('');
  return `<h2>${t(UI.layoutStep)}</h2><p class="muted small">${t(UI.layoutIntro)} ${t(UI.sampleNote)}</p>
    ${tpl.atsWarning ? `<p class="tip">${esc(t(tpl.atsWarning))}</p>` : ''}
    <p><strong>${t(UI.accent)}</strong></p><div class="swatches">${ACCENTS.map((a) =>
      `<button type="button" class="swatch" data-accent="${a.id}" style="background:${a.hex}" title="${esc(t(a.name))}" aria-label="${esc(t(a.name))}" aria-pressed="${a.id === layout.accent}"></button>`).join('')}</div>
    <p><strong>${t(UI.fonts)}</strong></p><div class="chips">${tpl.fontPairs.map((f, i) =>
      `<button type="button" class="chip" data-font="${i}" aria-pressed="${i === layout.fontPair}">${i === layout.fontPair ? '✓ ' : ''}${esc(f.label)}</button>`).join('')}</div>
    <div class="gallery">${cards}</div>`;
}

function pageInfo(cv: CV): string {
  const n = estimatePages(cv);
  const over = n > 2;
  return `<div class="pagecount no-print${over ? ' over' : ''}" id="pagecount">~${n} ${t(UI.pagesNow)}
    ${over ? `<span>${t(UI.overTwo)}</span>${templateOf(cv).id !== 'compact' ? `<button type="button" class="btn btn-sm" data-tpl="compact">${t(UI.useCompact)}</button>` : ''}` : ''}</div>`;
}

function download(name: string, text: string, type: string): void {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

async function exportWord(cv: CV): Promise<void> {
  try {
    const { downloadDocx } = await import('../export/docx');
    await downloadDocx(cv, roleOf(cv), templateOf(cv), layoutOf(cv));
  } catch (e) { console.error(e); alert(t(UI.wordFail)); }
}

export function renderBuilder(el: HTMLElement): void {
  const cv = store.getActive();
  const role = roleOf(cv);
  const steps: Step[] = ['role', ...role.sectionOrder, 'layout'];
  const label = (s: Step): string => s === 'role' ? t(UI.roleStep) : s === 'layout' ? t(UI.layoutStep) : t(UI.steps[s]);
  el.innerHTML = `<div class="toolbar no-print">
      <label class="field inline"><span>${t(UI.version)}</span><select id="ver">${store.list().map((c) =>
        `<option value="${c.id}"${c.id === cv.id ? ' selected' : ''}>${esc(c.label)}</option>`).join('')}</select></label>
      <button class="btn btn-sm" data-v="new">${t(UI.newCv)}</button>
      <button class="btn btn-sm" data-v="dup">${t(UI.duplicate)}</button>
      <button class="btn btn-sm" data-v="ren">${t(UI.rename)}</button>
      <button class="btn btn-sm btn-danger" data-v="del">${t(UI.del)}</button>
      <button class="btn btn-sm" data-v="backup">${t(UI.backup)}</button>
      <label class="btn btn-sm">${t(UI.restore)}<input type="file" id="restore" accept="application/json,.json" hidden></label>
      <button class="btn" id="word">${t(UI.downloadWord)}</button>
      <button class="btn btn-primary" id="print" title="${esc(t(UI.printHint))}">${t(UI.download)}</button>
    </div>
    <dialog id="worddlg"><p>${t(UI.wordTwoCol)}</p><form method="dialog" class="actions">
      <button class="btn" value="cancel">${t(UI.cancel)}</button><button class="btn btn-primary" value="go">${t(UI.wordGo)}</button></form></dialog>
    <div class="builder">
      <div class="editor no-print">
        <p class="small">${t(UI.roleNow)}: <strong>${esc(t(role.label))}</strong></p>
        <div class="tabs" role="tablist">${steps.map((s) =>
          `<button role="tab" data-step="${s}" aria-selected="${s === step}">${label(s)}</button>`).join('')}</div>
        <p class="muted small">${t(UI.englishOnly)} <span id="saved"></span></p>
        <form class="form" autocomplete="off">${stepForm(cv, role)}</form>
        <p class="muted small">${t(UI.printHint)}</p>
      </div>
      <div class="preview-wrap"><div class="muted small no-print">${t(UI.previewTitle)}</div>
        <div id="pc">${pageInfo(cv)}</div>
        <div class="sheet" id="sheet">${renderFor(cv)}</div></div>
    </div>`;

  const sheet = el.querySelector<HTMLElement>('#sheet')!;
  const pc = el.querySelector<HTMLElement>('#pc')!;
  const saved = el.querySelector<HTMLElement>('#saved')!;
  const rerender = (): void => renderBuilder(el);
  const commit = (): void => { store.save(cv, true); rerender(); };
  let pcTimer: number | undefined;

  el.querySelector('.form')!.addEventListener('input', (ev) => {
    const target = ev.target as HTMLInputElement | HTMLTextAreaElement;
    if (!target.dataset.f) return;
    setPath(cv, target.dataset.f, target.value);
    store.save(cv);
    sheet.innerHTML = renderFor(cv);
    clearTimeout(pcTimer);
    pcTimer = window.setTimeout(() => { pc.innerHTML = pageInfo(cv); }, 300);
    saved.textContent = `· ${t(UI.saved)}`;
  });
  el.querySelector('.form')!.addEventListener('submit', (ev) => ev.preventDefault());

  el.addEventListener('click', (ev) => {
    const tgt = ev.target as HTMLElement;
    const roleBtn = tgt.closest<HTMLElement>('[data-role]');
    if (roleBtn) { cv.roleId = roleBtn.dataset.role; step = 'layout'; return commit(); }
    const tplBtn = tgt.closest<HTMLElement>('[data-tpl]');
    if (tplBtn) { cv.layout = { ...layoutOf(cv), templateId: tplBtn.dataset.tpl as never, fontPair: 0 }; return commit(); }
    const acc = tgt.closest<HTMLElement>('[data-accent]');
    if (acc) { cv.layout = { ...layoutOf(cv), accent: acc.dataset.accent as never }; return commit(); }
    const font = tgt.closest<HTMLElement>('[data-font]');
    if (font) { cv.layout = { ...layoutOf(cv), fontPair: Number(font.dataset.font) }; return commit(); }
    const chip = tgt.closest<HTMLElement>('[data-skill]');
    if (chip) {
      const s = chip.dataset.skill!;
      if (!cv.skills.some((x) => x.trim().toLowerCase() === s.toLowerCase())) cv.skills = [...cv.skills.filter((x) => x.trim()), s];
      return commit();
    }
  });

  el.querySelector('.form')!.addEventListener('click', (ev) => {
    const b = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-act]');
    if (!b) return;
    const items = (b.dataset.kind === 'experience' ? cv.experience : cv.education) as unknown[];
    const i = Number(b.dataset.i);
    if (b.dataset.act === 'add') items.push(b.dataset.kind === 'experience' ? store.emptyExperience() : store.emptyEducation());
    else if (b.dataset.act === 'remove') { if (!confirm(t(UI.confirmRemove))) return; items.splice(i, 1); }
    else {
      const j = b.dataset.act === 'up' ? i - 1 : i + 1;
      if (j < 0 || j >= items.length) return;
      [items[i], items[j]] = [items[j], items[i]];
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
    if (v === 'backup') return download(`queuetips-backup-${new Date().toISOString().slice(0, 10)}.json`, store.backupJSON(), 'application/json');
    if (v === 'new') { store.create(`CV ${store.list().length + 1}`); step = 'role'; }
    else if (v === 'dup') store.duplicate(cv.id);
    else if (v === 'ren') { const name = prompt(t(UI.renamePrompt), cv.label); if (name) store.rename(cv.id, name); }
    else if (v === 'del') { if (!confirm(t(UI.confirmDelete))) return; store.remove(cv.id); }
    rerender();
  }));
  el.querySelector<HTMLInputElement>('#restore')!.addEventListener('change', async (ev) => {
    const file = (ev.target as HTMLInputElement).files?.[0];
    if (!file) return;
    try { const n = store.restoreJSON(await file.text()); alert(`${n} ${t(UI.restored)}`); rerender(); }
    catch { alert(t(UI.restoreFail)); }
  });
  const dlg = el.querySelector<HTMLDialogElement>('#worddlg')!;
  dlg.addEventListener('close', () => { if (dlg.returnValue === 'go') void exportWord(cv); });
  el.querySelector('#word')!.addEventListener('click', () => {
    store.save(cv, true);
    if (templateOf(cv).docx.twoColumn) { dlg.returnValue = ''; dlg.showModal(); } else void exportWord(cv);
  });
  el.querySelector('#print')!.addEventListener('click', () => { store.save(cv, true); window.print(); });
}
