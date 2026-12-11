/**
 * Advice on a rewritten bullet
 * ============================
 *
 * The Rewrite page builds a bullet from short answers (core/rewrite.ts) and shows advice under
 * the preview. This module decides what that advice is. It returns plain descriptions of each
 * note; the page turns them into words in the person's language.
 *
 * The advice combines:
 *   - two checks specific to the rewriter's form (a change with no "what changed", and an
 *     amount written in Korean won),
 *   - the same lint rules the builder uses on every bullet (core/lint.ts),
 *   - a length check, because a bullet over about two printed lines stops being skimmable.
 */

import { lint } from './lint';
import { buildBullet, isKrw, type BulletParts } from './rewrite';
import { respell } from './spelling';
import type { CountryProfile, CountryStandards, LintIssue } from '../types';

/** One piece of advice. The page words each kind; lint notes carry their own message. */
export type BulletNote =
  | { kind: 'need-metric' }
  | { kind: 'krw'; currency: string }
  | { kind: 'lint'; issue: LintIssue }
  | { kind: 'long'; words: number };

/** What the advice depends on besides the answers themselves. */
export interface BulletSettings {
  country: CountryProfile;
  standards: CountryStandards;
  /** Is the bullet for the person's current job? Decides present or past tense. */
  current: boolean;
}

/** Bullets longer than this many words get a "shorten it" note. */
export const MAX_BULLET_WORDS = 32;

/**
 * Verbs that already say which way the number moved ("cut", "grew"), so the bullet reads
 * correctly even without a separate "what changed" answer.
 */
const CHANGE_VERBS = /^(cut|reduce|lower|halve|decrease|eliminate|grow|increase|raise|boost|double|triple|expand|improve)/i;

/** The bullet the answers make, in the target country's currency and spelling. */
export function finishedBullet(parts: BulletParts, settings: BulletSettings): string {
  const text = buildBullet({ ...parts, current: settings.current }, settings.standards.currency.symbol);
  return respell(text, settings.country.spelling);
}

/** True once the two required answers (the verb and what was done) are filled in. */
export const hasRequiredParts = (parts: BulletParts): boolean => !!parts.verb.trim() && !!parts.what.trim();

/**
 * Advice for a finished bullet, most specific first. An empty list means the bullet is good.
 *
 * @param text      the bullet as shown in the preview (from finishedBullet)
 * @param parts     the answers it was built from
 * @param settings  country, standards and tense
 */
export function bulletAdvice(text: string, parts: BulletParts, settings: BulletSettings): BulletNote[] {
  const notes: BulletNote[] = [];

  // A change was given (a percentage, or both "from" and "to") but not what changed, and the
  // verb does not say it either: "Led a supplier review, cutting by 8%" — cutting what?
  const hasChange = parts.dir && (parts.pct.trim() || (parts.from.trim() && parts.to.trim()));
  if (hasChange && !parts.metric.trim() && !CHANGE_VERBS.test(parts.verb.trim())) notes.push({ kind: 'need-metric' });

  // "3억" or "₩300,000,000" cannot follow a £ or $ sign: the person needs to convert it.
  if (isKrw(parts.worth)) notes.push({ kind: 'krw', currency: settings.standards.currency.symbol });

  for (const issue of lint(text, { country: settings.country, standards: settings.standards, field: 'bullet', current: settings.current })) {
    notes.push({ kind: 'lint', issue });
  }

  const words = text.split(/\s+/).length;
  if (words > MAX_BULLET_WORDS) notes.push({ kind: 'long', words });
  return notes;
}
