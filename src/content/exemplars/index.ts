import type { RoleExemplars } from '../../types';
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

const BASE: Record<string, RoleExemplars> = {
  backend: backendExemplars, data: dataExemplars, finance: financeExemplars, frontend: frontendExemplars,
  marketing: marketingExemplars, 'mgmt-consultant': mgmtConsultantExemplars, other: otherExemplars, product: productExemplars,
  'project-ops': projectOpsExemplars, 'tech-consultant': techConsultantExemplars, ux: uxExemplars,
};

/** Mid-level and senior exemplars for every role, plus a graduate one where written. */
export const EXEMPLARS: Record<string, RoleExemplars> = Object.fromEntries(Object.entries(BASE).map(([id, ex]) => [id, GRADUATE[id] ? { ...ex, graduate: GRADUATE[id] } : ex]));
