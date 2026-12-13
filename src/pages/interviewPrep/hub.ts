/**
 * Interview prep hub (/interview-prep)
 * ====================================
 *
 * Draws the hub from views/interview/hub.ts and sets the page's title, description and JSON-LD.
 * The hub needs only the small MODULE_META list, so no module content is loaded here. Links are
 * ordinary <a href="/interview-prep/…"> links; main.ts turns them into History API navigation.
 */

import { MODULE_META } from '../../content/interview/index';
import { getLang } from '../../services/i18n';
import { renderHub } from '../../views/interview/hub';
import { headFor } from '../../views/interview/seo';
import { applyHead } from './head';

/**
 * Draw the hub.
 * @param notFound  true when the URL was an unknown path under /interview-prep (shows a short note)
 */
export function renderPrepHub(el: HTMLElement, notFound = false): void {
  const lang = getLang();
  el.innerHTML = renderHub(MODULE_META, lang, notFound);
  applyHead(headFor({ page: 'hub' }, undefined, lang));
}
