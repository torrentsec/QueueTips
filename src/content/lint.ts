/**
 * Language-lint phrase data. The PROBLEMS come from what Korean writers commonly produce;
 * each entry is only active in a country whose standards file sources one of its `rules`.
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

export const PHRASES: PhraseRule[] = [
  { id: 'responsible-for-ing', rules: ['konglish', 'strong-verbs'], start: true, pattern: /^(?:was |were )?(?:responsible for|in charge of) (\w+ing)\b/i, rewrite: 'verb',
    message: b('"Responsible for / in charge of" describes a duty, not what you did. Start with the action itself.', '"Responsible for / in charge of"는 업무 설명일 뿐 성과가 아닙니다. 실제 한 행동(동사)으로 시작하세요.') },
  { id: 'responsible-for', rules: ['konglish', 'strong-verbs'], start: true, pattern: /^(?:was |were )?(?:responsible for|in charge of) (the )?/i, rewrite: (m) => ['Managed ', 'Led ', 'Owned '].map((v) => v + (m[1] ?? '')),
    message: b('"Responsible for / in charge of" reads as a translated job description. Lead with a verb such as Managed, Led or Owned.', '번역된 직무 설명처럼 읽힙니다. Managed, Led, Owned 같은 동사로 시작하세요.') },
  { id: 'participated', rules: ['konglish', 'strong-verbs'], start: true, pattern: /^(?:participated in|took part in|was involved in|joined) (the )?/i, rewrite: (m) => ['Contributed to ', 'Delivered '].map((v) => v + (m[1] ?? '')),
    message: b('"Participated in" hides your contribution. Say what you delivered.', '"Participated in"은 내 기여를 감춥니다. 무엇을 해냈는지 쓰세요.') },
  { id: 'as-member', rules: ['konglish'], pattern: /\bas (?:a|an) (?:member|part) of (?:the )?[\w&/ -]*?(?:team|taskforce|task force|TF|committee|project)\b(?:\s+team\b)?,?\s*/i, rewrite: 'delete',
    message: b('"As a member of the … team" is a Korean framing; native CVs simply state the action (the team is implied).', '"As a member of the … team"은 한국식 표현입니다. 행동만 쓰면 팀 맥락은 자연스럽게 전달됩니다.') },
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
  { id: 'make-a-plan', rules: ['konglish'], pattern: /\b(?:made|make|making|established)\s+(?:a\s+)?plans?\b/i, rewrite: ['Planned', 'Drew up a plan'],
    message: b('"Made a plan" is translated phrasing. Use "planned" or say what the plan delivered.', '"Made a plan"은 번역투입니다. "planned"를 쓰거나 계획의 결과를 쓰세요.') },
  { id: 'successfully', rules: ['konglish', 'over-claiming'], pattern: /\bsuccessfully\s+/i, rewrite: 'delete',
    message: b('"Successfully" adds nothing; the result shows success. Remove it.', '"Successfully"는 불필요합니다. 결과가 성공을 보여 줍니다.') },
  { id: 'actively', rules: ['konglish', 'over-claiming'], pattern: /\bactively\s+/i, rewrite: 'delete',
    message: b('"Actively" is filler in a CV. Remove it.', '"Actively"는 CV에서 군더더기입니다. 빼세요.') },
  { id: 'superlative', rules: ['superlatives', 'over-claiming'], pattern: /\b(?:the\s+)?(?:best(?![- ]practices?)|outstanding|excellent|exceptional|world[- ]class|perfect|greatest|unparalleled|unrivalled|unrivaled)\s+/i, rewrite: 'delete',
    message: b('Superlatives ("best", "outstanding") read as unsupported. Let the numbers make the claim.', '"best", "outstanding" 같은 최상급은 근거 없는 주장처럼 보입니다. 숫자로 보여 주세요.') },
  { id: 'over-claim', rules: ['over-claiming'], pattern: /\b(?:single-?handedly|revolutioni[sz]ed|guaranteed|flawlessly|never failed)\s*/i, rewrite: 'delete',
    message: b('This over-claims and may not survive a reference check. State the specific result instead.', '과장된 표현은 레퍼런스 체크에서 문제가 될 수 있습니다. 구체적인 결과로 바꾸세요.') },
  { id: 'under-claim', rules: ['over-claiming', 'register'], pattern: /\b(?:tried to|attempted to|a little|slightly|somewhat)\s+/i, rewrite: 'delete',
    message: b('This under-claims your work. State what you did plainly.', '자기 성과를 낮춰 말하고 있습니다. 한 일을 담백하게 쓰세요.') },
  { id: 'first-person', rules: ['strong-verbs', 'konglish'], start: true, pattern: /^(?:I|We|My team)\s+/, rewrite: 'delete',
    message: b('CV bullets drop "I/we" and start with the verb.', 'CV 불릿은 "I/we" 없이 동사로 시작합니다.') },
];

/** Weak bullet openers and native replacements for 'strong-verbs'. */
export const WEAK_OPENERS: [RegExp, string[]][] = [
  [/^worked on\s+/i, ['Delivered ', 'Built ']],
  [/^worked (?:as|in|at|with)\s+/i, ['Partnered with ', 'Supported ']],
  [/^(?:helped|assisted) (?:the |my |our )?team (?:to )?(?!with\b|in\b|on\b)/i, ['Partnered with the team to ']],
  [/^(?:helped|assisted)(?: to| with| in)?\s+/i, ['Supported ', 'Contributed to ']],
  [/^(?:did|done)\s+/i, ['Completed ', 'Delivered ']],
  [/^(?:was|were)\s+/i, ['']],
  [/^(?:duties|tasks|role) (?:included|include|:)\s*/i, ['']],
];

export const KOREAN_CERTS = /\b(ITQ|MOS(?: Master)?|DIAT|GTQ|워드프로세서|컴퓨터활용능력|컴활|한국사(?:능력검정)?|Korean History (?:Proficiency )?Test|Computer Specialist in Spreadsheet)\b/i;
export const ENGLISH_SKILL = /\b(?:TOEIC|OPIc|TEPS|TOEIC Speaking|English\s*\((?:fluent|business|intermediate|advanced|conversational|good)[^)]*\)|(?:fluent|business|intermediate|advanced) English)\b/i;
export const GENERIC_INTERESTS = /\b(reading|travel(?:l?ing)?|watching (?:movies|films)|movies|music|listening to music|shopping|sleeping|internet surfing|socialising|socializing)\b/i;
export const MILITARY = /\b(military service|ROK (?:Army|Navy|Air Force|Marine)|Republic of Korea (?:Army|Navy|Air Force)|mandatory service|conscript|sergeant|병역|군필|전역)\b/i;
export const GPA_45 = /\b\d(?:\.\d{1,2})?\s*\/\s*4\.5\b/;
