/**
 * The CV data model: factories and repair
 * =======================================
 *
 * Everything that creates or repairs a CV object lives here, so every part of the app (the store,
 * the Korean import, backups, the builder) builds CVs the same way. Pure functions only: no storage,
 * no browser APIs.
 */

import type { CV, Education, Experience, LayoutChoice, Referee } from '../types';

/**
 * A short, random, collision-resistant id ("k3j9x0aq1b2c"): eight random base-36 characters plus four
 * from the clock. Good enough for a handful of CVs in one browser; not a security token.
 */
export const uid = (): string => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

/**
 * The name shown on a CV, cover letter or Word file until the person types theirs: 홍길동, the
 * name Korean forms use as an example, romanised the way the app romanises names.
 */
export const PLACEHOLDER_NAME = 'Gil-dong Hong';

/** The layout a CV uses until the person picks another: the Modern template, navy accent, first font pair. */
export const DEFAULT_LAYOUT: Readonly<LayoutChoice> = Object.freeze({ templateId: 'modern', accent: 'navy', fontPair: 0 });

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

/**
 * Add a bullet to the end of a job, dropping any empty bullets left behind by the form.
 *
 * `jobIndex` below zero (or past the end) means "there is no job yet": a new empty job is added
 * and the bullet goes there. Returns the index of the job that received the bullet, so the
 * caller can name it in a status message.
 *
 * Mutates `cv`; the caller decides when to save.
 */
export function appendBullet(cv: CV, jobIndex: number, text: string): number {
  if (jobIndex < 0 || jobIndex >= cv.experience.length) {
    cv.experience.push(emptyExperience());
    jobIndex = cv.experience.length - 1;
  }
  const job = cv.experience[jobIndex];
  job.bullets = [...job.bullets.filter((b) => b.trim()), text];
  return jobIndex;
}

/**
 * A short, human name for a job, for messages such as "Added to Data Analyst".
 * Falls back to the employer, then to its position ("#2") when both are still blank.
 */
export const jobName = (cv: CV, jobIndex: number): string => {
  const job = cv.experience[jobIndex];
  return job?.title || job?.employer || `#${jobIndex + 1}`;
};

/**
 * Add a skill unless the CV already lists it (compared without case or surrounding spaces).
 * Empty skill boxes left by the form are dropped at the same time. Returns true if it was added.
 *
 * Mutates `cv`; the caller decides when to save.
 */
export function addSkill(cv: CV, skill: string): boolean {
  const wanted = skill.trim().toLowerCase();
  if (cv.skills.some((s) => s.trim().toLowerCase() === wanted)) return false;
  cv.skills = [...cv.skills.filter((s) => s.trim()), skill];
  return true;
}

/** A new, empty referee. */
export const emptyReferee = (): Referee =>
  ({ id: uid(), name: '', title: '', organisation: '', email: '', phone: '', relationship: '' });

/**
 * Swap an entry with its neighbour, for the ↑ and ↓ buttons on jobs and degrees.
 * Returns the entry's new index, or null when it is already at that end of the list.
 *
 * Mutates `items`.
 */
export function moveEntry<T>(items: T[], index: number, direction: 'up' | 'down'): number | null {
  const to = direction === 'up' ? index - 1 : index + 1;
  if (to < 0 || to >= items.length) return null;
  [items[index], items[to]] = [items[to], items[index]];
  return to;
}
