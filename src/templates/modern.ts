/**
 * The "modern" CV template: its name and description, fonts, which roles it suits and
 * how it maps to Word (one or two columns). The layout itself is in the matching .css
 * file; the HTML comes from ./render.ts, shared by every template.
 */
import type { TemplateDef } from '../types';
import { SANS, SERIF } from './fontstacks';
import './modern.css';

export const modern: TemplateDef = {
  id: 'modern',
  name: { en: 'Modern', ko: '모던' },
  description: {
    en: 'Single column, clean sans-serif with thin accent rules. A safe default for most roles.',
    ko: '단일 열, 깔끔한 산세리프와 얇은 포인트 라인. 대부분의 직무에 무난한 기본 템플릿.',
  },
  atsSafe: true,
  density: 'standard',
  recommendedRoles: ['frontend', 'backend', 'data', 'product', 'marketing', 'project-ops', 'tech-consultant', 'other'],
  fontPairs: [
    { id: 'inter', label: 'Inter', heading: SANS, body: SANS },
    { id: 'serif-inter', label: 'Source Serif + Inter', heading: SERIF, body: SANS },
  ],
  cssFile: 'modern.css',
  docx: {
    fonts: [{ heading: 'Calibri', body: 'Calibri' }, { heading: 'Cambria', body: 'Calibri' }],
    sizes: { name: 22, h1: 11, h2: 10.5, body: 10.5 },
    h1Caps: true, h1Rule: true,
    spacing: { sectionBefore: 10, entryAfter: 6, line: 1.1 },
    marginsMm: { top: 16, right: 18, bottom: 16, left: 18 },
  },
};
