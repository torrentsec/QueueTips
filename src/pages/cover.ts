/**
 * Cover letter (#/cover)
 * ======================
 *
 * A form on the left (reader, company, job, and the three parts of the letter) and a live
 * preview on the right, styled with the CV's template so the two match. Below the form are
 * AI prompts that tailor the letter to a pasted job advert.
 *
 * The letter is saved on the CV (cv.cover). The greeting and sign-off follow the target
 * country's conventions (core/coverLetter.ts). It can be saved as PDF (the browser's print
 * dialog) or as a Word file.
 */

import { printAs } from '../services/print';
import { downloadBlob } from '../services/download';
import * as store from '../services/store';
import { t } from '../services/i18n';
import { UI } from '../content/ui';
import { coverPrompts } from '../content/toolkit';
import { esc } from '../core/html';
import { templateOf } from '../ui/cvPreview';
import { copyBlock, wireCopy } from '../ui/copyBlock';
import { countryOf, layoutOf, roleOf } from '../core/cvContext';
import { EMPTY_COVER, coverWordCount } from '../core/coverLetter';
import { renderCover } from '../templates/render';
import type { Bi, CV, CoverLetter } from '../types';

/** The letter as it will print, in the CV's template. */
const preview = (cv: CV, cover: CoverLetter): string =>
  renderCover(cv, cover, roleOf(cv), templateOf(cv), layoutOf(cv), countryOf(cv));

/** Draw the cover letter page for the active CV. */
export function renderCoverPage(el: HTMLElement): void {
  const cv = store.getActive();
  const cover = (cv.cover ??= { ...EMPTY_COVER }); // first visit: start a blank letter on this CV
  const country = countryOf(cv);
  const rules = country.coverLetter;

  /** One labelled form field bound to a cover letter property: an input, or a textarea when `rows` is given. */
  const field = (key: keyof CoverLetter, label: Bi, rows = 0): string => rows
    ? `<label class="field"><span>${t(label)}</span><textarea data-c="${key}" rows="${rows}">${esc(cover[key])}</textarea></label>`
    : `<label class="field"><span>${t(label)}</span><input data-c="${key}" value="${esc(cover[key])}"></label>`;

  el.innerHTML = `<div class="no-print"><h1>${t(UI.coverTitle)}</h1><p class="muted">${t(UI.coverIntro)}</p>
      <p class="small">${t(UI.activeCv)}: <strong>${esc(cv.label)}</strong> · ${esc(t(country.name))} · <a href="#/builder">${t(UI.editCv)}</a></p>
      <div class="toolbar"><button class="btn" id="word">${t(UI.downloadWord)}</button><button class="btn btn-primary" id="print">${t(UI.download)}</button></div></div>
    <div class="builder"><div class="editor no-print">
      <div class="tip"><h4>${t(UI.structureH)} (${t(UI.maxWords)} ${rules.maxWords} ${t(UI.words)})</h4><ol>${rules.structure.map((s) => `<li>${esc(t(s))}</li>`).join('')}</ol><p class="small">${esc(t(rules.notes))}</p></div>
      <form class="form" autocomplete="off"><div class="grid2">${field('recipientName', UI.recipient)}${field('company', UI.company)}</div>
        ${field('jobTitle', UI.applyingFor)}${field('opening', UI.opening, 3)}${field('body', UI.body, 8)}${field('closing', UI.closing, 3)}
        <p class="small" id="wc"></p>${field('ad', UI.adPaste, 6)}</form>
      <h2>${t(UI.tailoring)}</h2><div id="tp"></div></div>
      <div class="preview-wrap"><div class="sheet" id="sheet">${preview(cv, cover)}</div></div></div>`;

  const sheet = el.querySelector<HTMLElement>('#sheet')!;
  const wordCount = el.querySelector<HTMLElement>('#wc')!;
  const tailoringPrompts = el.querySelector<HTMLElement>('#tp')!;

  /** Update the word count (red when over the country's limit) and the advert-based prompts. */
  const refresh = (): void => {
    const n = coverWordCount(cover);
    wordCount.textContent = `${n} / ${rules.maxWords} ${t(UI.words)}`;
    wordCount.className = n > rules.maxWords ? 'small bad' : 'small';
    tailoringPrompts.innerHTML = coverPrompts(cv, roleOf(cv), country, cover.ad).map((p) => `<h3>${t(p.title)}</h3>${copyBlock(p.text, 5)}`).join('');
  };
  refresh();
  wireCopy(tailoringPrompts); // delegated, so it keeps working after refresh() replaces the prompts

  // Any edit: store it on the letter, save (debounced), and redraw the preview and counts.
  el.querySelector('.form')!.addEventListener('input', (ev) => {
    const input = ev.target as HTMLInputElement;
    if (!input.dataset.c) return;
    cover[input.dataset.c as keyof CoverLetter] = input.value;
    store.save(cv);
    sheet.innerHTML = preview(cv, cover);
    refresh();
  });

  el.querySelector('#print')!.addEventListener('click', () => { store.save(cv, true); printAs(cv.profile.fullName, 'Cover-Letter'); });

  // Word export: the Word library is large, so it is loaded only when someone asks for a Word file.
  el.querySelector('#word')!.addEventListener('click', async () => {
    store.save(cv, true);
    try {
      const { coverDocx } = await import('../export/docx');
      const file = await coverDocx(cv, cover, templateOf(cv), layoutOf(cv), countryOf(cv));
      downloadBlob(file.blob, file.fileName);
    } catch (e) {
      console.error(e);
      alert(t(UI.wordFail));
    }
  });
}
