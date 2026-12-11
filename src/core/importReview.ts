/**
 * Reviewing a Korean CV before import
 * ===================================
 *
 * When someone pastes or uploads a Korean 이력서, the Import page shows a review before anything
 * is saved: what was converted, what was left out on purpose, and what still needs a person.
 * This module produces that review; the page only draws it.
 *
 * Two sources feed the review:
 *   - the parser (core/parse.ts), which converts what it can and reports what it skipped,
 *   - the import flags (content/importFlags.ts), patterns for things that do not belong in an
 *     English CV (photo, age, family, religion…) or that need rewording (GPA, duty lists).
 */

import { IMPORT_FLAGS } from '../content/importFlags';
import { convertKoreanCV, type ImportReport } from './parse';
import type { CV, ImportFlag } from '../types';

/** A flag that matched, with the line it matched on (shortened) so people can see where. */
export interface FlagMatch { flag: ImportFlag; excerpt: string }

/** Everything the Import page shows. */
export interface ImportReview {
  /** The CV the parser built: what "Create" would save. */
  cv: Partial<CV>;
  /** What the parser converted, skipped and could not place. */
  report: ImportReport;
  /** Personal details found in the text that are left out of the English CV. */
  removed: FlagMatch[];
  /** Things found in the text that need rewording by hand. */
  fixes: FlagMatch[];
}

/** Excerpts are cut to this many characters so one long line does not swamp the review. */
export const EXCERPT_LENGTH = 140;

/** Every import flag that matches somewhere in the text, with the first line it matched on. */
export function findFlags(text: string): FlagMatch[] {
  const lines = text.split(/\r?\n/);
  const matches: FlagMatch[] = [];
  for (const flag of IMPORT_FLAGS) {
    // Drop the "g" flag: a global regex remembers its position between test() calls.
    const pattern = new RegExp(flag.pattern.source, flag.pattern.flags.replace('g', ''));
    const line = lines.find((l) => pattern.test(l));
    if (line !== undefined) matches.push({ flag, excerpt: line.trim().slice(0, EXCERPT_LENGTH) });
  }
  return matches;
}

/**
 * Parse the text and sort the flags into "left out" and "to fix".
 *
 * Two "fix" flags are dropped because the parser already handles them:
 *   - test scores such as TOEIC: the parser already lists them under "left out", with advice to
 *     state an English level instead;
 *   - the duty-list warning, once the parser has found the Korean bullets and listed them for
 *     rewriting.
 */
export function reviewImport(text: string): ImportReview {
  const { cv, report } = convertKoreanCV(text);
  const flags = findFlags(text);
  const handledByParser = (id: string): boolean => id === 'toeic' || (id === 'duty-list' && report.koreanBullets > 0);
  return {
    cv, report,
    removed: flags.filter((f) => f.flag.severity === 'remove'),
    fixes: flags.filter((f) => f.flag.severity === 'fix' && !handledByParser(f.flag.id)),
  };
}
