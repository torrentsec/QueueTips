/**
 * Bullet rewriter
 * ===============
 *
 * Builds one CV bullet from short answers, without AI: a verb, what was done, how big, how,
 * what changed and what it was worth. The rewriter page (pages/rewrite.ts) asks the questions;
 * this module turns the answers into a sentence with the right tense, articles and number format.
 *
 * Rules it follows:
 *   - past tense for past jobs ("Built"), present for the current job ("Build"),
 *     except that a bullet with a result is always past ("Cut costs by 8%");
 *   - Korean won amounts are refused (they cannot follow a £ or $ sign);
 *   - money is rounded and written the local way (£1.2m, $1.2M).
 */

import { CV_VERBS, fromIng, fromPast, past } from './verbs';

export interface BulletParts {
  verb: string; what: string; scale: string; how: string;
  metric: string; dir: 'up' | 'down' | ''; from: string; to: string; pct: string;
  worth: string; per: 'year' | 'month' | 'week' | 'once'; estimate: boolean;
  /** current role: present tense ("Build"), otherwise past ("Built") */
  current: boolean;
}
/** A blank set of answers. */
export const emptyParts = (): BulletParts => ({ verb: '', what: '', scale: '', how: '', metric: '', dir: '', from: '', to: '', pct: '', worth: '', per: 'year', estimate: false, current: false });

/** Verb choices by what the person did (base form). */
export const VERB_GROUPS: { id: string; en: string; ko: string; verbs: string[] }[] = [
  { id: 'build', en: 'Made something new', ko: '새로 만들었다', verbs: ['build', 'create', 'design', 'develop', 'launch', 'set up', 'introduce'] },
  { id: 'improve', en: 'Made something better', ko: '개선했다', verbs: ['improve', 'streamline', 'redesign', 'automate', 'standardise', 'simplify', 'rebuild'] },
  { id: 'grow', en: 'Grew a number', ko: '숫자를 늘렸다', verbs: ['grow', 'increase', 'expand', 'win', 'secure', 'double'] },
  { id: 'cut', en: 'Cut cost, time or errors', ko: '비용·시간·오류를 줄였다', verbs: ['cut', 'reduce', 'eliminate', 'resolve', 'halve'] },
  { id: 'lead', en: 'Led people or work', ko: '사람·일을 이끌었다', verbs: ['lead', 'manage', 'coordinate', 'oversee', 'mentor', 'train'] },
  { id: 'analyse', en: 'Analysed or researched', ko: '분석·조사했다', verbs: ['analyse', 'research', 'forecast', 'audit', 'model', 'assess'] },
  { id: 'persuade', en: 'Persuaded or advised', ko: '설득·조언했다', verbs: ['negotiate', 'present', 'advise', 'pitch', 'recommend'] },
  { id: 'deliver', en: 'Ran or delivered', ko: '운영·완수했다', verbs: ['deliver', 'run', 'organise', 'deploy', 'migrate', 'process'] },
];

/** Korean duty words → the English verbs that usually fit (shown first when the original contains them). */
export const KO_VERB_HINTS: [RegExp, string[]][] = [
  [/기획/, ['plan', 'design', 'develop']], [/운영/, ['run', 'manage']], [/관리/, ['manage', 'oversee']], [/개발/, ['build', 'develop']],
  [/분석/, ['analyse']], [/작성/, ['write', 'prepare']], [/지원/, ['support']], [/개선/, ['improve', 'streamline']], [/협업|협의/, ['work with', 'partner with']],
  [/제작/, ['create', 'produce']], [/런칭|출시/, ['launch']], [/교육/, ['train']], [/협상/, ['negotiate']], [/자동화/, ['automate']],
  [/절감|단축|감소/, ['cut', 'reduce']], [/증가|향상|증대|성장/, ['grow', 'increase']], [/구축/, ['build', 'set up']], [/도입/, ['introduce']],
  [/발표|보고/, ['present', 'report']], [/채용/, ['recruit', 'hire']], [/영업|판매/, ['sell', 'win']], [/유지보수/, ['maintain']], [/설계/, ['design']],
  [/이관|마이그레이션/, ['migrate']], [/조사|리서치/, ['research']], [/예측/, ['forecast']], [/감사/, ['audit']], [/정산/, ['reconcile']],
];

/** English verbs that fit the Korean duty words in the original line (기획 → plan, design…), without repeats. */
export function verbHints(original: string): string[] {
  return [...new Set(KO_VERB_HINTS.filter(([re]) => re.test(original)).flatMap(([, v]) => v))];
}

const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
const trim = (s: string): string => s.trim().replace(/\s+/g, ' ').replace(/[.;,]+$/, '');

/** Base form of a typed verb: "Led" → "lead", "Automating" → "automate"; unknown words are kept. */
function baseOf(head: string): string {
  const w = head.toLowerCase();
  const fromP = fromPast(w);
  if (fromP && fromP !== w) return fromP;
  if (w.endsWith('ed') && !/eed$/.test(w) && !CV_VERBS.has(w)) return ''; // an unknown past form: keep as typed
  return fromIng(w) ?? w;
}

/** "set up" → "Set up"; "lead" → "Led" (past) or "Lead" (current). A verb typed in the past tense is never doubled ("Led", not "Leded"). */
export function verbForm(verb: string, current: boolean): string {
  const [head, ...rest] = trim(verb).split(' ');
  if (!head) return '';
  const base = baseOf(head);
  const word = !base ? head.toLowerCase() : current ? base : past(base);
  return cap([word, ...rest].join(' '));
}

/** Korean won or 억/만 amounts cannot be printed after a £ or $ sign. */
export const isKrw = (v: string): boolean => /[₩원억만]|krw/i.test(v);

/** "120000" → "120k", "1500000" → "1.5m" ("1.5M" with $), "999999" → "1m"; text is kept as typed. */
export function money(v: string, symbol = '£'): string {
  const s = trim(v).replace(/^[£$€]|,/g, '').replace(/\s/g, '');
  if (!/^\d+(\.\d+)?$/.test(s)) return s;
  const n = Number(s);
  const m = symbol === '$' ? 'M' : 'm';
  if (n >= 1e6 || Math.round(n / 1e3) >= 1000) return `${+(n / 1e6).toFixed(1)}${m}`;
  if (n >= 1e4) return `${Math.round(n / 1e3)}k`;
  return n.toLocaleString('en-GB');
}

const PREP_SCALE = /^(for|across|in|of|with|serving|covering|at|to|on|over|from|between|among)\b/i;
const PREP_HOW = /^(using|with|by|through|in|via|on)\b/i;
/** Places and groups read better with "across": "across 3 markets", "for 12 regional managers". */
const SPREAD = /\b(markets?|regions?|teams?|countries|sites?|stores?|offices?|departments?|branches|business units?|channels?|platforms?|products?|cities)\b/i;
/** Verbs that already say the change, so the clause is "Cut courier costs by 8%", not "Cut courier costs, cutting it by 8%". */
const CHANGE_VERB = /^(cut|reduce|lower|halve|decrease|eliminate|grow|increase|raise|boost|double|triple|expand|improve)$/;
/** Singular countable metrics that need "the": "raising the conversion rate". */
const NEEDS_THE = /\b(rate|time|score|margin|share|ratio|value|size|count|backlog|level|speed|volume|price|budget|cycle|average|uptime|lead time)$/i;
const DETERMINER = /^(the|a|an|our|their|its|his|her|my|average|monthly|weekly|annual|yearly|daily)\b/i;

/**
 * Build the bullet from the answers: "<Verb> <what> <scale> using <how>, cutting <metric> from
 * <from> to <to>, worth about <amount> a year". Missing answers are left out, the verb takes the
 * right tense, and amounts use `symbol`.
 */
export function buildBullet(p: BulletParts, symbol = '£'): string {
  const what = trim(p.what);
  const scale = trim(p.scale), how = trim(p.how);
  const rawMetric = trim(p.metric);
  const metric = rawMetric && NEEDS_THE.test(rawMetric) && !DETERMINER.test(rawMetric) ? `the ${rawMetric}` : rawMetric;
  const pctRaw = trim(p.pct);
  const pct = /^\d+(\.\d+)?\s*%?$/.test(pctRaw) ? `${pctRaw.replace(/\s*%$/, '')}%` : pctRaw;
  const from = trim(p.from), to = trim(p.to);
  const worthRaw = trim(p.worth);
  const hasWorth = !!worthRaw && !isKrw(worthRaw);
  const amountText = p.dir && ((from && to) || pct);
  // A result means the work is done, so it is written in the past tense even in the current job.
  const verb = verbForm(p.verb, p.current && !amountText && !hasWorth);
  if (!verb && !what) return '';
  const base = baseOf(trim(p.verb).split(' ')[0] || '');
  const amount = from && to ? `from ${from} to ${to}` : `by ${pct}`;
  let result = '';
  if (amountText) {
    if (metric) result = `, ${p.dir === 'down' ? 'cutting' : 'raising'} ${metric} ${amount}`;
    else if (CHANGE_VERB.test(base)) result = ` ${amount}`;
  }
  let worth = '';
  if (hasWorth) {
    const amt = `${p.estimate ? 'about ' : ''}${symbol}${money(worthRaw, symbol)}${p.per === 'once' ? '' : ` a ${p.per}`}`;
    worth = result || p.dir !== 'down' ? `, worth ${amt}` : `, saving ${amt}`;
  }
  const scaleText = scale && (PREP_SCALE.test(scale) ? scale : `${SPREAD.test(scale) ? 'across' : 'for'} ${scale}`);
  const howGerund = how && fromIng(how.split(' ')[0]);
  const howText = how && (PREP_HOW.test(how) ? how : `${howGerund ? 'by' : 'using'} ${how}`);
  const parts = [verb, what, scaleText, howText].filter(Boolean).join(' ');
  return `${parts}${result}${worth}`;
}
