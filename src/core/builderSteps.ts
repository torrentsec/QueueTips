/**
 * The CV builder's steps
 * ======================
 *
 * The builder walks people through a CV one step at a time:
 *
 *   country → role → the CV sections in the role's order → layout
 *
 * The section order comes from the role profile (for example, technical roles put skills straight
 * after the profile). Each step counts as "done" once it has the minimum a recruiter would expect,
 * which drives the ticks on the stepper and the progress bar.
 */

import type { BuilderStep, CV, RoleProfile } from '../types';

/** The steps for a CV with this role, in order. */
export const builderSteps = (role: RoleProfile): BuilderStep[] => ['country', 'role', ...role.sectionOrder, 'layout'];

/** True when a string has something other than spaces in it. */
const has = (s?: string): boolean => !!s && s.trim().length > 0;

/** Minimum filled-in bullets for a job to count, and minimum skills for the skills step. */
const MIN_BULLETS = 2;
const MIN_SKILLS = 3;

/**
 * Is this step done? The bar is "enough to be useful", not "perfect": the check page is where
 * quality is judged.
 */
export function stepDone(cv: CV, step: BuilderStep): boolean {
  switch (step) {
    case 'country': return !!cv.countryId;
    case 'role': return !!cv.roleId;
    case 'profile': return has(cv.profile.fullName) && has(cv.profile.email) && has(cv.profile.summary);
    case 'experience': return cv.experience.some((e) => has(e.title) && e.bullets.filter(has).length >= MIN_BULLETS);
    case 'education': return cv.education.some((e) => has(e.qualification));
    case 'skills': return cv.skills.filter(has).length >= MIN_SKILLS;
    case 'extras': return has(cv.extras.languages);
    case 'layout': return !!cv.layout; // any deliberate choice of template, accent or font
  }
}
