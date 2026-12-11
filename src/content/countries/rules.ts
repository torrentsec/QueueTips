/**
 * Country rule factories
 * ======================
 *
 * Small functions that build the country-specific CV check rules (page length, spelling, work
 * rights, referees), so every country profile states its rules the same way and only the numbers
 * and wording differ.
 */

import type { CheckRule, CountryProfile, RefereesMode, Spelling } from '../../types';
import { allText } from '../checker';
import { foreignSpellings, spellingName } from '../../core/spelling';

/** Country rule factories, so every CountryProfile states its rules the same way. */
export const lengthRule = (maxPages: number, docName: string): CheckRule => ({
  id: 'length', weight: 10,
  title: { en: `${maxPages} pages or fewer`, ko: `${maxPages}페이지 이하` },
  run: (_cv, ctx) => ({
    pass: ctx.pages <= maxPages,
    fix: {
      en: `Cut the ${docName} to ${maxPages} pages: drop old or irrelevant roles, shorten bullets, or switch to the Compact template.`,
      ko: `${maxPages}페이지 이하로 줄이세요. 오래되었거나 관련 없는 경력을 정리하고 불릿을 줄이거나 Compact 템플릿을 사용하세요.`,
    },
    detail: `Estimated pages: ${ctx.pages}`,
  }),
});

/** Rule: the CV uses the country's spelling (British, American or Canadian), with the words to change. */
export const spellingRule = (spelling: Spelling): CheckRule => ({
  id: 'spelling', weight: 8,
  title: { en: `${spellingName(spelling).en} spelling`, ko: `${spellingName(spelling).ko} 철자` },
  run: (cv) => {
    const found = foreignSpellings(allText(cv), spelling);
    return {
      pass: found.length === 0,
      fix: spelling === 'en-CA'
        ? { en: 'Use Canadian spelling (-ize and "program", but -our and -re) and set your spell checker to English (Canada).', ko: '캐나다식 철자(-ize, program, 그러나 -our, -re)를 쓰고 맞춤법 검사 언어를 English (Canada)로 설정하세요.' }
        : spelling === 'en-US'
        ? { en: 'Use US spelling (-ize, -or, -er) and set your spell checker to English (US).', ko: '미국식 철자(-ize, -or, -er)를 쓰고 맞춤법 검사 언어를 English (US)로 설정하세요.' }
        : { en: 'Use British spelling (-ise, -our, -re) and set your spell checker to English (UK).', ko: '영국식 철자(-ise, -our, -re)를 쓰고 맞춤법 검사 언어를 English (UK)로 설정하세요.' },
      detail: found.length ? `Change: ${found.slice(0, 8).join('; ')}` : undefined,
    };
  },
});

/** Rule: the CV says whether the person can work in the country (a visa line, or wording such as "right to work"). */
export const workRightsRule = (countryShort: string): CheckRule => ({
  id: 'work-rights', weight: 8,
  title: { en: `Work rights in ${countryShort} stated`, ko: `${countryShort} 근무 자격 명시` },
  run: (cv) => ({
    pass: cv.profile.rightToWork.trim().length > 0 || /\bvisa\b|right to work|work rights|work permit|authori[sz]ed to work|permanent resident|citizen/i.test(allText(cv)),
    fix: {
      en: `Add one line about your right to work in ${countryShort} (visa type and expiry, or "no sponsorship required"). Use the Work rights options in the builder.`,
      ko: `${countryShort} 취업 자격(비자 종류와 만료일, 또는 스폰서십 불필요)을 한 줄로 쓰세요. 빌더의 근무 자격 문구를 활용하세요.`,
    },
  }),
});

/** Rule: referees follow the country's convention: two with contacts (AU, NZ), "on request" (UK, CA), or none (US). */
export const refereesRule = (mode: RefereesMode): CheckRule => ({
  id: 'referees', weight: 5,
  title: mode === 'with-contacts' ? { en: 'Two referees with contact details', ko: '연락처가 있는 추천인 2명' }
    : mode === 'omit' ? { en: 'No references line', ko: '추천인 문구 생략' } : { en: 'References handled', ko: '추천인 처리' },
  run: (cv) => {
    const list = (cv.referees?.list ?? []).filter((r) => r.name.trim() && (r.email.trim() || r.phone.trim()));
    if (mode === 'with-contacts') return {
      pass: cv.referees?.enabled !== false && list.length >= 2,
      fix: { en: 'Add two referees (usually recent managers) with title, organisation, email and phone. Ask them first.', ko: '최근 상사 등 추천인 2명의 직함, 회사, 이메일, 전화번호를 넣으세요. 미리 동의를 받으세요.' },
      detail: `${list.length} referee(s) with contact details.`,
    };
    // The renderer drops references for 'omit' countries, so this only explains the convention.
    if (mode === 'omit') return {
      pass: true,
      fix: { en: 'References are left off automatically; employers ask for them later.', ko: '추천인은 자동으로 빠집니다. 필요하면 나중에 요청합니다.' },
    };
    return { pass: true, fix: { en: '"References available on request" is optional.', ko: '"References available on request"는 선택 사항입니다.' } };
  },
});

/** Standard set every country uses. */
export const standardChecks = (c: Pick<CountryProfile, 'maxPages' | 'docName' | 'spelling' | 'short' | 'referees'>): CheckRule[] =>
  [lengthRule(c.maxPages, c.docName), spellingRule(c.spelling), workRightsRule(c.short), refereesRule(c.referees)];
