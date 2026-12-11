/**
 * Unit tests for the small core modules that pages used to do inline: CV editing helpers,
 * builder steps, cover letter lines, the phrase bank, fix targets, the import review and
 * the rewriter's advice. Run as part of `npm test`.
 */
import { addSkill, appendBullet, emptyCV, emptyExperience, jobName, moveEntry } from '../src/core/model';
import { builderSteps, stepDone } from '../src/core/builderSteps';
import { EMPTY_COVER, coverLines, coverWordCount } from '../src/core/coverLetter';
import { filterPairs, phrasePairs } from '../src/core/phrases';
import { fixTargetFor } from '../src/core/fixTarget';
import { reviewImport } from '../src/core/importReview';
import { bulletAdvice, finishedBullet } from '../src/core/bulletAdvice';
import { emptyParts } from '../src/core/rewrite';
import { getCountry } from '../src/content/countries';
import { getStandards } from '../src/content/standards';
import { getRole } from '../src/content/roles';
import { EXEMPLARS } from '../src/content/exemplars';
import type { CheckRule } from '../src/types';

let fail = 0;
const ok = (cond: boolean, label: string): void => { if (!cond) { fail++; console.log(`FAIL ${label}`); } };

/* ---- model ---- */
{
  const cv = emptyCV();
  ok(appendBullet(cv, -1, 'Built X') === 0 && cv.experience.length === 1, 'appendBullet creates a job when there is none');
  cv.experience[0].bullets.push('  ');
  appendBullet(cv, 0, 'Built Y');
  ok(cv.experience[0].bullets.join('|') === 'Built X|Built Y', 'appendBullet drops empty bullets');
  ok(jobName(cv, 0) === '#1', 'jobName falls back to the position');
  cv.experience[0].employer = 'Coupang';
  ok(jobName(cv, 0) === 'Coupang', 'jobName uses the employer when there is no title');
  ok(addSkill(cv, 'SQL') && !addSkill(cv, ' sql ') && cv.skills.length === 1, 'addSkill ignores case and spaces');
  const items = ['a', 'b', 'c'];
  ok(moveEntry(items, 0, 'up') === null, 'moveEntry stops at the top');
  ok(moveEntry(items, 0, 'down') === 1 && items.join('') === 'bac', 'moveEntry swaps with the neighbour');
}

/* ---- builder steps ---- */
{
  const cv = emptyCV();
  const steps = builderSteps(getRole('data'));
  ok(steps[0] === 'country' && steps[1] === 'role' && steps[steps.length - 1] === 'layout', 'steps start with country and role and end with layout');
  ok(!stepDone(cv, 'experience'), 'experience is not done when empty');
  cv.experience.push({ ...emptyExperience(), title: 'Analyst', bullets: ['One', 'Two'] });
  ok(stepDone(cv, 'experience'), 'experience is done with a title and two bullets');
}

/* ---- cover letter ---- */
{
  const uk = getCountry('uk');
  const unknown = coverLines(EMPTY_COVER, uk);
  ok(unknown.greeting === uk.coverLetter.greetingUnknown && unknown.signOff === uk.coverLetter.signOffUnknown, 'unknown reader: neutral greeting and sign-off');
  const known = coverLines({ ...EMPTY_COVER, recipientName: 'Ms Smith', company: 'Acme' }, uk);
  ok(known.greeting === 'Dear Ms Smith,' && known.recipient.join('|') === 'Ms Smith|Acme', 'known reader: named greeting and address');
  ok(coverWordCount({ ...EMPTY_COVER, opening: 'one two', body: 'three', closing: '' }) === 3, 'word count covers the written parts');
}

/* ---- phrase bank ---- */
{
  const role = getRole('data');
  const pairs = phrasePairs(role, EXEMPLARS.data, (level, title) => `${level}:${title}`, (s) => s);
  ok(pairs.length > role.phraseBank.length, 'phrase bank includes example CV bullets');
  ok(pairs.some((p) => p.before.startsWith('graduate:')), 'example bullets are labelled with their level');
  ok(filterPairs(pairs, '  ').length === pairs.length, 'blank query keeps everything');
  ok(filterPairs(pairs, 'SQL').every((p) => /sql/i.test(p.before + p.after)), 'query filters both sides');
}

/* ---- fix targets ---- */
{
  const rule = (id: string, en: string): CheckRule => ({ id, weight: 1, title: { en, ko: en }, run: () => ({ pass: true, fix: { en: '', ko: '' } }) });
  const length = fixTargetFor(rule('length', '2 pages or fewer'));
  ok(length.step === 'layout', 'page length is fixed on the layout step');
  const rights = fixTargetFor(rule('work-rights', 'Work rights in UK stated'));
  ok(rights.step === 'profile' && rights.field === 'profile.rightToWork', 'work rights opens the right-to-work field');
  const referees = fixTargetFor(rule('referees', 'Two referees with contact details'));
  ok(referees.step === 'extras' && referees.field === 'referees', 'referees open the referee switch');
  ok(fixTargetFor(rule('mystery', 'Something new')).field === 'experience.0.bullets', 'unknown rules go to the bullets');
}

/* ---- import review ---- */
{
  const review = reviewImport('이력서\n성명: 김민지\n사진 첨부\n토익 900\n경력사항\n2019.03 ~ 현재 | (주)카카오 | 대리 | 서비스 기획');
  ok(review.removed.some((m) => m.flag.id === 'photo'), 'a photo is listed as left out');
  ok(!review.fixes.some((m) => m.flag.id === 'toeic'), 'TOEIC is not repeated as a fix (the parser lists it)');
  ok((review.cv.experience?.length ?? 0) === 1, 'the job is parsed');
}

/* ---- rewriter advice ---- */
{
  const uk = getCountry('uk');
  const settings = { country: uk, standards: getStandards('uk'), current: false };
  const parts = { ...emptyParts(), verb: 'lead', what: 'a supplier review', dir: 'down' as const, pct: '8' };
  const text = finishedBullet(parts, settings);
  ok(bulletAdvice(text, parts, settings).some((n) => n.kind === 'need-metric'), 'a change with no metric asks what changed');
  const krw = { ...parts, metric: 'unit costs', worth: '3억' };
  ok(bulletAdvice(finishedBullet(krw, settings), krw, settings).some((n) => n.kind === 'krw'), 'won amounts are flagged');
  const good = { ...parts, metric: 'unit costs' };
  ok(bulletAdvice(finishedBullet(good, settings), good, settings).length === 0, 'a complete bullet has no advice');
  const us = { country: getCountry('us'), standards: getStandards('us'), current: false };
  ok(/organized/i.test(finishedBullet({ ...emptyParts(), verb: 'organise', what: 'a hackathon' }, us)), 'US spelling in the finished bullet');
}

if (fail) { console.log(`${fail} core test(s) failed`); process.exit(1); }
console.log('core modules: all pass');
