/**
 * Editing a CV by path
 * ====================
 *
 * Builder form fields name the CV value they edit with a dotted path in a data attribute, e.g.
 * `data-f="experience.0.title"` or `data-f="profile.summary"`. One input handler can then update
 * any field: it reads the path and the new value and calls `setAtPath`.
 *
 * Bullets and skills are edited as one textarea with one item per line, so for those two keys the
 * text is split into an array of lines.
 */

import type { CV } from '../types';

/** Keys whose value is a list edited as lines of text. */
const LINE_LISTS = new Set(['bullets', 'skills']);

/** Walk to the object that holds the last key of the path. */
function parentOf(cv: CV, keys: string[]): Record<string, unknown> {
  let obj = cv as unknown as Record<string, unknown>;
  for (const k of keys) obj = obj[k] as Record<string, unknown>;
  return obj;
}

/** Set a text value at a dotted path ("experience.0.bullets" takes one bullet per line). */
export function setAtPath(cv: CV, path: string, value: string): void {
  const keys = path.split('.');
  const last = keys.pop()!;
  parentOf(cv, keys)[last] = LINE_LISTS.has(last) ? value.split('\n') : value;
}

/** Set a true/false value at a dotted path (checkboxes, e.g. "experience.0.current"). */
export function setFlagAtPath(cv: CV, path: string, value: boolean): void {
  const keys = path.split('.');
  const last = keys.pop()!;
  parentOf(cv, keys)[last] = value;
}
