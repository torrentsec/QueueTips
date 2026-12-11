/**
 * Native-standard checks and helper copy
 * ======================================
 *
 * CV rules that catch things a native reader would notice (Korean grade titles, a GPA out of 4.5,
 * "English (fluent)" with a TOEIC score…), plus helpers for the builder: whether a job is current,
 * the official-title line, and the suggested Languages line.
 *
 * Every rule is gated by the country's standards file: a rule with no authoritative source there
 * is not checked.
 */

import type { Bi, CV, CheckRule, CountryStandards, Experience, StandardRuleId } from '../types';
import { ENGLISH_SKILL, GENERIC_INTERESTS, GPA_45 } from './lint';
import { allText } from './checker';

const b = (en: string, ko: string): Bi => ({ en, ko });
const has = (s: string | undefined): boolean => !!s && s.trim().length > 0;

/** Current role: explicit checkbox, else an end date like "Present". */
export const isCurrent = (e: Pick<Experience, 'current' | 'end'>): boolean =>
  e.current ?? /present|current|now|ongoing|현재|재직/i.test(e.end ?? '');

const words = (s: string): Set<string> => new Set(s.toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 2));
/** True when the market title shares under half its words with the official title. */
export function titleDiffers(e: Pick<Experience, 'title' | 'officialTitle'>): boolean {
  if (!has(e.officialTitle) || !has(e.title)) return false;
  const a = words(e.title), o = words(e.officialTitle!);
  const shared = [...a].filter((w) => o.has(w)).length;
  return shared * 2 < Math.max(a.size, 1);
}

/** Quiet note shown in the entry's meta line when the market title differs a lot from the official one. */
export const officialLine = (e: Pick<Experience, 'title' | 'officialTitle'>): string => (titleDiffers(e) ? `Official title: ${e.officialTitle!.trim()}` : '');

export const NATIVE_UI = {
  lintH: b('Native read-through', '원어민 표현 점검'),
  lintClean: b('Reads natively. No translated phrasing found.', '자연스럽습니다. 번역투 표현이 없습니다.'),
  apply: b('Use', '적용'),
  dateFix: b('Write dates as', '날짜는 이렇게 쓰세요:'),
  krwFix: b('Convert Korean won for local readers', '현지 독자를 위해 원화를 환산하세요'),
  approx: b('Approximate rate; check before sending.', '대략적인 환율입니다. 보내기 전에 확인하세요.'),
  current: b('This is my current role (present tense)', '현재 재직 중인 직장 (현재형으로 작성)'),
  official: b('Official English title on your employment certificate (optional)', '경력증명서상의 공식 영문 직함 (선택)'),
  officialPh: b('e.g. Assistant Manager', '예: Assistant Manager'),
  officialNote: b(
    'The market title is what recruiters search for. Keep the official title ready: reference checks will confirm it. If the two differ a lot, the CV shows the official title in small print.',
    '시장 직함은 리크루터가 검색하는 이름입니다. 레퍼런스 체크에서는 공식 직함을 확인하므로 꼭 준비해 두세요. 두 직함이 많이 다르면 CV에 공식 직함을 작게 함께 표시합니다.',
  ),
};

/* ---------- English: native default ---------- */
export const REQUIRED_TESTS = ['IELTS', 'TOEFL', 'PTE Academic', 'Cambridge C1/C2'] as const;
export const ENGLISH_NATIVE_UI = {
  title: b('Languages', '언어'),
  default: b('Korean (native)', 'Korean (native)'),
  others: b('Other languages besides Korean and English (optional)', '한국어·영어 외 다른 언어 (선택)'),
  othersPh: b('e.g. Japanese (conversational)', '예: Japanese (conversational)'),
  required: b('The job advert or my visa requires an English test result', '채용 공고나 비자에서 영어 시험 성적을 요구한다'),
  test: b('Test', '시험'), score: b('Overall score', '총점'), detail: b('Module and year', '유형과 연도'),
  detailPh: b('e.g. Academic, 2025', '예: Academic, 2025'),
  use: b('Use in Languages', '언어 항목에 넣기'),
  why: b(
    'Native CVs do not list English: the CV itself shows it. "English (fluent)" or a TOEIC/OPIc score marks the writer as non-native, and local recruiters do not recognise TOEIC or OPIc. List Korean (native) and any other language. Add IELTS, TOEFL, PTE or Cambridge only when the advert or the visa asks for it.',
    '현지 CV에는 영어를 따로 적지 않습니다. CV 자체가 영어 실력을 보여 주기 때문입니다. "English (fluent)"나 TOEIC·OPIc 점수는 오히려 비원어민임을 드러내고, 현지 리크루터는 TOEIC·OPIc을 잘 모릅니다. Korean (native)과 다른 언어만 쓰세요. IELTS·TOEFL·PTE·Cambridge는 채용 공고나 비자(예: 영국 Skilled Worker, 호주·뉴질랜드 기술이민)가 요구할 때만 넣으세요.',
  ),
  whyRequired: b(
    'Included because the job or visa asks for it. Give the exact test, overall score and year so it can be verified.',
    '채용이나 비자 요건이라서 넣습니다. 검증할 수 있도록 시험명, 총점, 응시 연도를 정확히 쓰세요.',
  ),
};

/** IELTS overall band -> CEFR level, as aligned by the test owners; UK employers and the Home Office read CEFR. */
export function ieltsCefr(score: string): string | null {
  const n = parseFloat(score);
  if (Number.isNaN(n) || n < 4 || n > 9) return null;
  return n >= 8.5 ? 'C2' : n >= 7 ? 'C1' : n >= 5.5 ? 'B2' : 'B1';
}

/**
 * The suggested Languages line: "Korean (native)", the person's other languages, and an English
 * test score only when the job or visa requires one (with the CEFR level for IELTS).
 */
export function languagesLine(cv: CV, others: string): string {
  const en = cv.english;
  const parts = ['Korean (native)', ...others.split(/[\n;]+/).map((x) => x.trim()).filter((x) => x && !/^korean\b/i.test(x) && !ENGLISH_SKILL.test(x) && !/^english\b/i.test(x))];
  if (en?.required && en.test && has(en.score)) {
    const cefr = en.test === 'IELTS' ? ieltsCefr(en.score) : null;
    const year = /\d{4}/.exec(en.detail ?? '')?.[0];
    const tail = [cefr && `CEFR ${cefr}`, year].filter(Boolean).join(', ');
    parts.push(`${en.test}${has(en.detail) ? ` ${en.detail!.split(',')[0].trim()}` : ''}: ${en.score.trim()} overall${tail ? ` (${tail})` : ''}`);
  }
  return parts.join('\n');
}

/* ---------- Native checks ---------- */
const KOREAN_GRADE_TITLE = /\b(sawon|juim|daeri|gwajang|chajang|bujang|isa|deputy general manager|general manager of team|team member)\b/i;
const NON_INTL_PHONE = /^\s*0\d{1,2}[-\s]?\d{3,4}[-\s]?\d{4}\s*$/;
const KOREAN_ADDRESS = /(-gu|-dong|-ro|-gil|구\b|동\b|로\b|아파트|apt\.?\s*\d|\d{1,4}-\d{1,4})/i;
const HANGUL = /[가-힣]/;
const KRW = /₩|\bKRW\b|\d\s*(?:억|만\s*원|원)|\bwon\b/i;
const UNSCALED_GPA = /\bGPA\b[:\s]*\d\.\d{1,2}(?!\s*\/\s*\d)/i;

type Mk = (s: CountryStandards) => CheckRule | null;
const gate = (id: StandardRuleId, mk: (s: CountryStandards) => CheckRule): Mk => (s) => (s.rules.some((r) => r.id === id) ? mk(s) : null);
const ok = { pass: true, fix: b('', '') };

const MAKERS: Mk[] = [
  gate('name-contact', () => ({ id: 'native-name-contact', weight: 2,
    title: b('Name and contact details in local style', '현지식 이름·연락처'),
    run: (cv) => {
      const p = cv.profile, bad: string[] = [];
      if (HANGUL.test(p.fullName)) bad.push('name in Hangul');
      if (has(p.phone) && (NON_INTL_PHONE.test(p.phone) || !/^\s*\+/.test(p.phone))) bad.push('phone not in +82 format');
      if (has(p.location) && (KOREAN_ADDRESS.test(p.location) || p.location.split(',').length > 2)) bad.push('full street address');
      return bad.length ? { pass: false, detail: bad.join('; '), fix: b('Write the name in Western order (given name, family name; add a preferred name if you use one), city and country only, and the phone in international format (+82 10 …).', '이름은 서양식 순서(이름 성, 영어 이름이 있으면 함께), 주소는 도시와 나라만, 전화번호는 국제 형식(+82 10 …)으로 쓰세요.') } : ok;
    } })),
  gate('gpa-context', () => ({ id: 'native-gpa', weight: 1,
    title: b('GPA shown with its scale', '학점은 만점 기준과 함께'),
    run: (cv) => {
      const d = cv.education.map((e) => e.details).join('\n');
      return UNSCALED_GPA.test(d) ? { pass: false, fix: b('Show the scale ("3.9/4.5") with context such as class rank, or leave GPA out. Never convert it to a UK class or US GPA.', '학점은 만점 기준("3.9/4.5")과 석차 같은 맥락을 함께 쓰거나 빼세요. 영국 학위 등급이나 미국식 GPA로 임의 환산하지 마세요.') } : ok;
    } })),
  gate('interests', () => ({ id: 'native-interests', weight: 1,
    title: b('Interests say something concrete', '관심사는 구체적으로'),
    run: (cv) => {
      const m = GENERIC_INTERESTS.exec(cv.extras.interests);
      return m ? { pass: false, detail: m[0], fix: b('Remove generic hobbies (reading, travel, music). Keep an interest only if it shows something concrete, e.g. "Run a 2,000-member hiking club".', '독서·여행·음악 같은 일반적인 취미는 빼세요. "회원 2,000명 등산 동호회 운영"처럼 구체적인 것만 남기세요.') } : ok;
    } })),
  gate('employer-context', () => ({ id: 'native-employer', weight: 1,
    title: b('One line of context for Korean employers', '한국 회사는 한 줄 소개'),
    run: (cv) => {
      const miss = cv.experience.filter((e) => has(e.employer) && /korea|seoul|busan|incheon|pangyo|daejeon|daegu|suwon|seongnam/i.test(e.location) && !has(e.employerNote));
      return miss.length ? { pass: false, detail: miss.map((e) => e.employer).join(', '), fix: b('Recruiters abroad may not know this company. Add one line: sector, size and what it is known for.', '해외 리크루터는 이 회사를 모를 수 있습니다. 업종, 규모, 대표 사업을 한 줄로 덧붙이세요.') } : ok;
    } })),
  (s) => {
    const id = (['no-english-skill', 'test-only-if-required'] as StandardRuleId[]).find((r) => s.rules.some((x) => x.id === r));
    return id ? { id: 'native-english', weight: 2,
      title: b('English not listed as a skill', '영어를 스킬로 적지 않기'),
      run: (cv) => {
        const m = ENGLISH_SKILL.exec([cv.extras.languages, cv.extras.certifications, ...cv.skills].join('\n'));
        if (!m) return ok;
        if (cv.english?.required && /IELTS|TOEFL|PTE|Cambridge/i.test(m[0])) return ok;
        return { pass: false, detail: m[0], fix: b('Remove "English (…)" and TOEIC/OPIc. List Korean (native); add IELTS/TOEFL/PTE only if the job or visa requires it.', '"English (…)"와 TOEIC·OPIc은 빼세요. Korean (native)만 쓰고, IELTS·TOEFL·PTE는 채용이나 비자 요건일 때만 넣으세요.') };
      } } : null;
  },
  gate('currency', (s) => ({ id: 'native-currency', weight: 1,
    title: b(`Figures in ${s.currency.code}`, `금액은 ${s.currency.code}로`),
    run: (cv) => {
      const m = KRW.exec(allText(cv));
      return m ? { pass: false, detail: m[0], fix: b(`Convert won amounts to approximate ${s.currency.code} and mark them "c." (e.g. c. ${s.currency.symbol}1.2m). The Builder offers the conversion next to each bullet.`, `원화 금액은 대략적인 ${s.currency.code}로 환산하고 "c."를 붙이세요 (예: c. ${s.currency.symbol}1.2m). 빌더에서 불릿마다 환산을 제안합니다.`) } : ok;
    } })),
  gate('title-market', () => ({ id: 'native-title', weight: 2,
    title: b('Job titles a local recruiter would search for', '현지 리크루터가 검색하는 직함'),
    run: (cv) => {
      const bad = cv.experience.filter((e) => KOREAN_GRADE_TITLE.test(e.title) || HANGUL.test(e.title));
      return bad.length ? { pass: false, detail: bad.map((e) => e.title).join(', '), fix: b('Replace romanised Korean grades with the market title for your function and level (the title helper suggests honest ones). Keep the official title in the "official title" field for reference checks.', '로마자 직급 대신 직무와 수준에 맞는 현지 직함을 쓰세요 (직함 도우미가 과장 없는 직함을 추천합니다). 공식 직함은 레퍼런스 체크를 위해 "공식 직함" 칸에 남겨 두세요.') } : ok;
    } })),
];

/** The native-standard rules this country's standards file supports; rules without a source there are left out. */
export const nativeChecks = (s: CountryStandards): CheckRule[] => MAKERS.map((m) => m(s)).filter((x): x is CheckRule => !!x);
export { GPA_45 };
