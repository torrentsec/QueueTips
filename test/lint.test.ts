/** Lint engine unit test: 30 seeded Konglish/translated sentences must each be flagged, and autofix must clear them. */
import { ieltsCefr } from '../src/content/native';
import { lint, autofix, normaliseDate, convertKRW } from '../src/core/lint';
import { getCountry } from '../src/content/countries';
import { getStandards } from '../src/content/standards';
import { convertGBP } from '../src/core/spelling';
import type { CountryStandards, LintContext, StandardRuleId } from '../src/types';

const ALL: StandardRuleId[] = ['title-market', 'no-english-skill', 'test-only-if-required', 'local-certs', 'gpa-context', 'military', 'interests', 'currency', 'employer-context', 'name-contact', 'konglish', 'articles', 'tense', 'spelling', 'date-format', 'bullet-punctuation', 'register', 'superlatives', 'strong-verbs', 'quantify', 'over-claiming'];
const src = { publisher: 'test', title: 'test', url: 'https://example.invalid', lastChecked: '2026-12-11', verified: false };
const stub = (id: 'uk' | 'us'): CountryStandards => ({ ...getStandards(id), rules: ALL.map((r) => ({ id: r, rule: { en: r, ko: r }, source: src })) });
const ctx = (id: 'uk' | 'us', current = false, field: LintContext['field'] = 'bullet'): LintContext => ({ country: getCountry(id), standards: stub(id), field, current });

const CASES: [string, LintContext][] = [
  ['Responsible for managing a team of 5 engineers', ctx('uk')],
  ['In charge of the 3 regional sales channels', ctx('uk')],
  ['Was responsible for developing 12 REST APIs', ctx('uk')],
  ['Participated in the ERP migration for 400 users', ctx('uk')],
  ['Took part in the launch of 2 mobile apps', ctx('uk')],
  ['As a member of the TF team, cut costs by 15%', ctx('uk')],
  ['Built dashboards for sales, marketing, etc. used by 40 staff', ctx('uk')],
  ['Managed various projects worth £2m', ctx('uk')],
  ['Handphone: +82 10 1234 5678', ctx('uk', false, 'text')],
  ['Ran skill-up sessions for 20 junior analysts', ctx('uk')],
  ['Had meetings with 8 clients weekly to agree scope', ctx('uk')],
  ['Made a plan to cut onboarding time by 30%', ctx('uk')],
  ['Successfully delivered 4 releases on schedule', ctx('uk')],
  ['Actively supported 3 product launches', ctx('uk')],
  ['Delivered the best results in the 12-person team', ctx('uk')],
  ['Single-handedly grew revenue by 40%', ctx('uk')],
  ['Tried to reduce churn by 5% across 2 markets', ctx('uk')],
  ['I led a team of 6 designers', ctx('uk')],
  ['Worked on the payment system for 1 million users', ctx('uk')],
  ['Helped the team migrate 30 services to AWS', ctx('uk')],
  ['Managing a budget of £500k', ctx('uk')],
  ['Lead a team of 4 analysts', ctx('uk')],
  ['Developing 5 microservices for the payments platform', ctx('uk', true)],
  ['Optimized 20 SQL queries, cutting load time by 50%', ctx('uk')],
  ['Analysed churn for 3 product lines', ctx('us')],
  ['Achieved outstanding growth of 25% in 2 quarters', ctx('us')],
  ['Conducted meetings with 10 stakeholders to set the 2025 roadmap', ctx('us')],
  ['Responsible for the 6 vendor contracts', ctx('us', true)],
  ['Participated in 3 hiring panels per month', ctx('us')],
  ['Supported the colour refresh of 15 retail stores', ctx('us')],
];

let fail = 0;
CASES.forEach(([text, c], n) => {
  const issues = lint(text, c);
  const fixed = autofix(text, c);
  const after = lint(fixed, c);
  const ok = issues.length > 0 && after.length === 0;
  if (!ok) fail++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${String(n + 1).padStart(2)} [${issues.map((i) => i.rule).join(',')}] "${text}" -> "${fixed}"${after.length ? '  still: ' + after.map((i) => i.rule).join(',') : ''}`);
});
const eq = (a: unknown, b: unknown, label: string) => { if (a !== b) { fail++; console.log(`FAIL ${label}: ${a} !== ${b}`); } };
eq(normaliseDate('2021.03'), 'Mar 2021', 'date 2021.03');
eq(normaliseDate('2021년 3월'), 'Mar 2021', 'date ko');
eq(normaliseDate('03/2021'), 'Mar 2021', 'date mm/yyyy');
eq(convertKRW('Managed a ₩850만 budget', 1850, '£')?.replacement, 'c. £4,595', 'krw 만');
eq(convertKRW('Managed a 20억 원 budget', 1850, '£')?.replacement, 'c. £1.1m', 'krw 억');
eq(lint('Led a team of 6 engineers to cut costs by 15%', ctx('uk')).length, 0, 'clean sentence passes');
eq(convertGBP('saving c. £1.4m a year', getCountry('us')), 'saving ~$1.9M a year', 'gbp->usd');
eq(convertGBP('a £500k budget', getCountry('au')), 'a c. A$1m budget', 'gbp->aud');
const rules = (x: string, c = ctx('uk')) => lint(x, c).map((i) => i.rule).join(',');
eq(rules('Handled customer complaints'), 'strong-verbs', 'duty-only flagged');
eq(rules('Handled 40 complaints a week and resolved 92% at first contact'), '', 'duty with result passes');
eq(rules('Managed day-to-day operations of the warehouse'), 'strong-verbs', 'day-to-day flagged');
eq(rules('Hardworking analyst seeking a challenging role'), 'register,register', 'cliches flagged');
eq(ieltsCefr('7.5'), 'C1', 'ielts 7.5 -> C1'); eq(ieltsCefr('6.5'), 'B2', 'ielts 6.5 -> B2'); eq(ieltsCefr('8.5'), 'C2', 'ielts 8.5 -> C2'); eq(ieltsCefr('x'), null, 'ielts junk');
console.log(fail ? `${fail} failure(s)` : `all ${CASES.length} sentences + helpers pass`);
process.exit(fail ? 1 : 0);
