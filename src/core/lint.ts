/**
 * Language lint for CV text
 * =========================
 *
 * Rule-based checks for the mistakes Korean writers most often make in English CVs: weak openers
 * ("Responsible for"), translated phrasing ("participated in"), mixed tenses, foreign spelling,
 * informal register and inconsistent bullet punctuation. Each issue has a position (for highlighting)
 * and, where possible, a one-click fix.
 *
 * Every check is tied to a StandardRuleId and runs only when the target country's standards file
 * cites a source for that rule: no source, no rule.
 */

import type { LintContext, LintIssue, StandardRuleId } from '../types';
import { PHRASES, WEAK_OPENERS } from '../content/lint';
import { foreignSpellings, respell, spellingName } from './spelling';
import { fmtMoney } from './money';
import { CV_VERBS, cap, fromIng, fromPast, fromPresent, past } from './verbs';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const has = (ctx: LintContext, id: StandardRuleId): boolean => ctx.standards.rules.some((r) => r.id === id);
const firstActive = (ctx: LintContext, ids: StandardRuleId[]): StandardRuleId | undefined => ids.find((id) => has(ctx, id));
const isUS = (ctx: LintContext): boolean => ctx.country.spelling === 'en-US';
/** Verb form for this bullet: past for previous roles, base (present) for the current role. */
const tensed = (base: string, ctx: LintContext): string => cap(ctx.current ? base : past(base));
/** "Managed the " -> "Manage the " for the current role. */
const toPresent = (r: string): string => r.replace(/^([A-Za-z]+ed)\b/, (w) => cap(fromPast(w) ?? w));
const SCOPE = /\d|%|£|\$|€|\b(team|teams|clients?|customers?|users?|markets?|countries|regions?|stakeholders?|million|thousand|hundreds?|dozens?|weekly|daily|monthly|annual|quarterly|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|thirty|fifty|hundred|half|third|quarter|double|doubled|halved|halving|tripled|company-wide|global|nationwide|end-to-end)\b/i;
/** Words that cannot be told apart in past/present ("cut", "set") are never flagged for tense. */
const SAME_FORM = new Set(['cut', 'set', 'put', 'shut', 'read', 'spread', 'upset', 'forecast', 'broadcast']);

function phraseIssues(text: string, ctx: LintContext): LintIssue[] {
  const out: LintIssue[] = [];
  for (const p of PHRASES) {
    if (p.start && ctx.field !== 'bullet') continue;
    const rule = firstActive(ctx, p.rules);
    if (!rule) continue;
    const re = new RegExp(p.pattern.source, p.pattern.flags.includes('g') ? p.pattern.flags : p.pattern.flags + 'g');
    for (let m = re.exec(text); m; m = re.exec(text)) {
      if (m[0].length === 0) { re.lastIndex++; continue; }
      let rewrites: string[];
      if (p.rewrite === 'delete') rewrites = [''];
      else if (p.rewrite === 'verb') {
        const base = fromIng(m[1]);
        rewrites = base ? [tensed(base, ctx)] : [ctx.current ? 'Manage' : 'Managed'];
      } else rewrites = (typeof p.rewrite === 'function' ? p.rewrite(m, isUS(ctx)) : p.rewrite).map((r) => (ctx.current ? toPresent(r) : r));
      out.push({ rule, start: m.index, end: m.index + m[0].length, message: p.message, rewrites });
      if (p.start) break;
    }
  }
  return out;
}

function openerIssues(text: string, ctx: LintContext): LintIssue[] {
  if (ctx.field !== 'bullet' || !has(ctx, 'strong-verbs')) return [];
  for (const [re, reps] of WEAK_OPENERS) {
    const m = re.exec(text);
    if (m) return [{ rule: 'strong-verbs', start: 0, end: m[0].length,
      message: { en: 'Start with a strong action verb that shows what you did.', ko: '무엇을 했는지 보여 주는 강한 동사로 시작하세요.' },
      rewrites: reps.map((r) => (ctx.current ? toPresent(r) : r)) }];
  }
  return [];
}

function tenseIssues(text: string, ctx: LintContext): LintIssue[] {
  if (ctx.field !== 'bullet' || !has(ctx, 'tense')) return [];
  const m = /^[A-Za-z]+/.exec(text);
  if (!m) return [];
  const w = m[0];
  const lw = w.toLowerCase();
  if (SAME_FORM.has(lw)) return [];
  const msgPast = { en: 'Previous roles are written in the past tense.', ko: '이전 직장의 경력은 과거형으로 씁니다.' };
  const msgNow = { en: 'Your current role is written in the present tense.', ko: '현재 직장은 현재형으로 씁니다.' };
  const ing = fromIng(w);
  if (ing) return [{ rule: 'tense', start: 0, end: w.length, message: ctx.current ? msgNow : msgPast, rewrites: [tensed(ing, ctx)] }];
  if (!ctx.current) {
    const base = !fromPast(w) || CV_VERBS.has(lw) ? fromPresent(w) : null;
    if (base && past(base) !== lw) return [{ rule: 'tense', start: 0, end: w.length, message: msgPast, rewrites: [cap(past(base))] }];
  }
  // Current role: completed achievements may stay in the past tense (native usage), so only -ing forms are flagged.
  return [];
}

function spellingIssues(text: string, ctx: LintContext): LintIssue[] {
  if (!has(ctx, 'spelling')) return [];
  const out: LintIssue[] = [];
  const wrong = new Set(foreignSpellings(text, ctx.country.spelling).map((x) => x.split(' → ')[0].toLowerCase()));
  if (!wrong.size) return out;
  const re = /[A-Za-z]+/g;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (wrong.has(m[0].toLowerCase())) out.push({ rule: 'spelling', start: m.index, end: m.index + m[0].length,
      message: { en: `Use ${spellingName(ctx.country.spelling).en} spelling.`, ko: `${spellingName(ctx.country.spelling).ko} 철자를 쓰세요.` },
      rewrites: [respell(m[0], ctx.country.spelling)] });
  }
  return out;
}

function registerIssues(text: string, ctx: LintContext): LintIssue[] {
  if (!has(ctx, 'register')) return [];
  const out: LintIssue[] = [];
  for (const word of ctx.standards.register.avoid) {
    const re = new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b\\s*`, 'gi');
    for (let m = re.exec(text); m; m = re.exec(text)) out.push({ rule: 'register', start: m.index, end: m.index + m[0].length,
      message: { en: `"${word}" is off-register for a ${ctx.country.adjective} CV. ${ctx.standards.register.summary.en}`, ko: `"${word}"는 이 나라 CV의 어조와 맞지 않습니다. ${ctx.standards.register.summary.ko}` },
      rewrites: [''] });
  }
  return out;
}

function quantifyIssues(text: string, ctx: LintContext): LintIssue[] {
  if (ctx.field !== 'bullet' || !has(ctx, 'quantify') || !text.trim() || SCOPE.test(text)) return [];
  return [{ rule: 'quantify', start: 0, end: text.length, rewrites: [],
    message: { en: 'Vague: add scope (team, users, budget) and a measurable outcome.', ko: '모호합니다. 규모(팀, 사용자, 예산)와 측정 가능한 결과를 넣으세요.' } }];
}

function punctuationIssues(text: string, ctx: LintContext): LintIssue[] {
  if (ctx.field !== 'bullet' || !has(ctx, 'bullet-punctuation') || !ctx.siblings?.length) return [];
  const all = [...ctx.siblings, text].filter((s) => s.trim());
  const withStop = all.filter((s) => /\.\s*$/.test(s)).length;
  const majorityStop = withStop * 2 > all.length;
  const ends = /\.\s*$/.test(text);
  if (ends === majorityStop || all.length < 2) return [];
  return [{ rule: 'bullet-punctuation', start: ends ? text.search(/\.\s*$/) : text.length, end: text.length,
    message: { en: 'Keep bullet punctuation consistent within the CV.', ko: '불릿 끝 마침표를 일관되게 쓰세요.' }, rewrites: [ends ? '' : '.'] }];
}

/** Lint free text for a country. Issues are sorted and non-overlapping (earlier, longer issues win). */
export function lint(text: string, ctx: LintContext): LintIssue[] {
  if (!text.trim()) return [];
  const all = [...openerIssues(text, ctx), ...phraseIssues(text, ctx), ...tenseIssues(text, ctx), ...spellingIssues(text, ctx),
    ...registerIssues(text, ctx), ...punctuationIssues(text, ctx)].sort((a, b) => a.start - b.start || b.end - a.end);
  const out: LintIssue[] = [];
  for (const i of all) if (!out.some((o) => i.start < o.end && o.start < i.end)) out.push(i);
  // a vague-bullet flag spans the whole text, so add it only when nothing narrower fired
  return out.length ? out : quantifyIssues(text, ctx);
}

/** Apply one rewrite and tidy spacing/capitalisation. */
export function applyRewrite(text: string, issue: LintIssue, choice = 0): string {
  let rep = issue.rewrites[choice] ?? '';
  // mid-sentence: keep the original lower case ("… and made a plan" -> "… and developed a plan")
  if (issue.start > 0 && /^[a-z]/.test(text[issue.start] ?? '') && /^[A-Z][a-z]/.test(rep)) rep = rep[0].toLowerCase() + rep.slice(1);
  let s = text.slice(0, issue.start) + rep + text.slice(issue.end);
  s = s.replace(/\s{2,}/g, ' ').replace(/\s+([,.;:])/g, '$1').replace(/^[,;:\s]+/, '').replace(/\bthe the\b/gi, 'the');
  return s ? s[0].toUpperCase() + s.slice(1) : s;
}

/** Apply the preferred rewrite of every fixable issue until the text is clean (max 6 passes). */
export function autofix(text: string, ctx: LintContext): string {
  let s = text;
  for (let pass = 0; pass < 6; pass++) {
    const fixable = lint(s, ctx).filter((i) => i.rewrites.length);
    if (!fixable.length) break;
    s = applyRewrite(s, fixable[0]);
  }
  return s;
}

/** Normalise a date like "2021.03", "03/2021", "2021-03" or "2021년 3월" to "Mar 2021". */
export function normaliseDate(d: string): string | null {
  const t = d.trim();
  let m = /^(\d{4})\s*[.\-/년]\s*(\d{1,2})\s*월?\.?$/.exec(t);
  if (m) return `${MONTHS[Number(m[2]) - 1]} ${m[1]}`;
  m = /^(\d{1,2})\s*[.\-/]\s*(\d{4})$/.exec(t);
  if (m) return `${MONTHS[Number(m[1]) - 1]} ${m[2]}`;
  return null;
}

/** Convert a KRW amount in text to the local currency (approximate, "c."). */
export function convertKRW(text: string, krwPerUnit: number, symbol: string, northAmerican = false): { match: string; replacement: string } | null {
  const m = /(?:₩|KRW\s?)\s?([\d,.]+)\s*(억|만|billion|bn|million|m)?|([\d,.]+)\s*(억|만)?\s*(?:원|KRW|won)(?![A-Za-z])/i.exec(text);
  if (!m) return null;
  const num = parseFloat((m[1] ?? m[3]).replace(/,/g, ''));
  const unit = (m[2] ?? m[4] ?? '').toLowerCase();
  const mult = unit === '억' ? 1e8 : unit === '만' ? 1e4 : unit === 'billion' || unit === 'bn' ? 1e9 : unit === 'million' || unit === 'm' ? 1e6 : 1;
  const local = (num * mult) / krwPerUnit;
  return { match: m[0], replacement: fmtMoney(local, symbol, northAmerican) };
}
