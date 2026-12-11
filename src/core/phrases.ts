/**
 * The phrase bank
 * ===============
 *
 * The phrase bank (#/phrases) shows pairs of lines: how a Korean CV usually says something
 * ("before") and a strong English bullet to aim for ("after"). The pairs come from three places:
 *
 *   1. the four worked examples on the role profile (bulletPairs),
 *   2. the role's longer phrase bank (phraseBank, in content/roles/*.extras.ts),
 *   3. every bullet in the role's example CVs, labelled with the level and job they came from.
 *
 * This module gathers and filters them. It is pure: the page passes in the functions that
 * translate labels and localise spelling, so this file needs no browser or i18n state.
 */

import { EXEMPLAR_LEVELS, type BulletPair, type ExemplarLevel, type RoleExemplars, type RoleProfile } from '../types';

/** How to label a bullet taken from an example CV, e.g. "Example CV · Junior · Data Analyst". */
export type ExampleLabel = (level: ExemplarLevel, jobTitle: string) => string;

/**
 * Every phrase pair for a role, in display order: worked examples, then the phrase bank,
 * then bullets from the example CVs (graduate first, senior last).
 *
 * @param role      the CV's role profile
 * @param examples  the role's example CVs, if it has any
 * @param label     builds the "before" text for a bullet taken from an example CV
 * @param localise  converts British English to the target country's spelling and currency
 */
export function phrasePairs(role: RoleProfile, examples: RoleExemplars | undefined, label: ExampleLabel, localise: (s: string) => string): BulletPair[] {
  const fromRole = [...role.bulletPairs, ...role.phraseBank].map((p) => ({ before: p.before, after: localise(p.after) }));
  const fromExamples = examples
    ? EXEMPLAR_LEVELS.flatMap((level) => (examples[level]?.experience ?? []).flatMap((job) =>
      job.bullets.map((bullet) => ({ before: label(level, job.title), after: localise(bullet) }))))
    : [];
  return [...fromRole, ...fromExamples];
}

/**
 * Keep the pairs whose Korean or English side contains the query (case-insensitive).
 * An empty or blank query keeps everything.
 */
export function filterPairs(pairs: BulletPair[], query: string): BulletPair[] {
  const q = query.trim().toLowerCase();
  if (!q) return pairs;
  return pairs.filter((p) => `${p.before} ${p.after}`.toLowerCase().includes(q));
}
