import { localise } from './spelling';
import { getStandards } from '../content/standards';
import type { CountryStandards } from '../types';
import type { CV, CVContent, CountryProfile, LayoutChoice, RoleProfile, TemplateDef, TemplateId } from '../types';
import { getRole } from '../content/roles';
import { getCountry } from '../content/countries';
import { DEFAULT_LAYOUT, getTemplate } from '../templates';
import { isBlank, renderCV } from '../templates/render';

/** Everything a screen needs about a CV: its role profile, template and layout choice. */
export const roleOf = (cv: CV): RoleProfile => getRole(cv.roleId);
export const countryOf = (cv: CV): CountryProfile => getCountry(cv.countryId);
export const standardsOf = (cv: CV): CountryStandards => getStandards(cv.countryId);
/** Role recommendations first, then any the country adds. */
export const recommendedTemplates = (cv: CV): TemplateId[] =>
  [...new Set([...roleOf(cv).recommendedTemplates, ...(countryOf(cv).recommendedTemplates ?? [])])];
export const layoutOf = (cv: CV): LayoutChoice => ({ ...DEFAULT_LAYOUT, ...cv.layout });
export const templateOf = (cv: CV): TemplateDef => getTemplate(layoutOf(cv).templateId);

/** Content to show: the user's own, or the role's sample if nothing has been written yet. */
export const displayContent = (cv: CV): CVContent => (isBlank(cv) ? localiseDeep(roleOf(cv).sample, countryOf(cv)) : cv);

/** Samples are written in UK English; other countries see them through the spelling + currency transform. */
function localiseDeep<T>(v: T, c: CountryProfile): T {
  if (c.id === 'uk') return v;
  if (typeof v === 'string') return localise(v, c) as T;
  if (Array.isArray(v)) return v.map((x) => localiseDeep(x, c)) as T;
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, localiseDeep(x, c)])) as T;
  return v;
}

/** Render with an explicit template/layout (gallery) or the CV's own (preview). */
export function renderFor(cv: CV, opts: { tpl?: TemplateDef; layout?: LayoutChoice; sampleIfBlank?: boolean } = {}): string {
  const tpl = opts.tpl ?? templateOf(cv);
  const layout = { ...layoutOf(cv), ...opts.layout, templateId: tpl.id };
  return renderCV(opts.sampleIfBlank ? displayContent(cv) : cv, roleOf(cv), tpl, layout, countryOf(cv));
}

/**
 * Printed pages, simulated: render offscreen at the A4 content width (210mm - 36mm margins) and paginate
 * unbreakable blocks (entries, headings + first block, boxes) into 265mm pages (297mm - 32mm margins).
 */
export function estimatePages(cv: CV): number {
  const box = document.createElement('div');
  box.style.cssText = 'position:absolute;left:-9999px;top:0;width:174mm;visibility:hidden;';
  box.innerHTML = renderFor(cv);
  document.body.appendChild(box);
  const mm = box.getBoundingClientRect().width / 174 || 3.78;
  const H = 265 * mm;
  const top0 = box.getBoundingClientRect().top;
  const atoms = [...box.querySelectorAll<HTMLElement>('.cv-head, .cv-band, .cv-impact, .cv-entry, .cv-ref-grid, .cv-sec > p, .cv-sec > ul, .cv-sec > h2, .cl-block')]
    .filter((e) => !e.closest('.cv-side') && !(e.parentElement?.closest('.cv-entry, .cv-band, .cv-impact, .cv-ref-grid')))
    .map((e) => { const r = e.getBoundingClientRect(); return { top: r.top - top0, h: r.height, head: e.tagName === 'H2' }; })
    .sort((a, b) => a.top - b.top);
  const side = box.querySelector<HTMLElement>('.cv-side');
  const sideBottom = side ? side.getBoundingClientRect().bottom - top0 : 0;
  let shift = 0, end = 0;
  atoms.forEach((a, i) => {
    let top = a.top + shift;
    // a heading travels with the next block (break-after: avoid)
    const h = a.head && atoms[i + 1] ? atoms[i + 1].top + atoms[i + 1].h - a.top : a.h;
    const pageEnd = (Math.floor(top / H) + 1) * H;
    if (top + h > pageEnd && h < H) { shift += pageEnd - top; top = pageEnd; }
    end = Math.max(end, top + a.h);
  });
  end = Math.max(end, sideBottom, box.scrollHeight > 0 && !atoms.length ? box.scrollHeight : 0);
  box.remove();
  return Math.max(1, Math.round((end / H) * 10) / 10);
}
