import type { CV, CheckResult, CheckRule } from '../types';
import { CHECK_RULES } from '../content/checker';
import { estimatePages, roleOf } from './active';

export interface CheckOutcome { rule: CheckRule; result: CheckResult; roleSpecific: boolean }

/** Generic UK rules plus the selected role's extra rules; score scaled to /100. */
export function runChecks(cv: CV): { score: number; pages: number; results: CheckOutcome[] } {
  const pages = estimatePages(cv);
  const roleRules = roleOf(cv).roleChecks;
  const results = [...CHECK_RULES, ...roleRules].map((rule) => {
    let result: CheckResult;
    try { result = rule.run(cv, { pages }); }
    catch { result = { pass: false, fix: { en: 'Check failed to run.', ko: '검사를 실행하지 못했습니다.' } }; }
    return { rule, result, roleSpecific: roleRules.includes(rule) };
  });
  const total = results.reduce((s, o) => s + o.rule.weight, 0);
  const got = results.reduce((s, o) => s + (o.result.pass ? o.rule.weight : 0), 0);
  return { score: total ? Math.round((got / total) * 100) : 0, pages, results };
}
