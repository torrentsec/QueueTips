import { IMPORT_FLAGS } from '../content/importFlags';
import { UI } from '../content/ui';
import { esc } from '../ui/html';
import { t } from '../services/i18n';
import { convertKoreanCV } from '../core/parse';
import { getActive, create, save } from '../services/store';
import { ACCEPTED_FILES, readCvFile } from '../core/files';
import type { ImportFlag } from '../types';

let draft = ''; // keep pasted text across language switches

function findMatches(text: string): { flag: ImportFlag; excerpt: string }[] {
  const lines = text.split(/\r?\n/);
  const out: { flag: ImportFlag; excerpt: string }[] = [];
  for (const flag of IMPORT_FLAGS) {
    const re = new RegExp(flag.pattern.source, flag.pattern.flags.replace('g', ''));
    const line = lines.find((l) => re.test(l));
    if (line !== undefined) out.push({ flag, excerpt: line.trim().slice(0, 140) });
  }
  return out;
}

const section = (title: string, n: number, body: string, open = true): string =>
  `<details class="imp"${open ? ' open' : ''}><summary><h2>${title} <span class="count">${n}</span></h2></summary>${body}</details>`;

function review(text: string): string {
  const { cv, report } = convertKoreanCV(text);
  const flags = findMatches(text);
  const removed = flags.filter((f) => f.flag.severity === 'remove');
  const fixes = flags.filter((f) => f.flag.severity === 'fix' && f.flag.id !== 'toeic' && !(f.flag.id === 'duty-list' && report.koreanBullets));
  const nLeft = removed.length + report.left.length;
  const left = `<p class="small muted">${t(UI.imp.leftNote)}</p><ul class="flags">${removed.map(({ flag, excerpt }) =>
    `<li><div class="check-head"><span class="badge badge-remove">${t(UI.sevRemove)}</span><strong>${esc(t(flag.title))}</strong></div>
      <blockquote>${esc(excerpt)}</blockquote><p class="small">${esc(t(flag.advice))}</p></li>`).join('')}
    ${report.left.map((l) => `<li><div class="check-head"><span class="badge badge-remove">${t(UI.sevRemove)}</span><strong>${esc(t(l.what))}</strong></div><blockquote>${esc(l.excerpt.slice(0, 140))}</blockquote></li>`).join('')}</ul>`;
  const conv = report.converted.length ? `<table class="diff imp-conv"><thead><tr><th>${t(UI.imp.korean)}</th><th>${t(UI.imp.english)}</th></tr></thead><tbody>
      ${report.converted.map((c) => `<tr><td>${esc(c.from)}</td><td>${esc(c.to)}</td></tr>`).join('')}</tbody></table>
      <p class="small muted">${t(UI.imp.convNote)}</p>` : `<p class="muted">${t(UI.imp.noConv)}</p>`;
  const todo = `<ul class="flags">${report.todo.map((x) => `<li><p>${esc(t(x))}</p></li>`).join('')}
    ${report.manual.length ? `<li><div class="check-head"><span class="badge badge-fix">${t(UI.sevFix)}</span><strong>${t(UI.imp.manual)}</strong></div>${report.manual.slice(0, 12).map((m) => `<blockquote>${esc(m)}</blockquote>`).join('')}</li>` : ''}
    ${fixes.map(({ flag, excerpt }) => `<li><div class="check-head"><span class="badge badge-fix">${t(UI.sevFix)}</span><strong>${esc(t(flag.title))}</strong></div>
      <blockquote>${esc(excerpt)}</blockquote><p class="small">${esc(t(flag.advice))}</p></li>`).join('')}</ul>`;
  const found = `<p class="imp-sum">${t(UI.imp.found).replace('{jobs}', String(cv.experience?.length ?? 0)).replace('{edu}', String(cv.education?.length ?? 0))}</p>`;
  return found + section(t(UI.imp.left), nLeft, left, nLeft > 0) + section(t(UI.imp.converted), report.converted.length, conv)
    + section(t(UI.imp.todo), report.todo.length + fixes.length + (report.manual.length ? 1 : 0), todo);
}

/**
 * Render the import page: a file drop zone, the paste box, the live review and the create button.
 *
 * Flow: a file (or pasted text) fills the paste box → the review re-runs 300 ms after the last
 * change → "Create" converts the text into a new CV version and opens the builder.
 */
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
  const ta = el.querySelector<HTMLTextAreaElement>('#paste')!;
  const flagsEl = el.querySelector<HTMLElement>('#flags')!;
  const btn = el.querySelector<HTMLButtonElement>('#create')!;
  const drop = el.querySelector<HTMLElement>('#drop')!;
  const fileInput = el.querySelector<HTMLInputElement>('#file')!;
  const fileStatus = el.querySelector<HTMLElement>('#file-status')!;
  ta.value = draft;

  /** Re-run the review for the current text. */
  let timer: number | undefined;
  const update = (): void => {
    draft = ta.value;
    btn.disabled = !draft.trim();
    flagsEl.innerHTML = draft.trim() ? review(draft) : '';
  };
  ta.addEventListener('input', () => { clearTimeout(timer); timer = window.setTimeout(update, 300); });

  /** Read a chosen or dropped file into the paste box, reporting progress and problems in the status line. */
  const load = async (file: File): Promise<void> => {
    fileStatus.classList.remove('bad');
    fileStatus.textContent = t(UI.imp.reading).replace('{name}', file.name);
    const result = await readCvFile(file);
    if (!result.ok) {
      fileStatus.classList.add('bad');
      fileStatus.textContent = t(UI.imp.err[result.reason]);
      return;
    }
    // Ask before replacing text the user already typed or pasted (only once the file has been read).
    if (ta.value.trim() && ta.value.trim() !== result.text.trim() && !confirm(t(UI.imp.replace))) { fileStatus.textContent = ''; return; }
    ta.value = result.text;
    update();
    fileStatus.textContent = (result.pages ? t(UI.imp.readPages).replace('{pages}', String(result.pages)) : t(UI.imp.read)).replace('{name}', file.name);
  };
  fileInput.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    fileInput.value = ''; // so choosing the same file again still fires "change"
    if (file) void load(file);
  });

  // Drag and drop onto the zone. "dragover" must be cancelled for "drop" to fire.
  drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('over'); });
  drop.addEventListener('dragleave', () => drop.classList.remove('over'));
  drop.addEventListener('drop', (e) => {
    e.preventDefault();
    drop.classList.remove('over');
    const file = e.dataTransfer?.files[0];
    if (file) void load(file);
  });

  btn.addEventListener('click', () => {
    const { cv: parsed } = convertKoreanCV(ta.value);
    const prev = getActive();
    const cv = create(`${t(UI.importedLabel)} ${new Date().toISOString().slice(0, 10)}`, { ...parsed, countryId: prev.countryId, roleId: prev.roleId });
    save(cv, true);
    draft = '';
    location.hash = '#/builder';
  });
  update();
}
