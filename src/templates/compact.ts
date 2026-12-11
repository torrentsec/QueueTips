/**
 * The "compact" CV template: its name and description, fonts, which roles it suits and
 * how it maps to Word (one or two columns). The layout itself is in the matching .css
 * file; the HTML comes from ./render.ts, shared by every template.
 */
import type { TemplateDef } from '../types';
import { SANS, SERIF } from './fontstacks';
import './compact.css';

export const compact: TemplateDef = {
  id: 'compact',
  name: { en: 'Compact', ko: '컴팩트' },
  description: {
    en: 'Tight spacing and minimal rules so an experienced career fits on two pages.',
    ko: '촘촘한 간격과 최소한의 선으로 풍부한 경력도 두 페이지에 담을 수 있는 템플릿입니다.',
  },
  atsSafe: true,
  density: 'compact',
  recommendedRoles: ['backend', 'frontend', 'product', 'mgmt-consultant', 'finance', 'project-ops'],
  fontPairs: [
    { id: 'inter', label: 'Inter', heading: SANS, body: SANS },
    { id: 'serif-inter', label: 'Source Serif + Inter', heading: SERIF, body: SANS },
  ],
  cssFile: 'compact.css',
  docx: {
    fonts: [{ heading: 'Calibri', body: 'Calibri' }, { heading: 'Cambria', body: 'Calibri' }],
    sizes: { name: 17, h1: 10, h2: 10, body: 10 },
    h1Caps: true, h1Rule: false,
    spacing: { sectionBefore: 7, entryAfter: 4, line: 1.0 },
    marginsMm: { top: 16, right: 18, bottom: 16, left: 18 },
  },
};
