/**
 * All roles
 * =========
 *
 * Every role profile, with its extras (phrase bank and interview questions) and its mid-level
 * example CV as the sample shown in previews. "Other" is last and is the fallback for unknown ids.
 */

import type { RoleProfile } from '../../types';
import { withExtras } from './define';
import { EXEMPLARS } from '../exemplars';
import { frontend } from './frontend';
import { frontendExtras } from './frontend.extras';
import { backend } from './backend';
import { backendExtras } from './backend.extras';
import { data } from './data';
import { dataExtras } from './data.extras';
import { product } from './product';
import { productExtras } from './product.extras';
import { ux } from './ux';
import { uxExtras } from './ux.extras';
import { mgmtConsultant } from './mgmt-consultant';
import { mgmtConsultantExtras } from './mgmt-consultant.extras';
import { techConsultant } from './tech-consultant';
import { techConsultantExtras } from './tech-consultant.extras';
import { finance } from './finance';
import { financeExtras } from './finance.extras';
import { marketing } from './marketing';
import { marketingExtras } from './marketing.extras';
import { projectOps } from './project-ops';
import { projectOpsExtras } from './project-ops.extras';
import { other } from './other';
import { otherExtras } from './other.extras';

/** All role profiles (base + phrase bank/interview extras); "other" (generic) is last and is the fallback. */
const BASE: RoleProfile[] = [
  withExtras(frontend, frontendExtras),
  withExtras(backend, backendExtras),
  withExtras(data, dataExtras),
  withExtras(product, productExtras),
  withExtras(ux, uxExtras),
  withExtras(mgmtConsultant, mgmtConsultantExtras),
  withExtras(techConsultant, techConsultantExtras),
  withExtras(finance, financeExtras),
  withExtras(marketing, marketingExtras),
  withExtras(projectOps, projectOpsExtras),
  withExtras(other, otherExtras),
];
/** Role previews and sample content use the native-standard mid-level exemplar. */
export const ROLES: RoleProfile[] = BASE.map((r) => (EXEMPLARS[r.id] ? { ...r, sample: EXEMPLARS[r.id].mid } : r));
/** A role by id; unknown or missing ids give the generic "Other" role. */
export const getRole = (id: string | undefined): RoleProfile => ROLES.find((r) => r.id === id) ?? ROLES[ROLES.length - 1];
