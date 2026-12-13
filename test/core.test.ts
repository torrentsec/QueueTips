/**
 * Unit tests for the small core modules that pages used to do inline: CV editing helpers,
 * builder steps, cover letter lines, the phrase bank, fix targets, the import review and
 * the rewriter's advice, backups, referees, keyword scores, sources, example counts and hash
 * routing. Run as part of `npm test`.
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
import { EXAMPLE_COUNT, EXAMPLE_ROLE_COUNT, levelsFor } from '../src/content/exemplars';
import { UI } from '../src/content/ui';
import { EXEMPLAR_LEVELS } from '../src/types';
import { BackupError, parseBackup, serialiseBackup } from '../src/core/backup';
import { setAtPath } from '../src/core/cvPath';
import { refereePlan } from '../src/core/cvContext';
import { summariseMatch, type Keyword } from '../src/core/keywords';
import { countrySources } from '../src/core/sources';
import { pageChanged, parseHash } from '../src/core/hashRoute';
import { isPrepPath, modulePath, parsePrepPath, prepPath } from '../src/core/prepRoute';
import { MODULE_SLUGS } from '../src/content/interview/schema';
import type { CheckRule, Referee } from '../src/types';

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
  ok(rights.step === 'profile' && rights.field.kind === 'input' && rights.field.path === 'profile.rightToWork', 'work rights opens the right-to-work field');
  const referees = fixTargetFor(rule('referees', 'Two referees with contact details'));
  ok(referees.step === 'extras' && referees.field.kind === 'refereeSwitch', 'referees open the referee switch');
  ok(JSON.stringify(fixTargetFor(rule('mystery', 'Something new')).field) === JSON.stringify({ kind: 'input', path: 'experience.0.bullets' }), 'unknown rules go to the bullets');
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

/* ---- import review: the duty-list flag ---- */
{
  const parsed = reviewImport('경력사항\n2019.03 ~ 현재 | (주)카카오 | 대리\n담당 업무: 결제 시스템 개선');
  ok(parsed.report.koreanBullets > 0 && !parsed.fixes.some((m) => m.flag.id === 'duty-list'), 'duty list not repeated once the parser lists the Korean bullets');
  const english = reviewImport('Responsible for payroll for 200 staff');
  ok(english.fixes.some((m) => m.flag.id === 'duty-list'), 'duty list flagged when there are no Korean bullets');
}

/* ---- backup ---- */
{
  const problem = (text: string): string => { try { parseBackup(text); return 'none'; } catch (e) { return e instanceof BackupError ? e.problem : 'other'; } };
  ok(problem('{nope') === 'not-json', 'broken JSON is not-json');
  ok(problem('{"kind":"something-else","cvs":[]}') === 'not-backup', 'another JSON file is not-backup');
  ok(problem('{"kind":"queuetips-backup","version":1,"cvs":[{"id":1}]}') === 'no-cvs', 'a backup with no valid CV is no-cvs');
  const cv = emptyCV('Mine');
  const restored = parseBackup(serialiseBackup([cv, { broken: true } as never]));
  ok(restored.length === 1 && restored[0].label === 'Mine' && restored[0].id !== cv.id, 'valid CVs restore with a fresh id; broken ones are skipped');
}

/* ---- setAtPath ---- */
{
  const cv = emptyCV();
  cv.experience.push(emptyExperience());
  setAtPath(cv, 'profile.summary', 'Hello');
  setAtPath(cv, 'experience.0.bullets', 'One\nTwo');
  setAtPath(cv, 'skills', 'SQL\nPython');
  ok(cv.profile.summary === 'Hello', 'setAtPath sets text');
  ok(cv.experience[0].bullets.join('|') === 'One|Two' && cv.skills.join('|') === 'SQL|Python', 'setAtPath splits bullets and skills into lines');
}

/* ---- referees ---- */
{
  const ref = (name: string): Referee => ({ id: name || 'x', name, title: '', organisation: '', email: '', phone: '', relationship: '' });
  const cv = emptyCV();
  cv.referees = { list: [ref('Kim'), ref('  ')] };
  const au = refereePlan(cv, getCountry('au'));
  ok(au.list.length === 1 && !au.referencesLine, 'Australia lists named referees by default');
  ok(refereePlan(cv, getCountry('uk')).list.length === 0 && refereePlan(cv, getCountry('uk')).referencesLine, 'the UK keeps the on-request line by default');
  cv.referees.enabled = true;
  ok(refereePlan(cv, getCountry('uk')).list.length === 1, 'the UK lists referees when switched on');
  const us = refereePlan(cv, getCountry('us'));
  ok(us.list.length === 0 && !us.referencesLine, 'the US never shows referees or the line');
}

/* ---- keyword summary ---- */
{
  const kw = (term: string, found: boolean, kind: Keyword['kind'] = 'skill'): Keyword => ({ term, kind, count: 1, found });
  const summary = summariseMatch([kw('SQL', true), kw('Python', false), kw('roadmap', false, 'term'), kw('Excel', true)]);
  ok(summary.percent === 50 && summary.tone === 'ok', '2 of 4 found is 50%, ok');
  ok(summary.missingCore.map((k) => k.term).join() === 'Python' && summary.missingTerms.map((k) => k.term).join() === 'roadmap', 'missing keywords split into core and terms');
  ok(summariseMatch([kw('SQL', true)]).tone === 'good' && summariseMatch([kw('SQL', false)]).tone === 'bad', 'tone thresholds');
  ok(summariseMatch([]).percent === 0, 'an empty list scores 0 without dividing by zero');
}

/* ---- sources ---- */
{
  const uk = getCountry('uk');
  const sources = countrySources(uk, getStandards('uk'), (l) => l.en);
  const urls = sources.map((s) => s.url);
  ok(sources.length > 0 && new Set(urls).size === urls.length, 'sources are listed once each');
  ok(sources.every((s) => /^https:\/\//.test(s.url) && s.label.length > 0), 'every source has a label and an https link');
}

/* ---- example counts ---- */
{
  // Every role has an example at every level, so the count is roles × levels (11 × 4 = 44).
  ok(Object.values(EXEMPLARS).every((examples) => levelsFor(examples).length === EXEMPLAR_LEVELS.length), 'every role has every level');
  ok(EXAMPLE_COUNT === EXAMPLE_ROLE_COUNT * EXEMPLAR_LEVELS.length && EXAMPLE_COUNT === 44, `EXAMPLE_COUNT is roles × levels (${EXAMPLE_COUNT})`);
  ok(['en', 'ko'].every((lang) => UI.ex.link[lang as 'en' | 'ko'].includes('{n}') && UI.ex.link[lang as 'en' | 'ko'].includes('{r}')), 'the home link fills in both counts');
}

/* ---- hash routing ---- */
{
  ok(parseHash('').page === '' && parseHash('#/').page === '', 'no hash and #/ are the home page');
  const p = parseHash('#/examples/data%20analyst');
  ok(p.page === 'examples' && p.arg === 'data analyst', 'parseHash decodes the argument');
  ok(parseHash('#/examples/%E0%A4%A').arg === '%E0%A4%A', 'a badly encoded argument is kept as typed, not thrown');
  ok(pageChanged('', '#/'), 'no hash to #/ counts as a change (focus moves to the heading)');
  ok(!pageChanged('', '#'), "'' and # are both no hash");
  ok(!pageChanged('#/examples/a', '#/examples/b'), 'same page with a different argument is not a page change');
  ok(pageChanged('#/builder', '#/check'), 'a different page is a change');
}

/* ---- interview-prep paths ---- */
{
  const same = (a: unknown, b: unknown): boolean => JSON.stringify(a) === JSON.stringify(b);
  ok(same(parsePrepPath('/interview-prep'), { page: 'hub' }) && same(parsePrepPath('/interview-prep/'), { page: 'hub' }), 'the hub, with or without a trailing slash');
  ok(same(parsePrepPath('/interview-prep/practice'), { page: 'practice' }), 'the practice page');
  ok(same(parsePrepPath('/interview-prep/case-interviews'), { page: 'module', slug: 'case-interviews' }), 'the fundamentals module');
  ok(same(parsePrepPath('/interview-prep/specialisms/m-and-a'), { page: 'module', slug: 'm-and-a' }), 'a specialism module');
  ok(same(parsePrepPath('/interview-prep/specialisms/m-and-a/'), { page: 'module', slug: 'm-and-a' }), 'a specialism with a trailing slash');
  for (const bad of ['/interview-prep/m-and-a', '/interview-prep/specialisms/nope', '/interview-prep/specialisms/case-interviews', '/interview-prep/specialisms',
    '/interview-prep/practice/x', '/interview-prep/specialisms/m-and-a/x', '/interview-prep/%E0%A4%A', '/interview-prep/Practice', '/other']) {
    ok(parsePrepPath(bad).page === 'not-found', `${bad} is not-found`);
  }
  ok(isPrepPath('/interview-prep') && isPrepPath('/interview-prep/x') && !isPrepPath('/interview-prepx') && !isPrepPath('/') && !isPrepPath('/index.html'), 'isPrepPath matches the section only');
  ok(MODULE_SLUGS.every((slug) => { const p = parsePrepPath(modulePath(slug)); return p.page === 'module' && p.slug === slug; }), 'modulePath round-trips for every module');
  ok(prepPath({ page: 'not-found' }) === '/interview-prep' && prepPath({ page: 'practice' }) === '/interview-prep/practice', 'prepPath builds paths');
}

if (fail) { console.log(`${fail} core test(s) failed`); process.exit(1); }
console.log('core modules: all pass');
