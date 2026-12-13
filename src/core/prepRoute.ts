/**
 * Reading interview-prep URLs
 * ===========================
 *
 * The interview-prep section uses real paths instead of hash routes, so search engines can index it:
 *
 *   /interview-prep                       the hub
 *   /interview-prep/case-interviews       the fundamentals module
 *   /interview-prep/specialisms/<slug>    one specialism module
 *   /interview-prep/practice              timer, maths drill, flashcards, case picker
 *
 * Anything else under /interview-prep is "not-found" (the hub shows a short note). These helpers
 * read and build those paths without touching the browser, so the rules are unit-tested in Node
 * (test/core.test.ts) and shared by the router, the views and the prerender script.
 */

import { MODULE_SLUGS, type ModuleSlug } from '../content/interview/schema';

/** The path prefix of the whole section. */
export const PREP_BASE = '/interview-prep';

/** What a prep path asks for. */
export type PrepPage =
  | { page: 'hub' }
  | { page: 'practice' }
  | { page: 'module'; slug: ModuleSlug }
  | { page: 'not-found' };

/** Is this a known module slug? */
const isSlug = (s: string): s is ModuleSlug => (MODULE_SLUGS as readonly string[]).includes(s);

/** Does this pathname belong to the section? ("/interview-prep" and "/interview-prep/…", not "/interview-prepx".) */
export const isPrepPath = (pathname: string): boolean => pathname === PREP_BASE || pathname.startsWith(PREP_BASE + '/');

/**
 * Read a pathname. A trailing slash is ignored. The fundamentals module lives at
 * /interview-prep/case-interviews and every other module under /specialisms/, so
 * /interview-prep/m-and-a and /interview-prep/specialisms/case-interviews are both not-found.
 * A badly encoded segment is not-found, not an error.
 */
export function parsePrepPath(pathname: string): PrepPage {
  if (!isPrepPath(pathname)) return { page: 'not-found' };
  let parts: string[];
  try {
    parts = pathname.slice(PREP_BASE.length).split('/').filter(Boolean).map(decodeURIComponent);
  } catch {
    return { page: 'not-found' };
  }
  if (parts.length === 0) return { page: 'hub' };
  if (parts.length === 1 && parts[0] === 'practice') return { page: 'practice' };
  if (parts.length === 1 && parts[0] === 'case-interviews') return { page: 'module', slug: 'case-interviews' };
  if (parts.length === 2 && parts[0] === 'specialisms' && parts[1] !== 'case-interviews' && isSlug(parts[1])) return { page: 'module', slug: parts[1] };
  return { page: 'not-found' };
}

/** The path of a module page: the inverse of parsePrepPath. */
export const modulePath = (slug: ModuleSlug): string =>
  slug === 'case-interviews' ? `${PREP_BASE}/case-interviews` : `${PREP_BASE}/specialisms/${slug}`;

/** The path of any prep page (not-found maps to the hub). */
export function prepPath(p: PrepPage): string {
  if (p.page === 'module') return modulePath(p.slug);
  if (p.page === 'practice') return `${PREP_BASE}/practice`;
  return PREP_BASE;
}
