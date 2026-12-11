/**
 * Facts derived from a CV
 * =======================
 *
 * A CV stores only ids for its role and target country, and an optional layout. Screens and
 * checks need the full objects and a few derived facts ("is this CV still empty?", "which referees
 * should be shown for this country?"). This module answers those questions in one place, so every
 * screen, the HTML renderer and the Word export agree.
 *
 * Pure functions over plain data; no rendering, no storage.
 */

import type { CV, CVContent, CountryProfile, CountryStandards, LayoutChoice, Referee, RoleProfile, SectionKey, TemplateId } from '../types';
import { getRole } from '../content/roles';
import { getCountry } from '../content/countries';
import { getStandards } from '../content/standards';
import { DEFAULT_LAYOUT } from './model';
import { localiseSample } from './sample';

/** The CV's role profile (titles, skills, sample CV, checks). Unknown or missing ids give the generic role. */
export const roleOf = (cv: CV): RoleProfile => getRole(cv.roleId);

/** The CV's target country (spelling, currency, visas, conventions). Missing means the UK. */
export const countryOf = (cv: CV): CountryProfile => getCountry(cv.countryId);

/** The sourced rules that apply in the CV's target country (which lint and checks are switched on). */
export const standardsOf = (cv: CV): CountryStandards => getStandards(cv.countryId);

/** The first CV section for the CV's role; the builder opens here once a role is picked, so people walk the steps in order. */
export const firstSection = (cv: CV): SectionKey => roleOf(cv).sectionOrder[0];

/** The CV's layout, with defaults filled in for anything not chosen yet. */
export const layoutOf = (cv: CV): LayoutChoice => ({ ...DEFAULT_LAYOUT, ...cv.layout });

/** Templates to suggest: the role's recommendations first, then any the country adds, without repeats. */
export const recommendedTemplates = (cv: CV): TemplateId[] =>
  [...new Set([...roleOf(cv).recommendedTemplates, ...(countryOf(cv).recommendedTemplates ?? [])])];

const filled = (s: string | undefined): boolean => !!s && !!s.trim();

/** True when nothing meaningful has been written yet (no name, summary, jobs, education or skills). */
export function isBlank(cv: CVContent): boolean {
  const p = cv.profile;
  return !filled(p.fullName) && !filled(p.summary) && !cv.experience.length && !cv.education.length && !cv.skills.length;
}

/** True when there is enough to be worth showing in a template gallery: a summary and at least one job title. */
export const isShowable = (cv: CV): boolean => !!cv.profile.summary.trim() && cv.experience.some((e) => e.title.trim());

/** What to display: the person's own content, or the role's sample CV (adapted to the country) while the CV is blank. */
export const displayContent = (cv: CV): CVContent => (isBlank(cv) ? localiseSample(roleOf(cv).sample, countryOf(cv)) : cv);

/** The label for the right-to-work line, in each country's own wording. */
export const workRightsLabel = (c: CountryProfile): string =>
  c.id === 'us' ? 'Work authorization' : c.id === 'uk' ? 'Right to work' : 'Work rights';

/**
 * Referees: whether to list them (the Australian and New Zealand custom) and whether a
 * "References available on request" line is allowed at all (it is omitted in the US).
 */
export function refereePlan(cv: CVContent, c: CountryProfile): { list: Referee[]; referencesLine: boolean } {
  if (c.referees === 'omit') return { list: [], referencesLine: false };
  const enabled = cv.referees?.enabled ?? c.referees === 'with-contacts';
  const list = enabled ? (cv.referees?.list ?? []).filter((r) => r.name.trim()) : [];
  return { list, referencesLine: !list.length };
}
