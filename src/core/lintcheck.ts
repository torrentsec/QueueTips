/**
 * The language check as a CV rule
 * ================================
 *
 * Wraps the language lint (./lint.ts) as one rule for the CV check page: it runs the lint over
 * the profile summary and every bullet, and fails if any line has an issue, listing the first six.
 * Kept separate from content/checker.ts because it needs the lint engine, which is core logic.
 */

import type { CheckRule } from '../types';
import { lint } from './lint';
import { countryOf, standardsOf } from './cvContext';
import { isCurrent } from '../content/native';

/** Checker entry that runs the language lint over the profile and every bullet. */
export const lintCheck: CheckRule = {
  id: 'native-lint', weight: 3,
  title: { en: 'Reads as native English (no translated phrasing)', ko: '번역투 없이 자연스러운 영어' },
  run: (cv) => {
    const country = countryOf(cv), standards = standardsOf(cv);
    const found: string[] = [];
    if (cv.profile.summary.trim()) lint(cv.profile.summary, { country, standards, field: 'profile' }).forEach((i) => found.push(cv.profile.summary.slice(i.start, i.end) || i.rule));
    for (const e of cv.experience) {
      const bs = e.bullets.map((b) => b.trim()).filter(Boolean);
      bs.forEach((b, k) => lint(b, { country, standards, field: 'bullet', current: isCurrent(e), siblings: bs.filter((_, j) => j !== k) })
        .forEach((i) => found.push(i.rule === 'quantify' ? `vague: "${b.slice(0, 40)}…"` : `"${b.slice(i.start, i.end).trim() || i.rule}"`)));
    }
    return found.length
      ? { pass: false, detail: found.slice(0, 6).join(', ') + (found.length > 6 ? ` +${found.length - 6}` : ''),
        fix: { en: `${found.length} phrase(s) read as translated or vague. Open the Builder: each one has a native rewrite under the field.`, ko: `번역투이거나 모호한 표현이 ${found.length}개 있습니다. 빌더의 각 항목 아래에서 자연스러운 대안을 눌러 고치세요.` } }
      : { pass: true, fix: { en: '', ko: '' } };
  },
};
