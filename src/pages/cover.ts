import { printAs } from '../services/print';
import { downloadBlob } from '../services/download';
import { UI } from '../content/ui';
import { coverPrompts } from '../content/toolkit';
import { esc } from '../ui/html';
import { t } from '../services/i18n';
import { countryOf, layoutOf, roleOf } from '../core/cvContext';
import { templateOf } from '../ui/cvPreview';
import * as store from '../services/store';
import { renderCover } from '../templates/render';
import type { CV, CoverLetter } from '../types';
import { copyBlock, wireCopy } from '../ui/copyBlock';

const EMPTY: CoverLetter = { recipientName: '', company: '', jobTitle: '', ad: '', opening: '', body: '', closing: '' };
/** Greeting/sign-off from country conventions (kept here so the PDF view does not load the docx chunk). */
function lines(cover: CoverLetter, cv: CV) {
  const cl = countryOf(cv).coverLetter;
  const known = !!cover.recipientName.trim();
  return {
    greeting: known ? cl.greeting.replace(/\[[^\]]*\](\s*\[[^\]]*\])?/, cover.recipientName.trim()) : cl.greetingUnknown,
    signOff: known ? cl.signOff : cl.signOffUnknown,
    recipient: [cover.recipientName, cover.company].map((x) => x.trim()).filter(Boolean),
  };
}
const preview = (cv: CV, cover: CoverLetter): string =>
  renderCover(cv, cover, roleOf(cv), templateOf(cv), layoutOf(cv), countryOf(cv), lines(cover, cv));
const words = (c: CoverLetter): number => `${c.opening} ${c.body} ${c.closing}`.split(/\s+/).filter(Boolean).length;

export function renderCoverPage(el: HTMLElement): void {
  const cv = store.getActive();
  const cover = (cv.cover ??= { ...EMPTY });
  const country = countryOf(cv);
  const cl = country.coverLetter;
  const f = (k: keyof CoverLetter, label: typeof UI.company, rows = 0): string => rows
    ? `<label class="field"><span>${t(label)}</span><textarea data-c="${k}" rows="${rows}">${esc(cover[k])}</textarea></label>`
    : `<label class="field"><span>${t(label)}</span><input data-c="${k}" value="${esc(cover[k])}"></label>`;
  el.innerHTML = `<div class="no-print"><h1>${t(UI.coverTitle)}</h1><p class="muted">${t(UI.coverIntro)}</p>
      <p class="small">${t(UI.activeCv)}: <strong>${esc(cv.label)}</strong> · ${esc(t(country.name))} · <a href="#/builder">${t(UI.editCv)}</a></p>
      <div class="toolbar"><button class="btn" id="word">${t(UI.downloadWord)}</button><button class="btn btn-primary" id="print">${t(UI.download)}</button></div></div>
    <div class="builder"><div class="editor no-print">
      <div class="tip"><h4>${t(UI.structureH)} (${t(UI.maxWords)} ${cl.maxWords} ${t(UI.words)})</h4><ol>${cl.structure.map((s) => `<li>${esc(t(s))}</li>`).join('')}</ol><p class="small">${esc(t(cl.notes))}</p></div>
      <form class="form" autocomplete="off"><div class="grid2">${f('recipientName', UI.recipient)}${f('company', UI.company)}</div>
        ${f('jobTitle', UI.applyingFor)}${f('opening', UI.opening, 3)}${f('body', UI.body, 8)}${f('closing', UI.closing, 3)}
        <p class="small" id="wc"></p>${f('ad', UI.adPaste, 6)}</form>
      <h2>${t(UI.tailoring)}</h2><div id="tp"></div></div>
      <div class="preview-wrap"><div class="sheet" id="sheet">${preview(cv, cover)}</div></div></div>`;
  const sheet = el.querySelector<HTMLElement>('#sheet')!;
  const wc = el.querySelector<HTMLElement>('#wc')!;
  const tp = el.querySelector<HTMLElement>('#tp')!;
  const refresh = (): void => {
    const n = words(cover);
    wc.textContent = `${n} / ${cl.maxWords} ${t(UI.words)}`; wc.className = n > cl.maxWords ? 'small bad' : 'small';
    tp.innerHTML = coverPrompts(cv, roleOf(cv), country, cover.ad).map((p) => `<h3>${t(p.title)}</h3>${copyBlock(p.text, 5)}`).join('');
  };
  refresh();
  wireCopy(tp);
  el.querySelector('.form')!.addEventListener('input', (ev) => {
    const x = ev.target as HTMLInputElement;
    if (!x.dataset.c) return;
    cover[x.dataset.c as keyof CoverLetter] = x.value;
    store.save(cv);
    sheet.innerHTML = preview(cv, cover);
    refresh();
  });
  el.querySelector('#print')!.addEventListener('click', () => { store.save(cv, true); printAs(cv.profile.fullName, 'Cover-Letter'); });
  el.querySelector('#word')!.addEventListener('click', async () => {
    store.save(cv, true);
    try {
      const { coverDocx } = await import('../export/docx'); // loaded only when needed (large)
      const file = await coverDocx(cv, cover, templateOf(cv), layoutOf(cv), countryOf(cv));
      downloadBlob(file.blob, file.fileName);
    } catch (e) {
      console.error(e);
      alert(t(UI.wordFail));
    }
  });
}
