import type { RoleProfile } from '../../types';
import { frontend } from './frontend';
import { backend } from './backend';
import { data } from './data';
import { product } from './product';
import { ux } from './ux';
import { mgmtConsultant } from './mgmt-consultant';
import { techConsultant } from './tech-consultant';
import { finance } from './finance';
import { marketing } from './marketing';
import { projectOps } from './project-ops';
import { other } from './other';

/** All role profiles; "other" (generic content) is last and is the fallback. */
export const ROLES: RoleProfile[] = [
  frontend, backend, data, product, ux, mgmtConsultant, techConsultant, finance, marketing, projectOps, other,
];
export const getRole = (id: string | undefined): RoleProfile => ROLES.find((r) => r.id === id) ?? other;
