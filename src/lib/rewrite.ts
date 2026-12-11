/** Guided duty → achievement rewriter: builds one CV bullet from short answers (no AI). */
import { past } from './verbs';

export interface BulletParts {
  verb: string; what: string; scale: string; how: string;
  metric: string; dir: 'up' | 'down' | ''; from: string; to: string; pct: string;
  worth: string; per: 'year' | 'month' | 'week' | 'once'; estimate: boolean;
  /** current role: present tense ("Build"), otherwise past ("Built") */
  current: boolean;
}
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

export function verbHints(original: string): string[] {
  return [...new Set(KO_VERB_HINTS.filter(([re]) => re.test(original)).flatMap(([, v]) => v))];
}

const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
const trim = (s: string): string => s.trim().replace(/\s+/g, ' ').replace(/[.;,]+$/, '');

/** "set up" → "Set up" / "Set up"; "lead" → "Led" (past) or "Lead" (current). */
export function verbForm(verb: string, current: boolean): string {
  const [head, ...rest] = trim(verb).split(' ');
  if (!head) return '';
  return cap([current ? head.toLowerCase() : past(head), ...rest].join(' '));
}

/** "120000" → "120k", "1500000" → "1.5m", "£2m" → "2m"; text is kept as typed. */
export function money(v: string): string {
  const s = trim(v).replace(/^[£$€₩]|,/g, '').replace(/\s/g, '');
  if (!/^\d+(\.\d+)?$/.test(s)) return s;
  const n = Number(s);
  if (n >= 1e6) return `${+(n / 1e6).toFixed(1)}m`;
  if (n >= 1e4) return `${+(n / 1e3).toFixed(0)}k`;
  return n.toLocaleString('en-GB');
}

const PREP_SCALE = /^(for|across|in|of|with|serving|covering|at|to|on|over|from|between|among)\b/i;
const PREP_HOW = /^(using|with|by|through|in|via|on)\b/i;

export function buildBullet(p: BulletParts, symbol = '£'): string {
  const verb = verbForm(p.verb, p.current);
  const what = trim(p.what);
  if (!verb && !what) return '';
  const scale = trim(p.scale), how = trim(p.how), metric = trim(p.metric) || 'it';
  const pct = trim(p.pct).replace(/%$/, '');
  const from = trim(p.from), to = trim(p.to);
  const change = p.dir === 'down' ? 'cutting' : 'raising';
  let result = '';
  if (p.dir && from && to) result = `${change} ${metric} from ${from} to ${to}`;
  else if (p.dir && pct) result = `${change} ${metric} by ${pct}%`;
  let worth = '';
  if (trim(p.worth)) {
    const amount = `${p.estimate ? 'c. ' : ''}${symbol}${money(p.worth)}${p.per === 'once' ? '' : ` a ${p.per}`}`;
    worth = result ? `, worth ${amount}` : p.dir === 'down' ? `, saving ${amount}` : `, worth ${amount}`;
  }
  const parts = [verb, what, scale && (PREP_SCALE.test(scale) ? scale : `for ${scale}`), how && (PREP_HOW.test(how) ? how : `using ${how}`)].filter(Boolean).join(' ');
  return `${parts}${result ? `, ${result}` : ''}${worth}`;
}
