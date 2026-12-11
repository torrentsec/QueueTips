import { IMPORT_FLAGS } from '../content/importFlags';
import { UI } from '../content/ui';
import { esc, t } from '../lib/i18n';
import { parseKoreanCV } from '../lib/parse';
import { getActive, create, save } from '../lib/store';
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
  return out.sort((a, b) => (a.flag.severity === b.flag.severity ? 0 : a.flag.severity === 'remove' ? -1 : 1));
}

export function renderImport(el: HTMLElement): void {
  el.innerHTML = `<h1>${t(UI.importTitle)}</h1><p class="muted">${t(UI.importIntro)}</p>
    <textarea id="paste" class="paste" rows="14" placeholder="${esc(t(UI.pastePh))}"></textarea>
    <div class="actions"><button class="btn btn-primary" id="create">${t(UI.createFromImport)}</button></div>
    <p class="muted small">${t(UI.importNote)}</p>
    <div id="flags"></div>`;
  const ta = el.querySelector<HTMLTextAreaElement>('#paste')!;
  const flagsEl = el.querySelector<HTMLElement>('#flags')!;
  const btn = el.querySelector<HTMLButtonElement>('#create')!;
  ta.value = draft;

  const update = (): void => {
    draft = ta.value;
    btn.disabled = !draft.trim();
    if (!draft.trim()) { flagsEl.innerHTML = ''; return; }
    const m = findMatches(draft);
    flagsEl.innerHTML = `<h2>${t(UI.flagsFound)} (${m.length})</h2>` + (m.length
      ? `<ul class="flags">${m.map(({ flag, excerpt }) => `<li>
          <div class="check-head"><span class="badge badge-${flag.severity}">${t(flag.severity === 'remove' ? UI.sevRemove : UI.sevFix)}</span>
          <strong>${esc(t(flag.title))}</strong></div>
          <blockquote>${esc(excerpt)}</blockquote><p>${esc(t(flag.advice))}</p></li>`).join('')}</ul>`
      : `<p>${t(UI.noFlags)}</p>`);
  };
  ta.addEventListener('input', update);
  btn.addEventListener('click', () => {
    const parsed = parseKoreanCV(ta.value);
    const prev = getActive();
    const cv = create(`${t(UI.importedLabel)} ${new Date().toISOString().slice(0, 10)}`, { ...parsed, countryId: prev.countryId, roleId: prev.roleId });
    save(cv, true);
    draft = '';
    location.hash = '#/builder';
  });
  update();
}
