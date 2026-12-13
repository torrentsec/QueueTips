/**
 * Interview prep: search and social metadata
 * ==========================================
 *
 * `headFor` returns what belongs in <head> for each interview-prep page: title, meta description,
 * canonical URL and JSON-LD (a BreadcrumbList on every page, plus a FAQPage on module pages).
 * Pure, so the page script applies it in the browser and scripts/prerender-interview.mjs writes the
 * same values into the static HTML for crawlers.
 *
 * Note: since 2023 Google shows FAQ rich results only for government and health sites. The FAQ
 * markup is still valid and other engines read it, but it is not a ranking plan.
 */

import type { PrepModule } from '../../content/interview/schema';
import { PREP_UI, pick } from '../../content/interview/ui';
import { PREP_BASE, prepPath, type PrepPage } from '../../core/prepRoute';

/** The site's public address; canonical URLs, breadcrumbs and the sitemap are built from it. */
export const SITE_URL = 'https://queuetips.stunt-cape-revoke.workers.dev';

/** What a page needs in its <head>. `jsonLd` objects are each written as one application/ld+json script. */
export interface PrepHead { title: string; description: string; canonical: string; jsonLd: object[] }

/** One BreadcrumbList item. */
const crumb = (position: number, name: string, path: string): object =>
  ({ '@type': 'ListItem', position, name, item: SITE_URL + path });

/**
 * Title, description, canonical and JSON-LD for a page.
 * @param page    which page (from parsePrepPath); not-found gets the hub's head
 * @param module  the loaded module, required when page is a module page
 * @param lang    the language of the title and description
 */
export function headFor(page: PrepPage, module: PrepModule | undefined, lang: 'en' | 'ko'): PrepHead {
  const U = PREP_UI;
  const homeName = pick(U.home, lang);
  const sectionName = pick(U.section, lang);
  const crumbs = [crumb(1, homeName, '/'), crumb(2, sectionName, PREP_BASE)];
  const path = prepPath(page);

  let title = pick(U.hubSeoTitle, lang);
  let description = pick(U.hubSeoDescription, lang);
  const jsonLd: object[] = [];

  if (page.page === 'practice') {
    title = pick(U.practiceSeoTitle, lang);
    description = pick(U.practiceSeoDescription, lang);
    crumbs.push(crumb(3, pick(U.practiceName, lang), path));
  } else if (page.page === 'module' && module) {
    title = pick(module.seo.title, lang);
    description = pick(module.seo.description, lang);
    crumbs.push(crumb(3, pick(module.title, lang), path));
    if (module.questions.length) {
      jsonLd.push({
        '@context': 'https://schema.org', '@type': 'FAQPage',
        mainEntity: module.questions.map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.answer } })),
      });
    }
  }
  jsonLd.unshift({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs });
  return { title, description, canonical: SITE_URL + path, jsonLd };
}
