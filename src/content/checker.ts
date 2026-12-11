/**
 * Rules for every CV
 * ==================
 *
 * The CV check rules that apply whatever the country or role: contact details, no Korean-style
 * personal data (photo, age, family), a profile, numbers in bullets, no first person, and
 * sensible bullet length and count. Each rule has a weight (how much it
 * counts towards the score), a test, and advice in both languages.
 *
 * Country rules are in ./countries/rules.ts, role rules in each role profile, and the language
 * check in core/lintcheck.ts. core/check.ts runs them all.
 */

import type { CV, CheckRule } from '../types';

const words = (s: string): string[] => s.trim().split(/\s+/).filter(Boolean);
/** Every non-empty bullet in every job, trimmed. */
export const allBullets = (cv: CV): string[] =>
  cv.experience.flatMap((e) => e.bullets.map((b) => b.trim()).filter(Boolean));

/** All the text on a CV in one string, for rules that search the whole CV (spelling, work rights, photo…). */
export function allText(cv: CV): string {
  const p = cv.profile;
  return [
    ...Object.values(p),
    ...cv.experience.flatMap((e) => [e.title, e.employer, e.employerNote, e.location, ...e.bullets]),
    ...cv.education.flatMap((e) => [e.qualification, e.institution, e.location, e.details]),
    ...cv.skills,
    ...Object.values(cv.extras),
  ].join('\n');
}

const PERSONAL: [string, RegExp][] = [
  ['date of birth', /date of birth|\bDOB\b|\bborn\b|생년월일|\d{4}\s*년\s*생/iu],
  ['age', /\bage\b|\baged\s+\d+|나이|만\s*\d+\s*세/iu],
  ['marital status', /marital|\bmarried\b|\bsingle\b|결혼|기혼|미혼/iu],
  ['gender', /\bgender\b|\bmale\b|\bfemale\b|성별/iu],
  ['military', /military service|병역|군필|미필|전역/iu],
  ['photo', /\bphoto(graph)?\b|사진/iu],
  ['family', /\bfamily\b|\bfather\b|\bmother\b|\bsiblings?\b|가족|부모|형제/iu],
];


const FIRST_PERSON = /(^|[\s,;:(])(I|my|me|I'm|I've|I'll)(?=$|[\s,.;:!)])/;

/** Rules that hold in every country. Length, spelling, referees and work rights come from the CountryProfile. */
export const CHECK_RULES: CheckRule[] = [
  {
    id: 'personal-data',
    weight: 15,
    title: { en: 'No personal data (age, family, photo...)', ko: '개인 정보 없음 (나이, 가족, 사진 등)' },
    run: (cv) => {
      const text = allText(cv);
      const found = PERSONAL.filter(([, re]) => re.test(text)).map(([n]) => n);
      return {
        pass: found.length === 0,
        fix: {
          en: 'Remove date of birth, age, marital status, gender, military service, photo and family details. They are not needed and can cause bias.',
          ko: '생년월일, 나이, 결혼 여부, 성별, 병역, 사진, 가족 정보를 삭제하세요. 필요하지 않고 편견을 줄 수 있어요.',
        },
        detail: found.length ? `Possible personal data: ${found.join(', ')}` : undefined,
      };
    },
  },
  {
    id: 'profile',
    weight: 12,
    title: { en: 'Profile summary of 30 to 120 words', ko: '프로필 요약 30~120단어' },
    run: (cv) => {
      const n = words(cv.profile.summary).length;
      return {
        pass: n >= 30 && n <= 120,
        fix: {
          en: 'Write a personal profile of 30 to 120 words: who you are, your strongest evidence, and the role you want.',
          ko: '30~120단어의 프로필을 쓰세요. 나는 누구인지, 가장 강한 근거, 원하는 직무를 담으세요.',
        },
        detail: n === 0 ? 'Profile is empty.' : `Profile has ${n} words.`,
      };
    },
  },
  {
    id: 'numbers',
    weight: 12,
    title: { en: 'Numbers in bullets (at least 50%)', ko: '불릿에 숫자 포함 (50% 이상)' },
    run: (cv) => {
      const b = allBullets(cv);
      const withNum = b.filter((x) => /\d/.test(x)).length;
      const pass = b.length > 0 && withNum / b.length >= 0.5;
      return {
        pass,
        fix: {
          en: 'Add figures where honest: %, money, team size, volume, time saved. Aim for half of your bullets.',
          ko: '정직하게 가능한 곳에 %, 금액, 팀 규모, 건수, 절약한 시간 같은 숫자를 넣으세요. 불릿의 절반 이상이 목표예요.',
        },
        detail: b.length ? `${withNum} of ${b.length} bullets contain a number.` : 'No bullets found.',
      };
    },
  },
  {
    id: 'first-person',
    weight: 8,
    title: { en: 'No "I" or "my" in bullets', ko: '불릿에 "I", "my" 없음' },
    run: (cv) => {
      const bad = allBullets(cv).filter((b) => FIRST_PERSON.test(b));
      return {
        pass: bad.length === 0,
        fix: {
          en: 'Start bullets with a verb and drop "I" and "my": "Led a team of 5" instead of "I led my team of 5".',
          ko: '"I led my team"이 아니라 "Led a team of 5"처럼 동사로 시작하고 I, my는 빼세요.',
        },
        detail: bad.length ? `${bad.length} bullet(s), e.g. "${bad[0].slice(0, 60)}"` : undefined,
      };
    },
  },
  {
    id: 'contact',
    weight: 7,
    title: { en: 'Email and phone present', ko: '이메일과 전화번호 있음' },
    run: (cv) => {
      const email = /\S+@\S+\.\S+/.test(cv.profile.email);
      const phone = cv.profile.phone.replace(/\D/g, '').length >= 7;
      const missing = [email ? '' : 'email', phone ? '' : 'phone'].filter(Boolean);
      return {
        pass: email && phone,
        fix: {
          en: 'Add a professional email and a phone number with country code (+44 or +82).',
          ko: '업무용 이메일과 국가 번호가 포함된 전화번호(+44 또는 +82)를 넣으세요.',
        },
        detail: missing.length ? `Missing: ${missing.join(', ')}` : undefined,
      };
    },
  },
  {
    id: 'bullet-length',
    weight: 8,
    title: { en: 'Bullets under 35 words', ko: '불릿 35단어 이하' },
    run: (cv) => {
      const long = allBullets(cv).filter((b) => words(b).length > 35);
      return {
        pass: long.length === 0,
        fix: {
          en: 'Shorten long bullets to one or two lines (about 15 to 25 words). Split into two bullets if needed.',
          ko: '긴 불릿은 한두 줄(15~25단어)로 줄이거나 두 개로 나누세요.',
        },
        detail: long.length ? `${long.length} long bullet(s), e.g. "${long[0].slice(0, 60)}..."` : undefined,
      };
    },
  },
  {
    id: 'bullet-count',
    weight: 12,
    title: { en: 'Each role has 2+ bullets', ko: '각 경력에 불릿 2개 이상' },
    run: (cv) => {
      const thin = cv.experience.filter((e) => e.bullets.map((b) => b.trim()).filter(Boolean).length < 2);
      const names = thin.map((e) => e.employer || e.title || 'Untitled role');
      return {
        pass: cv.experience.length > 0 && thin.length === 0,
        fix: {
          en: 'Give every role at least two achievement bullets (three to five for recent roles).',
          ko: '모든 경력에 성과 불릿을 최소 2개 쓰세요. 최근 경력은 3~5개가 좋아요.',
        },
        detail: cv.experience.length === 0 ? 'No experience entered.' : names.length ? `Too few bullets: ${names.join(', ')}` : undefined,
      };
    },
  },
];
