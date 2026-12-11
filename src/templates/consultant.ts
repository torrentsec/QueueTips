/**
 * The "consultant" CV template: its name and description, fonts, which roles it suits and
 * how it maps to Word (one or two columns). The layout itself is in the matching .css
 * file; the HTML comes from ./render.ts, shared by every template.
 */
import type { TemplateDef } from '../types';
import { SANS, SERIF } from './fontstacks';
import './consultant.css';

export const consultant: TemplateDef = {
  id: 'consultant',
  name: { en: 'Consultant', ko: '컨설턴트' },
  description: {
    en: 'Restrained single column with a boxed "Selected impact" summary and engagement-style experience.',
    ko: '절제된 단일 열 구성에 핵심 성과 요약 박스와 프로젝트 중심 경력 섹션을 갖춘 템플릿.',
  },
  atsSafe: true,
  density: 'standard',
  recommendedRoles: ['mgmt-consultant', 'tech-consultant', 'product'],
  fontPairs: [
    { id: 'serif-inter', label: 'Source Serif + Inter', heading: SERIF, body: SANS },
    { id: 'inter', label: 'Inter', heading: SANS, body: SANS },
  ],
  cssFile: 'consultant.css',
  features: { impactBox: true },
  docx: {
    fonts: [{ heading: 'Georgia', body: 'Calibri' }, { heading: 'Calibri', body: 'Calibri' }],
    sizes: { name: 21, h1: 10.5, h2: 10.5, body: 10.5 },
    h1Caps: true, h1Rule: true,
    spacing: { sectionBefore: 10, entryAfter: 6, line: 1.1 },
    marginsMm: { top: 16, right: 18, bottom: 16, left: 18 },
  },
};
