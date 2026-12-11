/**
 * Where to fix a failed check
 * ===========================
 *
 * Each failed check on the check page has a "Fix" button that opens the builder at the right
 * step with the cursor in the right field, so people do not have to hunt for it. This module
 * decides that destination from the rule's id and English title.
 *
 * Rules come from several places (country standards, role checks, the lint panel), so the
 * mapping works on keywords rather than a fixed list of ids: a new rule about, say, "GitHub"
 * lands on the GitHub field without any change here. Anything not recognised goes to the
 * first job's bullets, which is where most CV problems are fixed.
 */

import type { BuilderStep, CheckRule } from '../types';

/**
 * The control a fix lands on: an input named by its CV path, such as "profile.summary" or
 * "experience.0.bullets" (the builder marks each input with data-f="<path>"), or the
 * show-referees switch, which has no path of its own.
 */
export type FixField = { kind: 'input'; path: string } | { kind: 'refereeSwitch' };

/** Where a fix happens: the builder step, and the control inside it. */
export interface FixTarget { step: BuilderStep; field: FixField }

/** The text a rule is recognised by: its id and English title, lower-cased. */
const keyOf = (rule: CheckRule): string => `${rule.id} ${rule.title.en}`.toLowerCase();

/** The builder step that fixes a rule. Checked in order: the first match wins. */
function stepFor(key: string): BuilderStep {
  if (/length|page/.test(key)) return 'layout';
  if (/gpa|education|degree/.test(key)) return 'education';
  // "language" but not "languages and frameworks", which is a skills rule.
  if (/english|interest|referee|language(?!s and)/.test(key)) return 'extras';
  if (/skill|stack|tools|tech-in/.test(key)) return 'skills';
  if (/bullet|metric|number|scale|impact|lint|native english|employer|title|outcome|scope|budget|currency|engagement|anonymi|research|process|team/.test(key)) return 'experience';
  return 'profile';
}

/** The field that fixes a rule. Checked in order: the first match wins. */
function fieldFor(key: string): FixField {
  const input = (path: string): FixField => ({ kind: 'input', path });
  // Referees first: the referee rule's title mentions "contact details", which would otherwise
  // send it to the name field on the profile step.
  if (/referee/.test(key)) return { kind: 'refereeSwitch' };
  if (/work-rights|right to work/.test(key)) return input('profile.rightToWork');
  if (/linkedin/.test(key)) return input('profile.linkedin');
  if (/github|portfolio/.test(key)) return input('profile.github');
  if (/name-contact|contact/.test(key)) return input('profile.fullName');
  if (/summary|profile/.test(key)) return input('profile.summary');
  if (/gpa|education|degree/.test(key)) return input('education.0.details');
  if (/interest/.test(key)) return input('extras.interests');
  if (/english|language/.test(key)) return input('extras.languages');
  if (/skill|stack|tools|tech-in/.test(key)) return input('skills');
  if (/employer/.test(key)) return input('experience.0.employerNote');
  if (/title/.test(key)) return input('experience.0.title');
  return input('experience.0.bullets');
}

/** Where in the builder to fix a failed rule. */
export function fixTargetFor(rule: CheckRule): FixTarget {
  const key = keyOf(rule);
  return { step: stepFor(key), field: fieldFor(key) };
}
