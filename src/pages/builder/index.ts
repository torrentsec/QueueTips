/**
 * CV builder (#/builder)
 * ======================
 *
 * The main screen: a step-by-step form on the left and a live preview of the printed CV on the
 * right. Layout of the page, top to bottom:
 *
 *   toolbar     CV version picker, a menu (new, duplicate, rename, backup, restore, delete),
 *               the autosave indicator, and Word / PDF export
 *   editor      progress bar, stepper, the current step's form (./forms.ts), back / next
 *   preview     the CV as it will print, with page and word counts
 *
 * Saving: every keystroke updates the CV in memory and saves it (debounced) through the store.
 * Text fields only refresh the preview, so typing never loses focus. Choices that change what
 * the form shows (a checkbox, a picker, adding a job) "commit": save at once and redraw the whole
 * page, then put focus back on the same control so keyboard and screen-reader users keep their place.
 *
 * The step to show lives in services/builderNav.ts, so other pages can open a particular step.
 */

import { UI } from '../../content/ui';
import { languagesLine } from '../../content/native';
import { t } from '../../services/i18n';
import * as store from '../../services/store';
import { printAs } from '../../services/print';
import { downloadBlob, downloadText } from '../../services/download';
import { builderStep, setBuilderStep, takePendingFocus } from '../../services/builderNav';
import { esc } from '../../core/html';
import { applyLintAction, isLintPath, lintBody } from '../../ui/lintPanel';
import { renderFor, templateOf } from '../../ui/cvPreview';
import { countryOf, firstSection, layoutOf, roleOf } from '../../core/cvContext';
import { addSkill, emptyEducation, emptyExperience, emptyReferee, moveEntry } from '../../core/model';
import { setAtPath, setFlagAtPath } from '../../core/cvPath';
import { builderSteps, stepDone } from '../../core/builderSteps';
import { pageInfo, stepForm } from './forms';
import type { AccentId, BuilderStep, CV, TemplateId } from '../../types';

/** A selector to focus after the next redraw, when the control that had focus is gone (for example a removed job). */
let nextFocus: string | null = null;

/**
 * Listeners on the page container itself (which survives redraws) are removed on every redraw,
 * so they never pile up or keep acting on an old copy of the CV.
 */
let listeners: AbortController | null = null;

/** Wait before refreshing the page count, which needs a full off-screen layout. */
const PAGE_COUNT_PAUSE_MS = 300;
/** Wait before re-running the writing checks under a field. */
const LINT_PAUSE_MS = 400;

/** Smooth scrolling, unless the person has asked their system for reduced motion. */
const motion = (): ScrollBehavior => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

/**
 * A selector that finds the same control again after a redraw: its id, or else all its data-*
 * attributes (for example [data-act="remove"][data-kind="experience"][data-i="1"]).
 */
const focusKey = (element: HTMLElement): string | null => {
  if (element.id) return `#${CSS.escape(element.id)}`;
  const selector = Array.from(element.attributes).filter((a) => a.name.startsWith('data-')).map((a) => `[${a.name}="${CSS.escape(a.value)}"]`).join('');
  return selector || null;
};

/** The first control in the form, for when nothing better is available to focus. */
const FIRST_CONTROL = '.form input, .form textarea, .form select, .form button';

/** The name of a step, for the stepper and the back / next buttons. */
function stepLabel(step: BuilderStep): string {
  if (step === 'country') return t(UI.countryStep);
  if (step === 'role') return t(UI.roleStep);
  if (step === 'layout') return t(UI.layoutStep);
  return t(UI.steps[step]);
}

/** Build the CV as a Word file and save it. The Word library is large, so it is loaded only now. */
async function exportWord(cv: CV): Promise<void> {
  try {
    const { cvDocx } = await import('../../export/docx');
    const file = await cvDocx(cv, roleOf(cv), templateOf(cv), layoutOf(cv), countryOf(cv));
    downloadBlob(file.blob, file.fileName);
  } catch (e) {
    console.error(e);
    alert(t(UI.wordFail));
  }
}

/** The page's HTML for a CV: toolbar, Word dialog, editor and preview. */
function pageHtml(cv: CV): string {
  const role = roleOf(cv);
  const steps = builderSteps(role);
  const index = steps.indexOf(builderStep());
  const doneCount = steps.filter((s) => stepDone(cv, s)).length;
  const previous = steps[index - 1];
  const next = steps[index + 1];

  return `<h1 class="sr-only">${t(UI.nav.builder)}</h1><div class="toolbar no-print">
      <div class="tb-group">
        <select id="ver" aria-label="${esc(t(UI.version))}">${store.list().map((c) =>
          `<option value="${c.id}"${c.id === cv.id ? ' selected' : ''}>${esc(c.label)}</option>`).join('')}</select>
        <button type="button" class="btn btn-icon" popovertarget="vmenu" aria-label="${esc(t(UI.ux.manage))}" title="${esc(t(UI.ux.manage))}">⋯</button>
        <div id="vmenu" popover class="menu">
          <button class="menu-item" data-v="new">${t(UI.newCv)}</button>
          <button class="menu-item" data-v="dup">${t(UI.duplicate)}</button>
          <button class="menu-item" data-v="ren">${t(UI.rename)}</button>
          <hr><button class="menu-item" data-v="backup">${t(UI.backup)}</button>
          <button class="menu-item" data-v="restore">${t(UI.restore)}</button><input type="file" id="restore" accept="application/json,.json" hidden>
          <hr><button class="menu-item danger" data-v="del">${t(UI.del)}</button>
        </div>
        <span class="save-chip" id="saved" aria-live="polite">${t(UI.ux.autosave)}</span>
      </div>
      <div class="tb-group tb-export">
        <button class="btn" id="word">Word</button>
        <button class="btn btn-primary" id="print" title="${esc(t(UI.printHint))}">PDF</button>
      </div>
    </div>
    <dialog id="worddlg"><p>${t(UI.wordTwoCol)}</p><form method="dialog" class="actions">
      <button class="btn" value="cancel">${t(UI.cancel)}</button><button class="btn btn-primary" value="go">${t(UI.wordGo)}</button></form></dialog>
    <div class="builder">
      <div class="editor no-print">
        <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${steps.length}" aria-valuenow="${doneCount}"
          aria-label="${doneCount}/${steps.length} ${esc(t(UI.ux.done))}"><span style="--p:${(doneCount / steps.length) * 100}%"></span></div>
        <nav class="stepper" aria-label="${esc(t(UI.ux.steps))}">${steps.map((s, n) => {
          const done = stepDone(cv, s);
          return `<button type="button" data-step="${s}"${s === builderStep() ? ' aria-current="step"' : ''} class="${done ? 'is-done' : ''}">
            <span class="dot" aria-hidden="true">${done ? '✓' : n + 1}</span>${stepLabel(s)}${done ? `<span class="sr-only"> (${esc(t(UI.ux.done))})</span>` : ''}</button>`;
        }).join('')}</nav>
        <p class="context small"><span>${esc(t(countryOf(cv).name))}</span><span>${esc(t(role.label))}</span><span class="muted">${t(UI.englishOnly)}</span></p>
        <form class="form" autocomplete="off">${stepForm(cv, role)}</form>
        <div class="step-nav">
          ${previous ? `<button type="button" class="btn btn-ghost" data-step="${previous}">← ${stepLabel(previous)}</button>` : '<span></span>'}
          ${next ? `<button type="button" class="btn btn-primary" data-step="${next}">${t(UI.ux.next)}: ${stepLabel(next)} →</button>`
            : `<a class="btn btn-primary" href="#/check">${t(UI.nav.check)} →</a>`}
        </div>
      </div>
      <div class="preview-wrap" id="preview" tabindex="-1"><div class="preview-head no-print"><span>${t(UI.previewTitle)}</span><span id="pc">${pageInfo(cv)}</span></div>
        <div class="sheet" id="sheet">${renderFor(cv)}</div></div>
    </div>
    <button type="button" class="fab no-print" id="fab">${t(UI.ux.showPreview)}</button>`;
}

/** Draw the builder for the active CV and wire every control. */
export function renderBuilder(el: HTMLElement): void {
  listeners?.abort();
  listeners = new AbortController();
  const { signal } = listeners;
  const cv = store.getActive();
  el.innerHTML = pageHtml(cv);

  const form = el.querySelector<HTMLFormElement>('.form')!;
  const sheet = el.querySelector<HTMLElement>('#sheet')!;
  const pageCount = el.querySelector<HTMLElement>('#pc')!;
  const savedChip = el.querySelector<HTMLElement>('#saved')!;
  const versionMenu = el.querySelector<HTMLElement>('#vmenu')!;

  /** Redraw the page, then put focus back on the same control (or on `nextFocus`, if set). */
  const rerender = (): void => {
    const active = document.activeElement as HTMLElement | null;
    const key = nextFocus ?? (active && el.contains(active) ? focusKey(active) : null);
    nextFocus = null;
    renderBuilder(el);
    const back = key ? el.querySelector<HTMLElement>(key) : null;
    if (back) back.focus({ preventScroll: true });
    // The control is gone (e.g. a role card after moving on): land on the step's first field instead of <body>.
    else if (key) el.querySelector<HTMLElement>(FIRST_CONTROL)?.focus({ preventScroll: true });
  };

  /** Save now and redraw: for changes that alter what the form shows. */
  const commit = (): void => { store.save(cv, true); rerender(); };

  // Position the version menu under its button (it is a popover, so it sits in the top layer).
  versionMenu.addEventListener('toggle', (ev) => {
    if ((ev as ToggleEvent).newState !== 'open') return;
    const button = el.querySelector<HTMLElement>('[popovertarget="vmenu"]')!.getBoundingClientRect();
    versionMenu.style.top = `${button.bottom + 6}px`;
    versionMenu.style.left = `${Math.max(8, Math.min(button.left, innerWidth - versionMenu.offsetWidth - 8))}px`;
  });

  /* ---- Typing in a text field: update the CV, save (debounced), refresh the preview ---- */
  let pageCountTimer: number | undefined;
  let lintTimer: number | undefined;
  form.addEventListener('input', (ev) => {
    const input = ev.target as HTMLInputElement | HTMLTextAreaElement;
    const path = input.dataset.f;
    if (!path) return;
    setAtPath(cv, path, input.value);
    store.save(cv);
    sheet.innerHTML = renderFor(cv);
    clearTimeout(pageCountTimer);
    pageCountTimer = window.setTimeout(() => { pageCount.innerHTML = pageInfo(cv); }, PAGE_COUNT_PAUSE_MS);
    // Fields with writing checks (summary, bullets, dates) refresh their panel once typing pauses.
    if (isLintPath(path)) {
      clearTimeout(lintTimer);
      lintTimer = window.setTimeout(() => {
        const panel = el.querySelector<HTMLElement>(`[data-lint-for="${path}"]`);
        if (panel) panel.innerHTML = lintBody(cv, path);
      }, LINT_PAUSE_MS);
    }
    // Replay the "saved" pulse: remove the class, force a reflow, add it back.
    savedChip.textContent = t(UI.ux.autosave);
    savedChip.classList.remove('pulse'); void savedChip.offsetWidth; savedChip.classList.add('pulse');
  });
  form.addEventListener('submit', (ev) => ev.preventDefault()); // Enter in a field must not reload the page

  /* ---- Selects and checkboxes: they change what the form shows, so they commit ---- */
  form.addEventListener('change', (ev) => {
    const control = ev.target as HTMLInputElement;
    if (control.dataset.bool) { setFlagAtPath(cv, control.dataset.bool, control.checked); return commit(); }
    if (control.tagName === 'SELECT' && control.dataset.f) return commit(); // setAtPath already ran on "input"
    if (control.dataset.refOn !== undefined) { cv.referees = { list: [], ...cv.referees, enabled: control.checked }; return commit(); }
    // English level helper
    const english = cv.english ?? (cv.english = { test: '', score: '', tasks: [] });
    if (control.dataset.enReq !== undefined) {
      english.required = control.checked;
      if (!control.checked) { english.test = ''; english.score = ''; } // a score nobody asked for is not shown
      return commit();
    }
    if (control.dataset.en === 'test') { english.test = control.value as typeof english.test; return commit(); }
    if (control.dataset.en === 'score') { english.score = control.value; return commit(); }
    if (control.dataset.en === 'detail') { english.detail = control.value; return commit(); }
  });

  /* ---- Buttons and chips anywhere on the page ---- */
  el.addEventListener('click', (ev) => {
    const clicked = ev.target as HTMLElement;
    const hit = (selector: string): HTMLElement | null => clicked.closest<HTMLElement>(selector);

    // Country and role pickers: both move the builder on to the next step.
    const country = hit('[data-country]');
    if (country) { cv.countryId = country.dataset.country as CV['countryId']; setBuilderStep('role'); return commit(); }
    const role = hit('[data-role]');
    if (role) { cv.roleId = role.dataset.role; setBuilderStep(firstSection(cv)); return commit(); }

    // One-click suggestions.
    const workRights = hit('[data-wr]');
    if (workRights) { cv.profile.rightToWork = workRights.dataset.wr!; return commit(); }
    const title = hit('[data-title]');
    if (title) { cv.experience[Number(title.dataset.title)].title = title.dataset.value!; return commit(); }
    if (hit('[data-en-use]')) { cv.extras.languages = languagesLine(cv, cv.extras.languages); return commit(); }
    const skill = hit('[data-skill]');
    if (skill) { addSkill(cv, skill.dataset.skill!); return commit(); }

    // A fix offered by a writing check (replace a word, convert won, set a field).
    const lintButton = hit('[data-lint-fix],[data-lint-krw],[data-lint-set]');
    if (lintButton) {
      const change = applyLintAction(cv, lintButton);
      if (change) { setAtPath(cv, change.path, change.value); return commit(); }
    }

    // Referees.
    if (hit('[data-ref-add]')) {
      cv.referees = { ...(cv.referees ?? { list: [] }), list: [...(cv.referees?.list ?? []), emptyReferee()] };
      return commit();
    }
    const removeReferee = hit('[data-ref-del]');
    if (removeReferee && cv.referees) {
      if (!confirm(t(UI.confirmRemove))) return;
      nextFocus = '[data-ref-add]';
      cv.referees.list.splice(Number(removeReferee.dataset.refDel), 1);
      return commit();
    }

    // Layout: template (resets the font pair, since each template has its own), accent, font pair.
    const template = hit('[data-tpl]');
    if (template) { cv.layout = { ...layoutOf(cv), templateId: template.dataset.tpl as TemplateId, fontPair: 0 }; return commit(); }
    const accent = hit('[data-accent]');
    if (accent) { cv.layout = { ...layoutOf(cv), accent: accent.dataset.accent as AccentId }; return commit(); }
    const font = hit('[data-font]');
    if (font) { cv.layout = { ...layoutOf(cv), fontPair: Number(font.dataset.font) }; return commit(); }
  }, { signal });

  /* ---- Add, remove and reorder jobs and degrees ---- */
  form.addEventListener('click', (ev) => {
    const button = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-act]');
    if (!button) return;
    const kind = button.dataset.kind as 'experience' | 'education';
    const items: unknown[] = kind === 'experience' ? cv.experience : cv.education;
    const i = Number(button.dataset.i);
    const action = button.dataset.act;

    if (action === 'add') {
      items.push(kind === 'experience' ? emptyExperience() : emptyEducation());
    } else if (action === 'remove') {
      if (!confirm(t(UI.confirmRemove))) return;
      items.splice(i, 1);
      // Focus the Remove button of the entry that took its place, or "Add" if the list is now empty.
      nextFocus = items.length ? `[data-act="remove"][data-kind="${kind}"][data-i="${Math.min(i, items.length - 1)}"]` : `[data-act="add"][data-kind="${kind}"]`;
    } else {
      const direction = action as 'up' | 'down';
      const to = moveEntry(items, i, direction);
      if (to === null) return;
      // Follow the entry that moved. If it reached the end, that arrow is now disabled, so use the other one.
      const atEnd = (direction === 'up' && to === 0) || (direction === 'down' && to === items.length - 1);
      const arrow = atEnd ? (direction === 'up' ? 'down' : 'up') : direction;
      nextFocus = `[data-act="${arrow}"][data-kind="${kind}"][data-i="${to}"]`;
    }
    commit();
  });

  /* ---- Stepper and back / next ---- */
  el.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((button) => button.addEventListener('click', () => {
    const fromBottom = !!button.closest('.step-nav');
    setBuilderStep(button.dataset.step as BuilderStep);
    rerender();
    const current = el.querySelector<HTMLElement>(`.stepper [data-step="${builderStep()}"]`);
    // "Next" at the bottom of a long form: scroll back up to the stepper so the new step starts in view.
    if (fromBottom) el.querySelector('.stepper')?.scrollIntoView({ block: 'start', behavior: motion() });
    current?.scrollIntoView({ inline: 'center', block: 'nearest' }); // the stepper scrolls sideways on phones
    current?.focus({ preventScroll: true });
  }));

  /* ---- CV versions ---- */
  el.querySelector<HTMLSelectElement>('#ver')!.addEventListener('change', (ev) => {
    store.save(cv, true);
    store.setActive((ev.target as HTMLSelectElement).value);
    rerender();
  });
  el.querySelectorAll<HTMLButtonElement>('[data-v]').forEach((button) => button.addEventListener('click', () => {
    store.save(cv, true);
    const action = button.dataset.v;
    if (action === 'restore') { versionMenu.hidePopover(); return el.querySelector<HTMLInputElement>('#restore')!.click(); }
    if (action === 'backup') return downloadText(`queuetips-backup-${new Date().toISOString().slice(0, 10)}.json`, store.backupJSON(), 'application/json');
    if (action === 'new') { store.create(`CV ${store.list().length + 1}`); setBuilderStep('role'); }
    else if (action === 'dup') store.duplicate(cv.id);
    else if (action === 'ren') { const name = prompt(t(UI.renamePrompt), cv.label); if (name) store.rename(cv.id, name); }
    else if (action === 'del') { if (!confirm(t(UI.confirmDelete))) return; store.remove(cv.id); }
    versionMenu.hidePopover?.();
    nextFocus = '#ver';
    rerender();
  }));
  el.querySelector<HTMLInputElement>('#restore')!.addEventListener('change', async (ev) => {
    const file = (ev.target as HTMLInputElement).files?.[0];
    if (!file) return;
    try {
      const count = store.restoreJSON(await file.text());
      alert(`${count} ${t(UI.restored)}`);
      nextFocus = '#ver';
      rerender();
    } catch { alert(t(UI.restoreFail)); }
  });

  /* ---- "Show preview" button on small screens: hidden while the preview is on screen ---- */
  const fab = el.querySelector<HTMLElement>('#fab')!;
  const preview = el.querySelector<HTMLElement>('#preview')!;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { fab.classList.toggle('is-hidden', entry.isIntersecting); }, { threshold: 0.15 }).observe(preview);
  }
  fab.addEventListener('click', () => {
    preview.focus({ preventScroll: true }); // the button hides once the preview is in view: move focus with it
    preview.scrollIntoView({ block: 'start', behavior: motion() });
  });

  /* ---- Export ---- */
  // Two-column templates become one column in Word, so ask first.
  const wordDialog = el.querySelector<HTMLDialogElement>('#worddlg')!;
  wordDialog.addEventListener('close', () => { if (wordDialog.returnValue === 'go') void exportWord(cv); });
  el.querySelector('#word')!.addEventListener('click', () => {
    store.save(cv, true);
    if (templateOf(cv).docx.twoColumn) { wordDialog.returnValue = ''; wordDialog.showModal(); } else void exportWord(cv);
  });
  el.querySelector('#print')!.addEventListener('click', () => { store.save(cv, true); printAs(cv.profile.fullName, 'CV'); });

  /* ---- Focus a field another page asked for (the check page's Fix buttons) ---- */
  const pendingFocus = takePendingFocus();
  if (pendingFocus) {
    const target = el.querySelector<HTMLElement>(pendingFocus) ?? el.querySelector<HTMLElement>(FIRST_CONTROL);
    if (target) requestAnimationFrame(() => { target.focus({ preventScroll: true }); target.scrollIntoView({ block: 'center' }); });
  }
}
