import { buildBullet, emptyParts, money, verbForm, verbHints } from '../src/core/rewrite';

let fail = 0;
const eq = (got: string, want: string, label: string) => { if (got !== want) { fail++; console.log(`FAIL ${label}\n  got:  ${got}\n  want: ${want}`); } };
const P = (o: Partial<ReturnType<typeof emptyParts>>) => ({ ...emptyParts(), ...o });
eq(buildBullet(P({ verb: 'automate', what: 'the weekly sales report', scale: '12 regional managers', how: 'Python and SQL', dir: 'down', metric: 'preparation time', from: '2 days', to: '3 hours' })),
  'Automated the weekly sales report for 12 regional managers using Python and SQL, cutting the preparation time from 2 days to 3 hours', 'full past-tense bullet');
eq(buildBullet(P({ verb: 'lead', what: 'a supplier review', scale: 'across 3 markets', dir: 'down', metric: 'unit costs', pct: '8%', worth: '120000', estimate: true })),
  'Led a supplier review across 3 markets, cutting unit costs by 8%, worth about £120k a year', 'irregular verb, %, money estimate');
eq(buildBullet(P({ verb: 'design', what: 'a referral programme', dir: 'up', metric: 'sign-ups', pct: '15', current: true }), '$'),
  'Designed a referral programme, raising sign-ups by 15%', 'a result is written in the past even in the current job');
eq(buildBullet(P({ verb: 'design', what: 'the referral programme', current: true })), 'Design the referral programme', 'present tense for current role with no result');
eq(buildBullet(P({ verb: 'renegotiate', what: 'courier contracts', dir: 'down', worth: '1500000', per: 'once' }), '$'),
  'Renegotiated courier contracts, saving $1.5M', 'saving with no metric');
eq(buildBullet(P({ verb: 'set up', what: 'an onboarding programme', how: 'with HR' })), 'Set up an onboarding programme with HR', 'phrasal verb, how with preposition');
eq(buildBullet(P({})), '', 'empty');
eq(buildBullet(P({ verb: 'cut', what: 'courier costs', dir: 'down', pct: '8' })), 'Cut courier costs by 8%', 'change verb needs no metric');
eq(buildBullet(P({ verb: 'build', what: 'a dashboard', dir: 'up', pct: '8' })), 'Built a dashboard', 'no metric: no "it" clause');
eq(buildBullet(P({ verb: 'improve', what: 'onboarding', dir: 'up', metric: 'satisfaction score', pct: '12 points' })), 'Improved onboarding, raising the satisfaction score by 12 points', 'text amount kept, the before singular metric');
eq(buildBullet(P({ verb: 'Led', what: 'a team of 5' })), 'Led a team of 5', 'typed past verb not doubled');
eq(buildBullet(P({ verb: 'Overhauled', what: 'billing' })), 'Overhauled billing', 'typed past regular verb kept');
eq(buildBullet(P({ verb: 'improve', what: 'support', how: 'introducing a triage rota' })), 'Improved support by introducing a triage rota', 'gerund takes by');
eq(buildBullet(P({ verb: 'launch', what: 'the app', scale: '4 markets' })), 'Launched the app across 4 markets', 'markets take across');
eq(buildBullet(P({ verb: 'win', what: 'a contract', worth: '3억' })), 'Won a contract', 'won amounts are not printed after £');
eq(money('999999'), '1m', 'rounds before choosing unit');
eq(money('999999', '$'), '1M', 'US style M');
eq(verbForm('plan', false), 'Planned', 'doubling');
eq(money('£2,000'), '2,000', 'small money kept');
eq(verbHints('신규 서비스 런칭 캠페인 기획 및 운영 담당').join(','), 'plan,design,develop,run,manage,launch', 'Korean duty words suggest verbs');
console.log(fail ? `${fail} failure(s)` : 'bullet rewriter: all pass');
process.exit(fail ? 1 : 0);
