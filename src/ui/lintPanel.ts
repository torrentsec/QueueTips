/** Inline native-language lint under Builder fields: highlighted line, message, one-tap rewrites. */
import type { CV, LintContext, LintIssue } from '../types';
import { esc } from '../core/html';
import { t } from '../services/i18n';
import { lint, applyRewrite, normaliseDate, convertKRW } from '../core/lint';
import { countryOf, standardsOf } from '../core/cvContext';
import { NATIVE_UI, isCurrent } from '../content/native';
import { isNorthAmerican } from '../core/money';
import { UI } from '../content/ui';

/** Paths that get a lint panel. */
export const isLintPath = (p: string): boolean => /^(profile\.summary|experience\.\d+\.(bullets|start|end)|education\.\d+\.(start|end))$/.test(p);

function lines(cv: CV, path: string): { texts: string[]; ctx: LintContext } {
  const country = countryOf(cv), standards = standardsOf(cv);
  const m = /^experience\.(\d+)\.bullets$/.exec(path);
  if (m) {
    const e = cv.experience[Number(m[1])];
    const texts = e.bullets.map((x) => x.trim()).filter(Boolean);
    return { texts, ctx: { country, standards, field: 'bullet', current: isCurrent(e) } };
  }
  return { texts: [cv.profile.summary], ctx: { country, standards, field: 'profile' } };
}

const issuesFor = (texts: string[], ctx: LintContext, i: number): LintIssue[] =>
  lint(texts[i], { ...ctx, siblings: texts.filter((_, j) => j !== i) });

function mark(text: string, issues: LintIssue[]): string {
  let out = '', at = 0;
  for (const i of issues) { out += esc(text.slice(at, i.start)) + `<mark>${esc(text.slice(i.start, i.end)) || '&nbsp;'}</mark>`; at = i.end; }
  return out + esc(text.slice(at));
}

/** HTML for the panel under a field. */
export function lintPanel(cv: CV, path: string): string {
  return `<div class="lint" data-lint-for="${path}">${lintBody(cv, path)}</div>`;
}

/** The inside of a field's writing-check panel: date format advice for dates, otherwise the lint issues with one-click fixes. */
export function lintBody(cv: CV, path: string): string {
  const val = valueAt(cv, path);
  if (/\.(start|end)$/.test(path)) {
    const d = normaliseDate(val);
    return d && d !== val.trim() && standardsOf(cv).rules.some((r) => r.id === 'date-format')
      ? `<p class="small">${t(NATIVE_UI.dateFix)} <button type="button" class="chip" data-lint-set="${path}" data-value="${esc(d)}">${esc(d)}</button></p>` : '';
  }
  const { texts, ctx } = lines(cv, path);
  const cur = standardsOf(cv).currency;
  const rows: string[] = [];
  texts.forEach((text, li) => {
    const issues = issuesFor(texts, ctx, li);
    const krw = standardsOf(cv).rules.some((r) => r.id === 'currency') || /₩|원|억/.test(text) ? convertKRW(text, cur.krwPerUnit, cur.symbol, isNorthAmerican(cv.countryId ?? 'uk')) : null;
    if (!issues.length && !krw) return;
    const bm = /^experience\.(\d+)\.bullets$/.exec(path);
    const k = bm ? cv.experience[Number(bm[1])].bullets.findIndex((x) => x.trim() === text) : -1;
    const guide = bm && k >= 0 && issues.some((is) => is.rule === 'quantify' || /[가-힣]/.test(text))
      ? ` <a class="small" href="#/rewrite/${bm[1]}.${k}">${t(UI.rw.link)} →</a>` : '';
    rows.push(`<li><p class="lint-line">${mark(text, issues)}</p>${guide}${issues.map((is, k) => `<p class="small"><span class="badge badge-fail">${esc(is.rule)}</span> ${esc(t(is.message))}
      ${is.rewrites.map((r, c) => `<button type="button" class="chip" data-lint-fix="${path}|${li}|${k}|${c}">${r ? esc(r.trim()) : '✕'}</button>`).join('')}</p>`).join('')}
      ${krw ? `<p class="small">${t(NATIVE_UI.krwFix)}: <button type="button" class="chip" data-lint-krw="${path}|${li}">${esc(krw.match)} → ${esc(krw.replacement)}</button> <span class="muted">${t(NATIVE_UI.approx)}</span></p>` : ''}</li>`);
  });
  if (!texts.some((x) => x.trim())) return '';
  return `<details class="lint-box"${rows.length ? ' open' : ''}><summary>${t(NATIVE_UI.lintH)} · ${rows.length ? `<strong>${rows.length}</strong>` : '✓'}</summary>
    ${rows.length ? `<ul>${rows.join('')}</ul>` : `<p class="muted small">${t(NATIVE_UI.lintClean)}</p>`}</details>`;
}

function valueAt(cv: CV, path: string): string {
  let o: unknown = cv;
  for (const k of path.split('.')) o = (o as Record<string, unknown>)?.[k];
  return Array.isArray(o) ? o.join('\n') : String(o ?? '');
}

/** Apply a fix button. Returns the new field value and the path, or null. */
export function applyLintAction(cv: CV, el: HTMLElement): { path: string; value: string } | null {
  if (el.dataset.lintSet) return { path: el.dataset.lintSet, value: el.dataset.value ?? '' };
  const spec = el.dataset.lintFix ?? el.dataset.lintKrw;
  if (!spec) return null;
  const [path, liS, kS, cS] = spec.split('|');
  const { texts, ctx } = lines(cv, path);
  const li = Number(liS);
  let next = texts[li];
  if (el.dataset.lintFix) {
    const issue = issuesFor(texts, ctx, li)[Number(kS)];
    if (!issue) return null;
    next = applyRewrite(next, issue, Number(cS));
  } else {
    const cur = standardsOf(cv).currency;
    const k = convertKRW(next, cur.krwPerUnit, cur.symbol, isNorthAmerican(cv.countryId ?? 'uk'));
    if (!k) return null;
    next = next.replace(k.match, k.replacement).replace(/\s{2,}/g, ' ');
  }
  texts[li] = next;
  return { path, value: texts.join('\n') };
}
