/**
 * Rendering a CV for the screen, and measuring its printed length
 * ==============================================================
 *
 * `renderFor` turns a stored CV into the HTML of its chosen template, filling in the template,
 * layout, role and country from the CV itself (or from explicit choices, for galleries that show
 * one CV in several templates).
 *
 * `estimatePages` answers "how many A4 pages will this print to?" by actually laying the CV out,
 * off-screen, at the printed width, and paginating it the way the print stylesheet does. It needs
 * the browser's layout engine, which is why it lives in the UI layer and not in core/.
 */

import type { CV, LayoutChoice, TemplateDef } from '../types';
import { countryOf, displayContent, isShowable, layoutOf, roleOf } from '../core/cvContext';
import { localiseSample } from '../core/sample';
import { getTemplate } from '../templates';
import { renderCV } from '../templates/render';

/** The template the CV uses (its layout choice, or the default). */
export const templateOf = (cv: CV): TemplateDef => getTemplate(layoutOf(cv).templateId);

/** Options for `renderFor`. */
export interface RenderOptions {
  /** Render in this template instead of the CV's own (template gallery). */
  tpl?: TemplateDef;
  /** Override parts of the layout (accent colour, font pair). */
  layout?: Partial<LayoutChoice>;
  /** Show the role's sample CV while this CV is still blank (live preview on an empty CV). */
  sampleIfBlank?: boolean;
  /** Show the role's sample CV unless this one has a summary and a job title (showcases). */
  sampleIfSparse?: boolean;
}

/** The HTML of a CV in its template. */
export function renderFor(cv: CV, opts: RenderOptions = {}): string {
  const tpl = opts.tpl ?? templateOf(cv);
  const layout = { ...layoutOf(cv), ...opts.layout, templateId: tpl.id };
  const role = roleOf(cv), country = countryOf(cv);
  if (opts.sampleIfSparse && !isShowable(cv)) return renderCV(localiseSample(role.sample, country), role, tpl, layout, country);
  return renderCV(opts.sampleIfBlank ? displayContent(cv) : cv, role, tpl, layout, country);
}

/** A4 is 210 × 297 mm; the print stylesheet uses 18 mm side margins and 16 mm top and bottom margins. */
const PRINT_WIDTH_MM = 210 - 2 * 18;
const PRINT_HEIGHT_MM = 297 - 2 * 16;
/** Blocks the print stylesheet never splits across pages (it uses break-inside: avoid on these). */
const UNBREAKABLE = '.cv-head, .cv-band, .cv-impact, .cv-entry, .cv-ref-grid, .cv-sec > p, .cv-sec > ul, .cv-sec > h2, .cl-block';

/**
 * Estimate the printed length of a CV in pages, to one decimal place (1.4 = one full page and part
 * of a second).
 *
 * Method: render the CV off-screen at the printed content width, collect the blocks that cannot be
 * split, and lay them onto pages of the printed content height. A block that would cross a page
 * boundary moves to the next page (as in print); a heading moves with the block after it.
 */
export function estimatePages(cv: CV): number {
  const box = document.createElement('div');
  box.style.cssText = `position:absolute;left:-9999px;top:0;width:${PRINT_WIDTH_MM}mm;visibility:hidden;`;
  box.innerHTML = renderFor(cv);
  document.body.appendChild(box);

  // Convert millimetres to CSS pixels using the rendered width (≈3.78 px/mm at 96 dpi).
  const pxPerMm = box.getBoundingClientRect().width / PRINT_WIDTH_MM || 3.78;
  const pageHeight = PRINT_HEIGHT_MM * pxPerMm;
  const top0 = box.getBoundingClientRect().top;

  // Top-level unbreakable blocks in reading order. Sidebar content is laid out separately (it runs
  // alongside the main column), and blocks nested inside another unbreakable block are skipped.
  const blocks = [...box.querySelectorAll<HTMLElement>(UNBREAKABLE)]
    .filter((e) => !e.closest('.cv-side') && !e.parentElement?.closest('.cv-entry, .cv-band, .cv-impact, .cv-ref-grid'))
    .map((e) => {
      const r = e.getBoundingClientRect();
      return { top: r.top - top0, height: r.height, isHeading: e.tagName === 'H2' };
    })
    .sort((a, b) => a.top - b.top);
  const side = box.querySelector<HTMLElement>('.cv-side');
  const sideBottom = side ? side.getBoundingClientRect().bottom - top0 : 0;

  let pushedDown = 0; // total space added by moving blocks to the next page
  let end = 0; // bottom of the last block, after pagination
  blocks.forEach((block, i) => {
    let top = block.top + pushedDown;
    // A heading must stay with the block after it, so treat them as one unit.
    const next = blocks[i + 1];
    const unit = block.isHeading && next ? next.top + next.height - block.top : block.height;
    const pageEnd = (Math.floor(top / pageHeight) + 1) * pageHeight;
    if (top + unit > pageEnd && unit < pageHeight) {
      pushedDown += pageEnd - top;
      top = pageEnd;
    }
    end = Math.max(end, top + block.height);
  });
  end = Math.max(end, sideBottom, !blocks.length ? box.scrollHeight : 0);
  box.remove();
  return Math.max(1, Math.round((end / pageHeight) * 10) / 10);
}

/** Things that count as a word on the printed CV: words, numbers, and amounts such as "£1.2m" or "30%". */
const WORD = /[\p{L}\p{N}£$€%][\p{L}\p{N}'’.,%-]*/gu;

/** Words on the printed CV, counted from the rendered preview so headings and labels count too. */
export function countWords(cv: CV): number {
  return (renderFor(cv).replace(/<[^>]+>/g, ' ').match(WORD) ?? []).length;
}
