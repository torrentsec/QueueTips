/**
 * All example CVs, keyed by role id.
 *
 * Each role has mid and senior CVs in its own file; graduate and junior CVs are kept together in
 * graduate.ts and junior.ts and merged in here, so each role ends up with all four levels
 * (see EXEMPLAR_LEVELS in types.ts).
 */
import { EXEMPLAR_LEVELS, type ExemplarLevel, type RoleExemplars } from '../../types';
import { backendExemplars } from './backend';
import { dataExemplars } from './data';
import { financeExemplars } from './finance';
import { frontendExemplars } from './frontend';
import { marketingExemplars } from './marketing';
import { mgmtConsultantExemplars } from './mgmt-consultant';
import { otherExemplars } from './other';
import { productExemplars } from './product';
import { projectOpsExemplars } from './project-ops';
import { techConsultantExemplars } from './tech-consultant';
import { uxExemplars } from './ux';
import { GRADUATE } from './graduate';
import { JUNIOR } from './junior';

const BASE: Record<string, RoleExemplars> = {
  backend: backendExemplars, data: dataExemplars, finance: financeExemplars, frontend: frontendExemplars,
  marketing: marketingExemplars, 'mgmt-consultant': mgmtConsultantExemplars, other: otherExemplars, product: productExemplars,
  'project-ops': projectOpsExemplars, 'tech-consultant': techConsultantExemplars, ux: uxExemplars,
};

/** Every role at four levels: graduate, junior, mid and senior. */
export const EXEMPLARS: Record<string, RoleExemplars> = Object.fromEntries(Object.entries(BASE).map(([id, ex]) =>
  [id, { graduate: GRADUATE[id], junior: JUNIOR[id], ...ex }]));

/** The levels a role has example CVs for, in order from graduate to senior. */
export const levelsFor = (examples: RoleExemplars): ExemplarLevel[] => EXEMPLAR_LEVELS.filter((level) => examples[level]);

/** How many roles have example CVs (shown in the home page link). */
export const EXAMPLE_ROLE_COUNT = Object.keys(EXEMPLARS).length;

/** How many example CVs there are in total (shown on the Examples page and the home page link). */
export const EXAMPLE_COUNT = Object.values(EXEMPLARS).reduce((n, examples) => n + levelsFor(examples).length, 0);
