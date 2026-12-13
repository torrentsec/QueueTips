/**
 * Interview prep: tests for the practice logic (maths drill, Leitner flashcards, saved progress).
 * Run by `npm test` (bundled with esbuild like the other .test.ts files).
 */
import { MATH_KINDS, checkAnswer, formatAnswer, makeProblem, makeRound, parseAnswer, seeded } from '../src/core/prep/maths';
import { boxCounts, nextCard, rate } from '../src/core/prep/flashcards';
import { emptyProgress, mergeProgress, normalise, withCaseDone, withDrillRound } from '../src/core/prep/progress';
import { parseBackupPrep, serialiseBackup } from '../src/core/backup';

let fail = 0;
const ok = (cond: boolean, label: string) => { if (!cond) { fail++; console.log(`FAIL ${label}`); } };
const same = (a: unknown, b: unknown, label: string) => ok(JSON.stringify(a) === JSON.stringify(b), `${label}\n  got:  ${JSON.stringify(a)}\n  want: ${JSON.stringify(b)}`);

/* Maths generator: determinism and self-consistency */
same(makeRound(42), makeRound(42), 'same seed gives the same round');
ok(JSON.stringify(makeRound(42)) !== JSON.stringify(makeRound(43)), 'different seeds differ');
same(makeRound(7).length, 10, 'a round has 10 questions');
same(new Set(makeRound(7, 12).map((p) => p.kind)).size, MATH_KINDS.length, 'a long round covers every kind');
for (let seed = 1; seed <= 300; seed++) {
  for (const kind of MATH_KINDS) {
    const p = makeProblem(seeded(seed), kind);
    const label = `${kind} seed ${seed}`;
    ok(Number.isFinite(p.answer) && p.answer !== 0, `${label}: finite answer`);
    ok(p.prompt.en.length > 0 && p.prompt.ko.length > 0 && p.working.length > 0, `${label}: text present`);
    ok(p.tolerance === 0 || p.tolerance === 0.02, `${label}: tolerance`);
    const typed = formatAnswer(p, 'en').replace(/ years$/, '');
    ok(checkAnswer(p, typed), `${label}: formatted answer "${typed}" is accepted`);
    ok(checkAnswer(p, String(p.answer)), `${label}: raw answer accepted`);
    ok(!checkAnswer(p, String(p.answer * 1.5)), `${label}: 50% off rejected`);
    if (p.tolerance > 0) {
      ok(checkAnswer(p, String(p.answer * 1.019)), `${label}: inside 2% accepted`);
      ok(!checkAnswer(p, String(p.answer * 1.03)), `${label}: outside 2% rejected`);
    }
  }
}

/* Answer parser */
same(parseAnswer('1.2bn'), { value: 1.2e9, percent: false }, '1.2bn');
same(parseAnswer('£1,200m'), { value: 1.2e9, percent: false }, '£1,200m');
same(parseAnswer('12%'), { value: 12, percent: true }, '12%');
same(parseAnswer('0.12'), { value: 0.12, percent: false }, '0.12');
same(parseAnswer(' 30K '), { value: 30000, percent: false }, '30K');
same(parseAnswer('-25%'), { value: -25, percent: true }, 'negative percent');
same(parseAnswer('abc'), null, 'text is rejected');
same(parseAnswer(''), null, 'empty is rejected');
same(parseAnswer('12xyz'), null, 'unknown suffix is rejected');
const pct = { kind: 'pct-change', unit: 'percent', answer: 12, tolerance: 0, prompt: { en: '', ko: '' }, working: [] } as const;
ok(checkAnswer(pct, '12%') && checkAnswer(pct, '12') && checkAnswer(pct, '0.12'), 'percent problem accepts 12%, 12 and 0.12');
ok(!checkAnswer(pct, '13%'), 'exact percent rejects 13%');
const money = { ...pct, kind: 'pct-of', unit: 'money', answer: 36e6 } as const;
ok(checkAnswer(money, '£36m') && checkAnswer(money, '36000k') && !checkAnswer(money, '36%'), 'money problem: units and no % sign');

/* Leitner boxes */
let boxes = rate({}, 'a', true);
same(boxes, { a: 2 }, 'knew moves up from box 1');
for (let i = 0; i < 6; i++) boxes = rate(boxes, 'a', true);
same(boxes.a, 5, 'box capped at 5');
same(rate(boxes, 'a', false).a, 1, 'missed returns to box 1');
const before = { a: 3 };
rate(before, 'a', true);
same(before, { a: 3 }, 'rate does not change its input');
same(boxCounts(['a', 'b', 'c'], { a: 5, b: 2 }), [1, 1, 0, 0, 1], 'box counts (unrated is box 1)');
same(nextCard([], {}, null, Math.random), null, 'no cards gives null');
same(nextCard(['x'], {}, 'x', Math.random), 'x', 'a single card may repeat');
const ids = ['a', 'b', 'c', 'd'];
const tally: Record<string, number> = { a: 0, b: 0, c: 0, d: 0 };
const rand = seeded(1);
let repeats = 0;
let last: string | null = null;
for (let i = 0; i < 4000; i++) {
  const id = nextCard(ids, { a: 1, b: 5, c: 5, d: 5 }, last, rand)!;
  if (id === last) repeats++;
  tally[id]++;
  last = id;
}
same(repeats, 0, 'never repeats the card just shown');
ok(tally.a > tally.b * 1.5, `low box drawn more often (a=${tally.a}, b=${tally.b})`);
ok(ids.every((id) => tally[id] > 0), 'every card still comes up');

/* Progress */
same(normalise(undefined), emptyProgress(), 'undefined repairs to empty');
same(normalise('junk'), emptyProgress(), 'string repairs to empty');
same(normalise({ cases: [1], cards: 'x', drillBest: 'no' }), emptyProgress(), 'wrong types repair to empty');
const bad = normalise({ v: 9, cases: { 'm-and-a': ['c1', 'c1', 7, '', 'c2'], bad: 'x', '': ['q'] },
  cards: { 'a/1': 9, 'a/2': -3, 'a/3': 'x', 'a/4': 2.6, 'a/5': NaN }, drillBest: 99, drillRounds: -4 });
same(bad, { v: 1, cases: { 'm-and-a': ['c1', 'c2'] }, cards: { 'a/1': 5, 'a/2': 1, 'a/4': 3 }, drillBest: 10, drillRounds: 0 }, 'bad data is repaired');
same(normalise(bad), bad, 'normalise is idempotent');
same(JSON.stringify(normalise(JSON.parse('{"cards":{"__proto__":3}}'))), JSON.stringify(emptyProgress()), '__proto__ key dropped');
let prog = withCaseDone(emptyProgress(), 'agile', 'c1');
prog = withDrillRound(withDrillRound(prog, 7), 4);
same([prog.cases, prog.drillBest, prog.drillRounds], [{ agile: ['c1'] }, 7, 2], 'case done and best score kept');
const merged = mergeProgress(prog, { ...emptyProgress(), cases: { agile: ['c2'] }, cards: { x: 4 }, drillBest: 9 });
same([merged.cases, merged.cards, merged.drillBest], [{ agile: ['c1', 'c2'] }, { x: 4 }, 9], 'merge joins cases and keeps the best');

/* Backup carries the progress as an optional field */
const text = serialiseBackup([], new Date(0), prog);
same(parseBackupPrep(text), prog, 'progress survives a backup round trip');
same(parseBackupPrep(serialiseBackup([], new Date(0))), null, 'old backup without progress gives null');
same(parseBackupPrep('not json'), null, 'unreadable file gives null');

console.log(fail ? `${fail} failure(s)` : 'interview prep practice: all pass');
process.exit(fail ? 1 : 0);
