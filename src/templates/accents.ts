/**
 * Accent colours a CV can use. A short, muted list on purpose: bright colours print badly and
 * look less professional to UK and US recruiters.
 */
import type { AccentId, Bi } from '../types';
/** Five muted accent presets (no free colour picker). */
export const ACCENTS: { id: AccentId; name: Bi; hex: string }[] = [
  { id: 'navy', name: { en: 'Navy', ko: '네이비' }, hex: '#1f3a5f' },
  { id: 'slate', name: { en: 'Slate', ko: '슬레이트' }, hex: '#46505c' },
  { id: 'forest', name: { en: 'Forest', ko: '포레스트' }, hex: '#2f5d50' },
  { id: 'burgundy', name: { en: 'Burgundy', ko: '버건디' }, hex: '#7a2e3a' },
  { id: 'teal', name: { en: 'Teal', ko: '틸' }, hex: '#1d6670' },
];
