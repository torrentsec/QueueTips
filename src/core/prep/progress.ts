/**
 * Interview prep: what is saved about a person's practice
 * =======================================================
 *
 * Kept in this browser only (services/prepProgress.ts stores it under "qt:prep"). It holds which
 * worked cases were finished, the flashcard box of every rated card and the mental-maths best
 * score. Nothing personal: card and case ids only.
 *
 * Because the data comes from storage or a backup file, `normalise` repairs anything wrong
 * with it, so a damaged value can never break the page.
 */

import { MAX_BOX, type Boxes } from './flashcards';

export interface PrepProgress {
  v: 1;
  /** Finished cases: module slug to the ids of its cases. */
  cases: Record<string, string[]>;
  /** Flashcard box (1-5) by card id ("<slug>/<questionId>"). */
  cards: Boxes;
  /** Best mental-maths round score (0 to the round length). */
  drillBest: number;
  /** How many drill rounds were finished. */
  drillRounds: number;
}

/** Limits that keep a tampered value from growing without bound. */
const MAX_KEYS = 2000;
const MAX_KEY_LENGTH = 120;
const MAX_ROUND = 10;

/** A fresh, empty progress record. */
export const emptyProgress = (): PrepProgress => ({ v: 1, cases: {}, cards: {}, drillBest: 0, drillRounds: 0 });

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const goodKey = (k: string): boolean => k.length > 0 && k.length <= MAX_KEY_LENGTH && k !== '__proto__';
const count = (v: unknown, max: number): number => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.min(max, Math.floor(v))) : 0);

/** Repair any stored value into a valid PrepProgress: wrong types dropped, numbers clamped, lists deduplicated. */
export function normalise(raw: unknown): PrepProgress {
  const out = emptyProgress();
  if (!isObject(raw)) return out;
  if (isObject(raw.cases)) {
    for (const [slug, ids] of Object.entries(raw.cases).slice(0, MAX_KEYS)) {
      if (!goodKey(slug) || !Array.isArray(ids)) continue;
      const clean = [...new Set(ids.filter((i): i is string => typeof i === 'string' && goodKey(i)))].slice(0, MAX_KEYS);
      if (clean.length) out.cases[slug] = clean;
    }
  }
  if (isObject(raw.cards)) {
    for (const [id, box] of Object.entries(raw.cards).slice(0, MAX_KEYS)) {
      if (goodKey(id) && typeof box === 'number' && Number.isFinite(box)) out.cards[id] = Math.max(1, Math.min(MAX_BOX, Math.round(box)));
    }
  }
  out.drillBest = count(raw.drillBest, MAX_ROUND);
  out.drillRounds = count(raw.drillRounds, 1e6);
  return out;
}

/** Has this case been finished? */
export const isCaseDone = (p: PrepProgress, slug: string, caseId: string): boolean => !!p.cases[slug]?.includes(caseId);

/** Progress with this case marked finished (the input is not changed). */
export function withCaseDone(p: PrepProgress, slug: string, caseId: string): PrepProgress {
  if (isCaseDone(p, slug, caseId)) return p;
  return { ...p, cases: { ...p.cases, [slug]: [...(p.cases[slug] ?? []), caseId] } };
}

/** Progress after a finished drill round: counts the round and keeps the best score. */
export const withDrillRound = (p: PrepProgress, score: number): PrepProgress =>
  ({ ...p, drillBest: Math.max(p.drillBest, count(score, MAX_ROUND)), drillRounds: p.drillRounds + 1 });

/** Combine two records (this device and a backup): finished cases joined, the higher box and best score kept. */
export function mergeProgress(a: PrepProgress, b: PrepProgress): PrepProgress {
  const out = normalise(a);
  for (const [slug, ids] of Object.entries(b.cases)) {
    out.cases[slug] = [...new Set([...(out.cases[slug] ?? []), ...ids])];
  }
  for (const [id, box] of Object.entries(b.cards)) out.cards[id] = Math.max(out.cards[id] ?? 1, box);
  out.drillBest = Math.max(out.drillBest, b.drillBest);
  out.drillRounds = Math.max(out.drillRounds, b.drillRounds);
  return normalise(out);
}
