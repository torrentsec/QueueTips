/**
 * The CV check: run every rule and score the CV
 * =============================================
 *
 * Rules come from four places, so that each kind of advice lives with the data it belongs to:
 *   - content/checker.ts   rules for every CV (no photo or personal data, contact details, numbers in bullets, …)
 *   - content/countries/*  rules for the target country (page limit, spelling, work rights, referees)
 *   - content/native.ts    "native standard" rules built from the country's sourced standards
 *   - content/roles/*      rules for the role (a data analyst's CV names their tools, …)
 * plus one rule that runs the language lint over every line (core/lintcheck.ts).
 *
 * Each rule has a weight; the score is the weighted share of rules passed, out of 100.
 */

import type { CV, CheckResult, CheckRule } from '../types';
import { CHECK_RULES } from '../content/checker';
import { nativeChecks } from '../content/native';
import { countryOf, roleOf, standardsOf } from './cvContext';
import { lintCheck } from './lintcheck';

/** One rule and how the CV did against it. `roleSpecific` lets the page group role advice separately. */
export interface CheckOutcome { rule: CheckRule; result: CheckResult; roleSpecific: boolean }

/** Shown when a rule itself throws, so one faulty rule cannot break the whole check page. */
const FAILED_TO_RUN: CheckResult = { pass: false, fix: { en: 'Check failed to run.', ko: '검사를 실행하지 못했습니다.' } };

/**
 * Run every applicable rule against a CV.
 *
 * @param cv    the CV to check
 * @param pages its printed length in pages; measured by the caller (ui/cvPreview `estimatePages`)
 *              because measuring needs the browser's layout engine
 */
export function runChecks(cv: CV, pages: number): { score: number; pages: number; results: CheckOutcome[] } {
  const roleRules = roleOf(cv).roleChecks;
  const rules = [...CHECK_RULES, ...countryOf(cv).checks, ...nativeChecks(standardsOf(cv)), lintCheck, ...roleRules];
  const results = rules.map((rule) => {
    let result: CheckResult;
    try {
      result = rule.run(cv, { pages });
    } catch {
      result = FAILED_TO_RUN;
    }
    return { rule, result, roleSpecific: roleRules.includes(rule) };
  });
  const total = results.reduce((sum, o) => sum + o.rule.weight, 0);
  const passed = results.reduce((sum, o) => sum + (o.result.pass ? o.rule.weight : 0), 0);
  return { score: total ? Math.round((passed / total) * 100) : 0, pages, results };
}
