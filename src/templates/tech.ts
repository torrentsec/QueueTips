/**
 * The "tech" CV template: its name and description, fonts, which roles it suits and
 * how it maps to Word (one or two columns). The layout itself is in the matching .css
 * file; the HTML comes from ./render.ts, shared by every template.
 */
import type { TemplateDef } from '../types';
import { SANS, MONO } from './fontstacks';
import './tech.css';

export const tech: TemplateDef = {
  id: 'tech',
  name: { en: 'Tech', ko: '테크' },
  description: {
    en: 'Single column with a tech-stack band and monospace touches for links and dates.',
    ko: '단일 열에 기술 스택 박스와 링크·날짜의 고정폭 포인트를 더한 개발자용 템플릿.',
  },
  atsSafe: true,
  density: 'standard',
  recommendedRoles: ['frontend', 'backend', 'data', 'tech-consultant'],
  fontPairs: [
    { id: 'inter', label: 'Inter', heading: SANS, body: SANS },
    { id: 'inter-mono', label: 'Inter + IBM Plex Mono', heading: MONO, body: SANS },
  ],
  cssFile: 'tech.css',
  features: { skillsBand: true },
  headings: { skills: 'Technical skills' },
  docx: {
    fonts: [{ heading: 'Calibri', body: 'Calibri' }, { heading: 'Arial', body: 'Calibri' }],
    sizes: { name: 21, h1: 10.5, h2: 10.5, body: 10.5 },
    h1Caps: true, h1Rule: true,
    spacing: { sectionBefore: 10, entryAfter: 6, line: 1.1 },
    marginsMm: { top: 16, right: 18, bottom: 16, left: 18 },
  },
};
