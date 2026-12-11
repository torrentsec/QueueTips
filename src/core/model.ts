/**
 * The CV data model: factories and repair
 * =======================================
 *
 * Everything that creates or repairs a CV object lives here, so every part of the app (the store,
 * the Korean import, backups, the builder) builds CVs the same way. Pure functions only: no storage,
 * no browser APIs.
 */

import type { CV, Education, Experience, LayoutChoice } from '../types';

/**
 * A short, random, collision-resistant id ("k3j9x0aq1b2c"): eight random base-36 characters plus four
 * from the clock. Good enough for a handful of CVs in one browser; not a security token.
 */
export const uid = (): string => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

/** The layout a CV uses until the person picks another: the Modern template, navy accent, first font pair. */
export const DEFAULT_LAYOUT: LayoutChoice = { templateId: 'modern', accent: 'navy', fontPair: 0 };

/** A new, empty CV. `label` is the version name shown in the version picker, not the person's name. */
export function emptyCV(label = 'My CV'): CV {
  return {
    id: uid(), label, updatedAt: Date.now(),
    profile: { fullName: '', headline: '', email: '', phone: '', location: '', linkedin: '', rightToWork: '', summary: '' },
    experience: [], education: [], skills: [],
    extras: { languages: '', certifications: '', interests: '', references: 'Available on request.' },
  };
}

/** A new, empty job entry. */
export const emptyExperience = (): Experience =>
  ({ id: uid(), title: '', employer: '', employerNote: '', location: '', start: '', end: '', bullets: [] });

/** A new, empty education entry. */
export const emptyEducation = (): Education =>
  ({ id: uid(), qualification: '', institution: '', location: '', start: '', end: '', details: '' });

/**
 * Fill in any missing fields of a CV that came from somewhere we do not fully control: an older
 * saved version (fields added since), a partial import, or a backup file. Existing values always win;
 * only gaps are filled from an empty CV.
 */
export function normaliseCV(partial: Partial<CV>): CV {
  const base = emptyCV();
  return {
    ...base, ...partial,
    profile: { ...base.profile, ...partial.profile },
    extras: { ...base.extras, ...partial.extras },
    experience: (partial.experience ?? []).map((e) => ({ ...emptyExperience(), ...e })),
    education: (partial.education ?? []).map((e) => ({ ...emptyEducation(), ...e })),
    skills: partial.skills ?? [],
  };
}
