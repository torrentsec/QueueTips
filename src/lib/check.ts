import type { CV, CheckResult, CheckRule } from '../types';
import { CHECK_RULES } from '../content/checker';
import { renderCV } from '../pages/preview';

/** Estimate printed A4 pages by rendering the CV offscreen at print width. */
export function estimatePages(cv: CV): number {
  const box = document.createElement('div');
  box.className = 'sheet sheet-measure';
  box.style.cssText = 'position:absolute;left:-9999px;top:0;width:210mm;visibility:hidden;';
  box.innerHTML = renderCV(cv);
  document.body.appendChild(box);
  const mm = box.getBoundingClientRect().width / 210 || 3.78;
  const pages = box.scrollHeight / (297 * mm);
  box.remove();
  return Math.max(1, Math.round(pages * 10) / 10);
}

export interface CheckOutcome { rule: CheckRule; result: CheckResult }

export function runChecks(cv: CV): { score: number; total: number; pages: number; results: CheckOutcome[] } {
  const pages = estimatePages(cv);
  const results = CHECK_RULES.map((rule) => {
    let result: CheckResult;
    try { result = rule.run(cv, { pages }); }
    catch { result = { pass: false, fix: { en: 'Check failed to run.', ko: '검사를 실행하지 못했습니다.' } }; }
    return { rule, result };
  });
  const total = CHECK_RULES.reduce((s, r) => s + r.weight, 0);
  const got = results.reduce((s, o) => s + (o.result.pass ? o.rule.weight : 0), 0);
  return { score: total ? Math.round((got / total) * 100) : 0, total, pages, results };
}
