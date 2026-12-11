import { buildBullet, emptyParts, money, verbForm, verbHints } from '../src/lib/rewrite';

let fail = 0;
const eq = (got: string, want: string, label: string) => { if (got !== want) { fail++; console.log(`FAIL ${label}\n  got:  ${got}\n  want: ${want}`); } };
const P = (o: Partial<ReturnType<typeof emptyParts>>) => ({ ...emptyParts(), ...o });
eq(buildBullet(P({ verb: 'automate', what: 'the weekly sales report', scale: '12 regional managers', how: 'Python and SQL', dir: 'down', metric: 'preparation time', from: '2 days', to: '3 hours' })),
  'Automated the weekly sales report for 12 regional managers using Python and SQL, cutting preparation time from 2 days to 3 hours', 'full past-tense bullet');
eq(buildBullet(P({ verb: 'lead', what: 'a supplier review', scale: 'across 3 markets', dir: 'down', metric: 'unit costs', pct: '8%', worth: '120000', estimate: true })),
  'Led a supplier review across 3 markets, cutting unit costs by 8%, worth c. £120k a year', 'irregular verb, %, money estimate');
eq(buildBullet(P({ verb: 'design', what: 'a referral programme', dir: 'up', metric: 'sign-ups', pct: '15', current: true }), '$'),
  'Design a referral programme, raising sign-ups by 15%', 'present tense for current role');
eq(buildBullet(P({ verb: 'renegotiate', what: 'courier contracts', dir: 'down', worth: '1500000', per: 'once' }), '$'),
  'Renegotiated courier contracts, saving $1.5m', 'saving with no metric');
eq(buildBullet(P({ verb: 'set up', what: 'an onboarding programme', how: 'with HR' })), 'Set up an onboarding programme with HR', 'phrasal verb, how with preposition');
eq(buildBullet(P({})), '', 'empty');
eq(verbForm('plan', false), 'Planned', 'doubling');
eq(money('£2,000'), '2,000', 'small money kept');
eq(verbHints('신규 서비스 런칭 캠페인 기획 및 운영 담당').join(','), 'plan,design,develop,run,manage,launch', 'Korean duty words suggest verbs');
console.log(fail ? `${fail} failure(s)` : 'bullet rewriter: all pass');
process.exit(fail ? 1 : 0);
