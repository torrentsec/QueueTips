/**
 * Interview prep: the mental-maths drill generator
 * ================================================
 *
 * Case interviews test quick, sensible arithmetic on round numbers. This module makes drill
 * problems from a seed (so a round can be reproduced and tested), and checks a typed answer.
 *
 * Pure: no browser, no randomness except the seeded generator below. The page passes a seed in.
 *
 * Answers are stored in base units (1.2bn is 1,200,000,000; a percentage is the number of percent,
 * so 12 for 12%). A typed answer is read by `parseAnswer`, which accepts "1.2bn", "£1,200m", "12%"
 * and "0.12", and `checkAnswer` compares it with the problem's own tolerance.
 */

import type { Bi, Lang } from '../../types';

/** The six kinds of problem, in the order a round cycles through them. */
export const MATH_KINDS = ['pct-of', 'pct-change', 'growth', 'breakeven', 'payback', 'divide'] as const;
export type MathKind = typeof MATH_KINDS[number];

/** How the answer is shown and read: money in pounds, a percentage, a plain count, or years. */
export type MathUnit = 'money' | 'percent' | 'number' | 'years';

export interface MathProblem {
  kind: MathKind;
  prompt: Bi;
  /** The correct answer in base units (see the module comment). */
  answer: number;
  unit: MathUnit;
  /** Allowed relative error: 0.02 is plus or minus 2%. 0 means the answer is exact. */
  tolerance: number;
  /** The working, one step per line, shown after the answer. */
  working: Bi[];
}

/* ---------- Seeded random numbers ---------- */

/** A random-number function returning a number in [0, 1). */
export type Rand = () => number;

/** mulberry32: a tiny, well-spread seeded generator. The same seed always gives the same sequence. */
export function seeded(seed: number): Rand {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** One item of a list, chosen by `rand`. */
const pick = <T>(rand: Rand, items: readonly T[]): T => items[Math.floor(rand() * items.length)];

/* ---------- Formatting ---------- */

/** Remove floating-point dust: 4.800000000000001 becomes 4.8. */
const clean = (n: number): number => Number(n.toPrecision(12));

/** Group digits with commas, with at most `dp` decimals: 30000 becomes "30,000". */
const group = (n: number, dp = 2): string => clean(n).toLocaleString('en-GB', { maximumFractionDigits: dp });

/** A money amount in pounds with k, m or bn: 36000000 becomes "£36m". */
export function fmtMoney(n: number): string {
  const abs = Math.abs(n);
  if (abs >= 1e9) return `£${group(n / 1e9)}bn`;
  if (abs >= 1e6) return `£${group(n / 1e6)}m`;
  if (abs >= 1e3) return `£${group(n / 1e3)}k`;
  return `£${group(n)}`;
}

/** The correct answer as text, in the given language. */
export function formatAnswer(p: MathProblem, lang: Lang): string {
  if (p.unit === 'money') return fmtMoney(p.answer);
  if (p.unit === 'percent') return `${group(p.answer, 1)}%`;
  if (p.unit === 'years') return lang === 'ko' ? `${group(p.answer, 1)}년` : `${group(p.answer, 1)} years`;
  return group(p.answer, 2);
}

/* ---------- Generating problems ---------- */

const bi = (en: string, ko: string): Bi => ({ en, ko });

/** Make one problem of the given kind. All the numbers are chosen so the sums are round enough to do in your head. */
export function makeProblem(rand: Rand, kind: MathKind): MathProblem {
  switch (kind) {
    case 'pct-of': {
      const pct = pick(rand, [5, 10, 12.5, 15, 20, 25, 30, 35, 40, 60]);
      const base = pick(rand, [80, 160, 240, 320, 480, 640, 800]); // £m; multiples of 80 keep every product whole
      const answer = clean((pct / 100) * base * 1e6);
      return { kind, unit: 'money', answer, tolerance: 0,
        prompt: bi(`What is ${pct}% of £${base}m?`, `£${base}m의 ${pct}%는 얼마인가요?`),
        working: [bi(`10% of £${base}m is £${base / 10}m.`, `£${base}m의 10%는 £${base / 10}m입니다.`),
          bi(`${pct}% is ${pct / 10} times that: ${fmtMoney(answer)}.`, `${pct}%는 그 ${pct / 10}배: ${fmtMoney(answer)}.`)] };
    }
    case 'pct-change': {
      const before = pick(rand, [80, 120, 200, 240, 400, 500]);
      const pct = pick(rand, [-40, -30, -25, -20, -10, 10, 15, 20, 25, 30, 50]);
      const after = clean(before * (1 + pct / 100));
      return { kind, unit: 'percent', answer: pct, tolerance: 0,
        prompt: bi(`Revenue moves from £${before}m to £${after}m. What is the percentage change?`, `매출이 £${before}m에서 £${after}m로 변했습니다. 변화율은 몇 %인가요?`),
        working: [bi(`Change: £${after}m minus £${before}m = £${clean(after - before)}m.`, `변화량: £${after}m − £${before}m = £${clean(after - before)}m.`),
          bi(`Divide by the starting value: ${clean(after - before)} / ${before} = ${pct}%.`, `시작 값으로 나눕니다: ${clean(after - before)} / ${before} = ${pct}%.`)] };
    }
    case 'growth': {
      const start = pick(rand, [100, 200, 500]);
      const rate = pick(rand, [5, 8, 10, 12]);
      const years = pick(rand, [2, 3, 4, 5]);
      const answer = clean(start * 1e6 * Math.pow(1 + rate / 100, years));
      return { kind, unit: 'money', answer, tolerance: 0.02,
        prompt: bi(`£${start}m grows ${rate}% a year for ${years} years. Roughly what is it worth at the end?`, `£${start}m이 매년 ${rate}%씩 ${years}년 성장합니다. 마지막 해의 값은 대략 얼마인가요?`),
        working: [bi(`Multiply by ${clean(1 + rate / 100)} each year, ${years} times.`, `매년 ${clean(1 + rate / 100)}를 곱하고, 이를 ${years}번 반복합니다.`),
          bi(`£${start}m x ${clean(1 + rate / 100)}^${years} = ${fmtMoney(answer)}. The rule of 72 gives a quick check: money doubles in about ${group(72 / rate, 1)} years.`,
            `£${start}m × ${clean(1 + rate / 100)}^${years} = ${fmtMoney(answer)}. 72의 법칙으로 검산: 약 ${group(72 / rate, 1)}년이면 2배가 됩니다.`)] };
    }
    case 'breakeven': {
      const units = pick(rand, [10000, 20000, 25000, 40000, 50000, 80000, 120000]);
      const price = pick(rand, [20, 25, 40, 50, 80]);
      const margin = pick(rand, [5, 8, 10, 12.5, 15].filter((m) => m < price));
      const variable = clean(price - margin);
      const fixed = clean(units * margin);
      return { kind, unit: 'number', answer: units, tolerance: 0,
        prompt: bi(`A product sells at £${price} with variable cost £${variable} a unit. Fixed costs are ${fmtMoney(fixed)}. How many units to break even?`,
          `제품 판매가는 £${price}, 단위당 변동비는 £${variable}, 고정비는 ${fmtMoney(fixed)}입니다. 손익분기점은 몇 개인가요?`),
        working: [bi(`Contribution per unit: £${price} - £${variable} = £${margin}.`, `단위당 공헌이익: £${price} − £${variable} = £${margin}.`),
          bi(`Break-even units: ${fmtMoney(fixed)} / £${margin} = ${group(units)}.`, `손익분기 수량: ${fmtMoney(fixed)} / £${margin} = ${group(units)}.`)] };
    }
    case 'payback': {
      const answer = pick(rand, [2, 2.5, 3, 4, 5, 6, 8]); // clean payback periods, so the typed answer matches what is shown
      const cash = pick(rand, [1.2, 1.5, 2, 2.5, 4]);
      const invest = clean(answer * cash);
      return { kind, unit: 'years', answer, tolerance: 0.02,
        prompt: bi(`A £${invest}m investment returns £${cash}m of cash a year. What is the payback period?`, `£${invest}m 투자가 매년 £${cash}m의 현금을 만듭니다. 회수 기간은 얼마인가요?`),
        working: [bi(`Payback = investment / annual cash flow = £${invest}m / £${cash}m.`, `회수 기간 = 투자액 / 연간 현금흐름 = £${invest}m / £${cash}m.`),
          bi(`That is ${group(answer, 1)} years (give or take 2%).`, `약 ${group(answer, 1)}년입니다 (±2% 허용).`)] };
    }
    default: {
      const quotient = pick(rand, [20, 40, 50, 75, 120, 250, 400]);
      const divisor = pick(rand, [2, 3, 4, 6, 8, 12, 15]); // millions of customers
      const total = clean(quotient * divisor * 1e6);
      return { kind: 'divide', unit: 'money', answer: quotient, tolerance: 0,
        prompt: bi(`Revenue is ${fmtMoney(total)} across ${divisor}m customers. What is the revenue per customer?`, `매출은 ${fmtMoney(total)}, 고객은 ${divisor}m명입니다. 고객 1인당 매출은 얼마인가요?`),
        working: [bi(`Cancel the millions: ${group(total / 1e6)} / ${divisor} = ${quotient}.`, `백만 단위를 약분합니다: ${group(total / 1e6)} / ${divisor} = ${quotient}.`),
          bi(`So £${quotient} per customer.`, `따라서 고객 1인당 £${quotient}입니다.`)] };
    }
  }
}

/** A round of `count` problems from a seed: every kind appears (in a shuffled order) before any repeats. */
export function makeRound(seed: number, count = 10): MathProblem[] {
  const rand = seeded(seed);
  const kinds: MathKind[] = [];
  while (kinds.length < count) kinds.push(...MATH_KINDS);
  kinds.length = count;
  // Fisher-Yates shuffle with the seeded generator so the order is reproducible too.
  for (let i = kinds.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [kinds[i], kinds[j]] = [kinds[j], kinds[i]];
  }
  return kinds.map((k) => makeProblem(rand, k));
}

/* ---------- Reading and checking answers ---------- */

export interface ParsedAnswer {
  /** The number in base units (suffix k, m, bn applied); for a percentage, the number as written. */
  value: number;
  /** True when the text had a % sign. */
  percent: boolean;
}

const SUFFIX: Record<string, number> = {
  k: 1e3, thousand: 1e3, m: 1e6, mn: 1e6, million: 1e6, b: 1e9, bn: 1e9, billion: 1e9,
};

/**
 * Read a typed answer. Accepts a currency sign, thousands commas, spaces and a k / m / bn suffix
 * ("1.2bn", "£1,200m", "30k"), a % sign ("12%") or a plain number ("0.12"). Returns null if the
 * text is not a number.
 */
export function parseAnswer(text: string): ParsedAnswer | null {
  const s = text.trim().toLowerCase().replace(/[£$€₩,\s]/g, '');
  const m = /^(-?\d*\.?\d+)(%|percent|[a-z]+)?$/.exec(s);
  if (!m) return null;
  const n = Number(m[1]);
  if (!Number.isFinite(n)) return null;
  const suffix = m[2];
  if (!suffix) return { value: n, percent: false };
  if (suffix === '%' || suffix === 'percent') return { value: n, percent: true };
  const mult = SUFFIX[suffix];
  return mult ? { value: clean(n * mult), percent: false } : null;
}

/** Is `value` within the problem's tolerance of its answer? */
const near = (p: MathProblem, value: number): boolean =>
  Math.abs(value - p.answer) <= Math.max(Math.abs(p.answer) * p.tolerance, Math.abs(p.answer) * 1e-9 + 1e-9);

/**
 * Is the typed text a correct answer? A percentage problem also accepts the decimal form
 * ("0.12" for 12%); other problems reject a % sign.
 */
export function checkAnswer(p: MathProblem, text: string): boolean {
  const parsed = parseAnswer(text);
  if (!parsed) return false;
  if (p.unit === 'percent') return near(p, parsed.value) || (!parsed.percent && near(p, parsed.value * 100));
  return !parsed.percent && near(p, parsed.value);
}
