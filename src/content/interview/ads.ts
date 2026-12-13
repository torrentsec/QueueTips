/**
 * Interview prep: ad configuration
 * ================================
 *
 * The one place that decides whether ad slots appear on the interview-prep content pages. It ships
 * disabled, so no slot is rendered and no ad provider is contacted.
 *
 * Before turning it on: choose an ad network, add a consent banner (most networks set cookies, which
 * needs UK GDPR / PECR consent), and mention it in the privacy page. Slots only ever appear on the
 * public content pages, between the body of knowledge and the common mistakes: never inside a case,
 * a question, a practice tool or the CV builder, so CV data is never near an ad.
 */

export const AD_CONFIG = {
  /** Master switch. While false the views render nothing for ads. */
  enabled: false,
} as const;

/** The name of the single allowed slot, used in the markup and by the ad script's selector. */
export const AD_SLOT_MODULE_MID = 'module-mid';
