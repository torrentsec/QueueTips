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
import { JUNIOR } from './junior';

const BASE: Record<string, RoleExemplars> = {
  backend: backendExemplars, data: dataExemplars, finance: financeExemplars, frontend: frontendExemplars,
  marketing: marketingExemplars, 'mgmt-consultant': mgmtConsultantExemplars, other: otherExemplars, product: productExemplars,
  'project-ops': projectOpsExemplars, 'tech-consultant': techConsultantExemplars, ux: uxExemplars,
};

/** Every role at four levels: graduate, junior, mid and senior. */
export const EXEMPLARS: Record<string, RoleExemplars> = Object.fromEntries(Object.entries(BASE).map(([id, ex]) =>
  [id, { graduate: GRADUATE[id], junior: JUNIOR[id], ...ex }]));
