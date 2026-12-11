/**
 * Import a Korean CV (#/import)
 * =============================
 *
 * People upload their Korean CV (PDF, Word .docx or Hangul .hwpx) or paste its text. The page
 * shows a review of what will happen, and "Create" turns it into a new English CV version.
 *
 * Flow:
 *   1. A file is read on the device (services/cvFile.ts) and its text goes into the paste box.
 *      Nothing is uploaded anywhere: "upload" here only means choosing a file.
 *   2. Whenever the text changes, the review re-runs after a short pause (core/importReview.ts):
 *      what was converted, what was left out on purpose, and what needs a person.
 *   3. "Create" saves the parsed CV as a new version, keeping the current country and role,
 *      and opens the builder.
 */

import { UI } from '../content/ui';
import { esc } from '../core/html';
import { t } from '../services/i18n';
import { getActive, create, save } from '../services/store';
import { ACCEPTED_FILES } from '../core/files';
import { readCvFile } from '../services/cvFile';
import { reviewImport, EXCERPT_LENGTH, type FlagMatch } from '../core/importReview';
import { convertKoreanCV } from '../core/parse';

/** The text in the paste box. Module-level so it survives a language switch (which redraws the page). */
let draft = '';

/** Wait this long after the last keystroke before re-running the review. */
const TYPING_PAUSE_MS = 300;

/** At most this many unplaced sections (awards, projects…) are quoted in the review. */
const MANUAL_SHOWN = 12;

/** A collapsible review section with a count in its heading. */
const section = (title: string, count: number, body: string, open = true): string =>
  `<details class="imp"${open ? ' open' : ''}><summary><h2>${title} <span class="count">${count}</span></h2></summary>${body}</details>`;

/** One flag as a list item: a badge, its title, the matching line and the advice. */
const flagItem = ({ flag, excerpt }: FlagMatch, badge: 'remove' | 'fix'): string =>
  `<li><div class="check-head"><span class="badge badge-${badge}">${t(badge === 'remove' ? UI.sevRemove : UI.sevFix)}</span><strong>${esc(t(flag.title))}</strong></div>
      <blockquote>${esc(excerpt)}</blockquote><p class="small">${esc(t(flag.advice))}</p></li>`;

/** The whole review for some text, as HTML: a summary line and three sections. */
function reviewHtml(text: string): string {
  const { cv, report, removed, fixes } = reviewImport(text);

  // 1. Left out: personal details the flags found, plus anything the parser skipped.
  const leftCount = removed.length + report.left.length;
  const left = `<p class="small muted">${t(UI.imp.leftNote)}</p><ul class="flags">${removed.map((m) => flagItem(m, 'remove')).join('')}
    ${report.left.map((l) => `<li><div class="check-head"><span class="badge badge-remove">${t(UI.sevRemove)}</span><strong>${esc(t(l.what))}</strong></div><blockquote>${esc(l.excerpt.slice(0, EXCERPT_LENGTH))}</blockquote></li>`).join('')}</ul>`;

  // 2. Converted: a Korean → English table (job titles, dates, degrees…).
  const converted = report.converted.length
    ? `<table class="diff imp-conv"><thead><tr><th>${t(UI.imp.korean)}</th><th>${t(UI.imp.english)}</th></tr></thead><tbody>
      ${report.converted.map((c) => `<tr><td>${esc(c.from)}</td><td>${esc(c.to)}</td></tr>`).join('')}</tbody></table>
      <p class="small muted">${t(UI.imp.convNote)}</p>`
    : `<p class="muted">${t(UI.imp.noConv)}</p>`;

  // 3. To do: the parser's to-do list, sections it could not place, and flags that need rewording.
  const todoCount = report.todo.length + fixes.length + (report.manual.length ? 1 : 0);
  const todo = `<ul class="flags">${report.todo.map((x) => `<li><p>${esc(t(x))}</p></li>`).join('')}
    ${report.manual.length ? `<li><div class="check-head"><span class="badge badge-fix">${t(UI.sevFix)}</span><strong>${t(UI.imp.manual)}</strong></div>${report.manual.slice(0, MANUAL_SHOWN).map((m) => `<blockquote>${esc(m)}</blockquote>`).join('')}</li>` : ''}
    ${fixes.map((m) => flagItem(m, 'fix')).join('')}</ul>`;

  const summary = `<p class="imp-sum">${t(UI.imp.found).replace('{jobs}', String(cv.experience?.length ?? 0)).replace('{edu}', String(cv.education?.length ?? 0))}</p>`;
  return summary
    + section(t(UI.imp.left), leftCount, left, leftCount > 0)
    + section(t(UI.imp.converted), report.converted.length, converted)
    + section(t(UI.imp.todo), todoCount, todo);
}

/** Draw the import page: a file drop zone, the paste box, the live review and the Create button. */
export function renderImport(el: HTMLElement): void {
  el.innerHTML = `<h1>${t(UI.importTitle)}</h1><p class="muted">${t(UI.importIntro)}</p>
    <div class="drop" id="drop">
      <p class="drop-title"><strong>${t(UI.imp.upload)}</strong></p>
      <p class="small muted">${t(UI.imp.uploadHint)}</p>
      <label class="btn"><input type="file" id="file" class="sr-only" accept="${ACCEPTED_FILES}">${t(UI.imp.choose)}</label>
      <p id="file-status" class="small" role="status"></p>
    </div>
    <label class="field"><span>${t(UI.imp.paste)} <span class="muted">· ${t(UI.imp.or)}</span></span><textarea id="paste" class="paste" rows="12" placeholder="${esc(t(UI.pastePh))}"></textarea></label>
    <p class="muted small">${t(UI.privacy)}</p>
    <div id="flags" aria-live="off"></div>
    <div class="actions"><button class="btn btn-primary" id="create">${t(UI.createFromImport)}</button></div>
    <p class="muted small">${t(UI.importNote)}</p>`;

  const pasteBox = el.querySelector<HTMLTextAreaElement>('#paste')!;
  const reviewEl = el.querySelector<HTMLElement>('#flags')!;
  const createButton = el.querySelector<HTMLButtonElement>('#create')!;
  const dropZone = el.querySelector<HTMLElement>('#drop')!;
  const fileInput = el.querySelector<HTMLInputElement>('#file')!;
  const fileStatus = el.querySelector<HTMLElement>('#file-status')!;
  pasteBox.value = draft;

  /** Re-run the review for the current text; Create is only enabled when there is text. */
  const update = (): void => {
    draft = pasteBox.value;
    createButton.disabled = !draft.trim();
    reviewEl.innerHTML = draft.trim() ? reviewHtml(draft) : '';
  };
  let timer: number | undefined;
  pasteBox.addEventListener('input', () => { clearTimeout(timer); timer = window.setTimeout(update, TYPING_PAUSE_MS); });

  /** Read a chosen or dropped file into the paste box, reporting progress and problems in the status line. */
  const load = async (file: File): Promise<void> => {
    fileStatus.classList.remove('bad');
    fileStatus.textContent = t(UI.imp.reading).replace('{name}', file.name);
    const result = await readCvFile(file);
    if (!result.ok) {
      // Each problem (scanned PDF, old .doc, password…) has its own message saying what to do instead.
      fileStatus.classList.add('bad');
      fileStatus.textContent = t(UI.imp.err[result.reason]);
      return;
    }
    // Ask before replacing text already in the box, and only once the file has been read,
    // so people are never asked about a file that turns out to be unreadable.
    if (pasteBox.value.trim() && pasteBox.value.trim() !== result.text.trim() && !confirm(t(UI.imp.replace))) { fileStatus.textContent = ''; return; }
    pasteBox.value = result.text;
    update();
    fileStatus.textContent = (result.pages ? t(UI.imp.readPages).replace('{pages}', String(result.pages)) : t(UI.imp.read)).replace('{name}', file.name);
  };

  fileInput.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    fileInput.value = ''; // so choosing the same file again still fires "change"
    if (file) void load(file);
  });

  // Drag and drop onto the zone. "dragover" must be cancelled for "drop" to fire.
  dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('over'); });
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('over'));
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('over');
    const file = e.dataTransfer?.files[0];
    if (file) void load(file);
  });

  // Create: a new CV version named "Imported <date>", keeping the current country and role.
  createButton.addEventListener('click', () => {
    const { cv: parsed } = convertKoreanCV(pasteBox.value);
    const current = getActive();
    const cv = create(`${t(UI.importedLabel)} ${new Date().toISOString().slice(0, 10)}`, { ...parsed, countryId: current.countryId, roleId: current.roleId });
    save(cv, true);
    draft = '';
    location.hash = '#/builder';
  });
  update();
}
