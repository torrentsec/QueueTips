/**
 * Routes and navigation
 * =====================
 *
 * Which page draws each URL, and how the pages are grouped in the navigation.
 *
 * URLs are hash routes: #/<page>/<argument>. For example #/builder, #/guides/uk-vs-korean or
 * #/rewrite/0.2. Hash routes need no server configuration, so the site works as plain static files.
 * Reading a hash is in core/hashRoute.ts.
 *
 * The one exception is the interview-prep section, which uses real paths (/interview-prep/…): see PREP_PAGE below.
 *
 * Navigation has two levels, so no menu shows more than five items at once:
 *   - four task-based groups (Home, Make, Polish, Prepare): top bar on desktop, tab bar on phones;
 *   - the pages in the current group: a second bar under the header.
 */

import type { Bi } from './types';
import { UI } from './content/ui';
import { renderLanding } from './pages/landing';
import { renderBuilder } from './pages/builder';
import { renderImport } from './pages/import';
import { renderPrompts } from './pages/prompts';
import { renderCheck } from './pages/check';
import { renderGuides } from './pages/guides';
import { renderInterview, renderLinkedin, renderPhone, renderPhrases } from './pages/toolkit';
import { renderCoverPage } from './pages/cover';
import { renderKeywords } from './pages/keywords';
import { renderRewrite } from './pages/rewrite';
import { renderExamples } from './pages/examples';
import { renderAbout } from './pages/about';
import { PREP_UI } from './content/interview/ui';

/** A page draws itself into `el`. `arg` is the part of the URL after the page name, if any. */
export type Page = (el: HTMLElement, arg?: string) => void;

/** Page name (the first part of the hash) → the function that draws it. '' is the home page. */
export const ROUTES: Record<string, Page> = {
  '': renderLanding,
  about: renderAbout,
  // Make
  builder: renderBuilder, cover: renderCoverPage, import: renderImport, examples: renderExamples,
  // Polish
  check: renderCheck, rewrite: renderRewrite, keywords: renderKeywords, prompts: renderPrompts, phrases: renderPhrases,
  // Prepare
  interview: renderInterview, phone: renderPhone, linkedin: renderLinkedin, guides: renderGuides,
};

/**
 * The interview-prep section is not a hash route: it lives at real paths under /interview-prep (see
 * core/prepRoute.ts and main.ts), so crawlers can index it. It still appears in the Prepare group of
 * the navigation under this name; main.ts links it to PREP_BASE instead of "#/interview-prep".
 */
export const PREP_PAGE = 'interview-prep';

/** Outline icons for the four groups (24×24 SVG paths, drawn with the current text colour). */
const ICON = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  make: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  polish: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path d="m6.3 6.3 2.1 2.1M15.6 15.6l2.1 2.1M6.3 17.7l2.1-2.1M15.6 8.4l2.1-2.1"/>',
  prepare: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
};
export type GroupId = keyof typeof ICON;

/** A navigation group: its id (and icon), its label, and its pages as [page name, label]. The first page is where the group link goes. */
export interface NavGroup { id: GroupId; label: Bi; items: [string, Bi][] }

export const GROUPS: NavGroup[] = [
  { id: 'home', label: UI.nav.home, items: [['', UI.nav.home], ['about', UI.info.nav]] },
  { id: 'make', label: UI.groups.make, items: [['builder', UI.nav.builder], ['cover', UI.nav2.cover], ['import', UI.nav.import], ['examples', UI.nav2.examples]] },
  { id: 'polish', label: UI.groups.polish, items: [['check', UI.nav.check], ['rewrite', UI.nav2.rewrite], ['keywords', UI.nav2.keywords], ['prompts', UI.nav.prompts], ['phrases', UI.nav2.phrases]] },
  { id: 'prepare', label: UI.groups.prepare, items: [['interview', UI.nav2.interview], ['phone', UI.nav2.phone], ['linkedin', UI.nav2.linkedin], ['guides', UI.nav.guides], [PREP_PAGE, PREP_UI.nav]] },
];

/** The group a page belongs to. Unknown pages count as Home. */
export const groupOf = (page: string): NavGroup => GROUPS.find((g) => g.items.some(([name]) => name === page)) ?? GROUPS[0];

/** A group's icon as inline SVG, hidden from screen readers (the label next to it says the same). */
export const icon = (id: GroupId): string =>
  `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[id]}</svg>`;
