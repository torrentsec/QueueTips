/**
 * Language lint phrase data
 * =========================
 *
 * The phrases the language lint (core/lint.ts) looks for: weak openers and the translated or
 * informal wording Korean writers commonly produce, each with a better alternative. Each entry is
 * only active in a country whose standards file cites one of its `rules`.
 */

import type { Bi, StandardRuleId } from '../types';

export interface PhraseRule {
  id: string;
  /** Standards that justify this flag; the first one the country sources is reported */
  rules: StandardRuleId[];
  pattern: RegExp;
  message: Bi;
  /** 'verb-past' rewrites "responsible for managing" -> "Managed" (or "Manage" for the current role) */
  rewrite: 'verb' | 'delete' | string[] | ((m: RegExpExecArray, us: boolean) => string[]);
  /** Only match at the start of a bullet */
  start?: boolean;
}

const b = (en: string, ko: string): Bi => ({ en, ko });
/** "TF" (task force) is a Korean abbreviation. */
/** "12-person team" -> "a team of 12" */
const teamOf = (s: string): string => s.replace(/^(\d+)-(?:person|people|member|strong) (team|group|squad)$/i, 'a $2 of $1').replace(/^(?!a |an )(team|group|squad)\b/i, 'the $1');
const tf = (s: string): string => s.replace(/\bTF(?:\s+team)?\b/g, 'taskforce').replace(/\s+/g, ' ').trim();

export const PHRASES: PhraseRule[] = [
  { id: 'duty-only', rules: ['strong-verbs'], start: true,
    pattern: /^(?:handled|dealt with|took care of|handle|deal with|take care of|(?:managed|manage|ran|run|supported|support) (?:the )?day-to-day)\b(?!.*(?:\d|\b(?:cut|reduc|sav|rais|grew|grow|improv|increas|lift|halv|doubl|resolv|achiev|deliver|won|win)\w*))/i,
    rewrite: () => [],
    message: b('A duty with no result. Add what changed because of you: a number, a time saved, a volume, a ranking or an outcome.', '결과 없는 업무 나열입니다. 내가 만든 변화(숫자, 절감 시간, 처리량, 순위, 결과)를 덧붙이세요.') },
  { id: 'responsible-for-ing', rules: ['konglish', 'strong-verbs'], start: true, pattern: /^(?:was |were )?(?:responsible for|in charge of) (\w+ing)\b/i, rewrite: 'verb',
    message: b('"Responsible for / in charge of" describes a duty, not what you did. Start with the action itself.', '"Responsible for / in charge of"는 업무 설명일 뿐 성과가 아닙니다. 실제 한 행동(동사)으로 시작하세요.') },
  { id: 'responsible-for', rules: ['konglish', 'strong-verbs'], start: true, pattern: /^(?:was |were )?(?:responsible for|in charge of) (?:the (?=\d))?(the )?/i, rewrite: (m) => ['Managed ', 'Led ', 'Owned '].map((v) => v + (m[1] ?? '')),
    message: b('"Responsible for / in charge of" reads as a translated job description. Lead with a verb such as Managed, Led or Owned.', '번역된 직무 설명처럼 읽힙니다. Managed, Led, Owned 같은 동사로 시작하세요.') },
  { id: 'participated', rules: ['konglish', 'strong-verbs'], start: true, pattern: /^(?:participated in|took part in|was involved in|joined) (?:the (?=\d))?(the )?/i, rewrite: (m) => ['Contributed to ', 'Supported '].map((v) => v + (m[1] ?? '')),
    message: b('"Participated in" hides your contribution. Say what you delivered.', '"Participated in"은 내 기여를 감춥니다. 무엇을 해냈는지 쓰세요.') },
  { id: 'worked-on-for', rules: ['strong-verbs', 'konglish'], start: true, pattern: /^worked on (?:the |a |an )?(.+?) for (\d[\d,.]*(?: million| thousand|m|k)? (?:users|customers|clients|members|merchants|subscribers))\b/i,
    rewrite: (m) => [`Contributed to a ${m[1]} serving ${m[2]}`],
    message: b('"Worked on" hides your part, and "for N users" is a literal translation. Say what you contributed and what the system serves.', '"Worked on"은 내 역할을 감추고, "for N users"는 직역투입니다. 기여한 바와 서비스 규모를 쓰세요.') },
  { id: 'panels', rules: ['konglish', 'strong-verbs'], start: true, pattern: /^(?:participated in|took part in|was involved in|joined) ((?:\d+ |the )?(?:hiring|interview|recruitment|selection) panels?)(?: per (week|month|year))?/i,
    rewrite: (m) => [`Sat on ${m[1]}${m[2] ? ` a ${m[2].toLowerCase()}` : ''}`],
    message: b('"Participated in" panels is translated phrasing. Native CVs say "sat on" or "served on" a panel.', '패널 "participated in"은 번역투입니다. "sat on / served on"을 쓰세요.') },
  { id: 'as-member-start', rules: ['konglish'], start: true, pattern: /^as (?:a|an) (?:member|part) of (?:the )?([\w&/ -]*?(?:team|taskforce|task force|TF|committee|project)\b(?:\s+team\b)?),?\s*(.+)$/i,
    rewrite: (m) => [`${m[2][0].toUpperCase()}${m[2].slice(1).replace(/[.\s]+$/, '')} as part of a ${tf(m[1])}`],
    message: b('Lead with what you did; keep the team context at the end ("… as part of the taskforce").', '한 일로 시작하고, 팀 맥락은 끝에 붙이세요 ("… as part of the taskforce").') },
  { id: 'as-member', rules: ['konglish'], pattern: /\bas (?:a|an) (?:member|part) of (?:the )?([\w&/ -]*?(?:team|taskforce|task force|TF|committee|project)\b(?:\s+team\b)?)/i, rewrite: (m) => [`as part of a ${tf(m[1])}`],
    message: b('"As a member of the … team" is a Korean framing; native CVs simply state the action (the team is implied).', '"As a member of the … team"은 한국식 표현입니다. 행동만 쓰면 팀 맥락은 자연스럽게 전달됩니다.') },
  { id: 'etc-list', rules: ['konglish'], pattern: /\b([\w-]+), ([\w-]+),? etc\.?(\s+(?=\w))?/i, rewrite: (m) => [`${m[1]} and ${m[2]}${m[3] ? ', ' : ''}`],
    message: b('"etc." reads as unfinished. List the two or three that matter and stop.', '"etc."는 미완성처럼 보입니다. 중요한 2~3개만 쓰고 끝내세요.') },
  { id: 'etc', rules: ['konglish'], pattern: /,?\s*\betc\b\.?/i, rewrite: 'delete',
    message: b('"etc." reads as unfinished. List the two or three that matter and stop.', '"etc."는 미완성처럼 보입니다. 중요한 2~3개만 쓰고 끝내세요.') },
  { id: 'various', rules: ['konglish', 'quantify'], pattern: /\bvarious\s+/i, rewrite: (_m) => ['', 'multiple '],
    message: b('"Various" is vague. Give a number or name them.', '"Various"는 모호합니다. 숫자를 쓰거나 구체적으로 이름을 대세요.') },
  { id: 'handphone', rules: ['konglish', 'name-contact'], pattern: /\b(?:hand ?phone|H\.?P\.?)(?=[\s:.]|$)/i, rewrite: (_m, us) => (us ? ['Mobile', 'Cell'] : ['Mobile']),
    message: b('"Handphone" is Konglish. Use "Mobile" (or "Cell" in North America).', '"Handphone"은 콩글리시입니다. "Mobile"(북미는 "Cell")을 쓰세요.') },
  { id: 'skill-up', rules: ['konglish'], pattern: /\bskill[- ]?up\b/i, rewrite: ['upskilling', 'training'],
    message: b('"Skill-up" is Konglish. Use "upskilling" or "training".', '"Skill-up"은 콩글리시입니다. "upskilling" 또는 "training"을 쓰세요.') },
  { id: 'meeting-with', rules: ['konglish'], pattern: /\b(?:had|held|conducted|did)\s+(?:a\s+|regular\s+|weekly\s+)?meetings?\s+with\b/i, rewrite: (_m, us) => (us ? ['Met with'] : ['Met']),
    message: b('"Had meetings with" is translated phrasing. Use "met" (and say why it mattered).', '"Had meetings with"는 번역투입니다. "met"으로 쓰고, 그 결과를 덧붙이세요.') },
  { id: 'make-a-plan', rules: ['konglish'], pattern: /\b(?:made|make|making|established)\s+(?:a\s+)?plans?\b/i, rewrite: ['Developed a plan', 'Drew up a plan'],
    message: b('"Made a plan" is translated phrasing. Use "planned" or say what the plan delivered.', '"Made a plan"은 번역투입니다. "planned"를 쓰거나 계획의 결과를 쓰세요.') },
  { id: 'successfully', rules: ['konglish', 'over-claiming'], pattern: /\bsuccessfully\s+/i, rewrite: 'delete',
    message: b('"Successfully" adds nothing; the result shows success. Remove it.', '"Successfully"는 불필요합니다. 결과가 성공을 보여 줍니다.') },
  { id: 'actively', rules: ['konglish', 'over-claiming'], pattern: /\bactively\s+/i, rewrite: 'delete',
    message: b('"Actively" is filler in a CV. Remove it.', '"Actively"는 CV에서 군더더기입니다. 빼세요.') },
  { id: 'best-in-team', rules: ['superlatives', 'over-claiming'], start: true, pattern: /^(?:achieved|delivered|recorded|produced) the (?:best|highest|top) (?:results?|performance|sales)(?: in| among| across) (?:the |my |a )?(.+)$/i,
    rewrite: (m) => [`Ranked first for results in ${teamOf(m[1].replace(/[.\s]+$/, ''))}`],
    message: b('"The best results" is an unsupported superlative. State the ranking or the measure.', '"the best results"는 근거 없는 최상급입니다. 순위나 측정 기준을 쓰세요.') },
  { id: 'achieved-growth', rules: ['superlatives', 'strong-verbs'], start: true, pattern: /^achieved (?:an? )?(?:\w+ )?(growth|increase|improvement|reduction) of (\d+(?:\.\d+)?%)/i,
    rewrite: (m) => [`Drove ${m[2]} ${m[1].toLowerCase()}`],
    message: b('"Achieved (outstanding) growth of" is stilted. Lead with the verb and the figure.', '"Achieved growth of"는 어색합니다. 동사와 숫자로 시작하세요.') },
  { id: 'superlative', rules: ['superlatives', 'over-claiming'], pattern: /\b(?:the\s+)?(?:best(?![- ]practices?)|outstanding|excellent|exceptional|world[- ]class|perfect|greatest|unparalleled|unrivalled|unrivaled)\s+/i, rewrite: 'delete',
    message: b('Superlatives ("best", "outstanding") read as unsupported. Let the numbers make the claim.', '"best", "outstanding" 같은 최상급은 근거 없는 주장처럼 보입니다. 숫자로 보여 주세요.') },
  { id: 'over-claim', rules: ['over-claiming'], pattern: /\b(?:single-?handedly|revolutioni[sz]ed|guaranteed|flawlessly|never failed)\s*/i, rewrite: 'delete',
    message: b('This over-claims and may not survive a reference check. State the specific result instead.', '과장된 표현은 레퍼런스 체크에서 문제가 될 수 있습니다. 구체적인 결과로 바꾸세요.') },
  { id: 'under-claim', rules: ['over-claiming', 'register'], pattern: /\b(?:(tried to|attempted to)|a little|slightly|somewhat)\s+/i, rewrite: (m) => [m[1] ? 'Worked to ' : ''],
    message: b('This under-claims your work. State what you did plainly.', '자기 성과를 낮춰 말하고 있습니다. 한 일을 담백하게 쓰세요.') },
  { id: 'first-person', rules: ['strong-verbs', 'konglish'], start: true, pattern: /^(?:I|We|My team)\s+/, rewrite: 'delete',
    message: b('CV bullets drop "I/we" and start with the verb.', 'CV 불릿은 "I/we" 없이 동사로 시작합니다.') },
];

/** Weak bullet openers and native replacements for 'strong-verbs'. */
export const WEAK_OPENERS: [RegExp, string[]][] = [
  [/^worked on\s+/i, ['Contributed to ', 'Developed features for ']],
  [/^worked (?:as|in|at)\s+/i, []],
  [/^(?:helped|assisted) (?:the |my |our )?team (?:to )?(?!with\b|in\b|on\b)/i, ['Helped ']],
  [/^(?:helped|assisted)(?: to| with| in)?\s+(?=(?:the|a|an|my|our|with|in)\b)/i, ['Supported ', 'Contributed to ']],
  [/^(?:did|done)\s+/i, ['Completed ', 'Delivered ']],
  [/^(?:was|were)\s+/i, ['']],
  [/^(?:duties|tasks|role) (?:included|include|:)\s*/i, ['']],
];

export const KOREAN_CERTS = /\b(ITQ|MOS(?: Master)?|DIAT|GTQ|워드프로세서|컴퓨터활용능력|컴활|한국사(?:능력검정)?|Korean History (?:Proficiency )?Test|Computer Specialist in Spreadsheet)\b/i;
export const ENGLISH_SKILL = /\b(?:TOEIC|OPIc|TEPS|TOEIC Speaking|English\s*\((?:fluent|business|intermediate|advanced|conversational|good)[^)]*\)|(?:fluent|business|intermediate|advanced) English)\b/i;
export const GENERIC_INTERESTS = /\b(reading|travel(?:l?ing)?|watching (?:movies|films)|movies|music|listening to music|shopping|sleeping|internet surfing|socialising|socializing)\b/i;
export const MILITARY = /\b(military service|ROK (?:Army|Navy|Air Force|Marine)|Republic of Korea (?:Army|Navy|Air Force)|mandatory service|conscript|sergeant|병역|군필|전역)\b/i;
export const GPA_45 = /\b\d(?:\.\d{1,2})?\s*\/\s*4\.5\b/;
