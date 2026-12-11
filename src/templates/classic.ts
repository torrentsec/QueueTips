/**
 * The "classic" CV template: its name and description, fonts, which roles it suits and
 * how it maps to Word (one or two columns). The layout itself is in the matching .css
 * file; the HTML comes from ./render.ts, shared by every template.
 */
import type { TemplateDef } from '../types';
import { SERIF, SANS } from './fontstacks';
import './classic.css';

export const classic: TemplateDef = {
  id: 'classic',
  name: { en: 'Classic', ko: '클래식' },
  description: {
    en: 'Single column with serif headings and a centred header, for traditional finance, law and public-sector CVs.',
    ko: '세리프 제목과 가운데 정렬 헤더의 단일 열 템플릿으로, 금융·법률·공공 분야에 어울리는 전통적인 스타일입니다.',
  },
  atsSafe: true,
  density: 'standard',
  recommendedRoles: ['finance', 'mgmt-consultant', 'project-ops', 'other'],
  fontPairs: [
    { id: 'serif', label: 'Source Serif', heading: SERIF, body: SERIF },
    { id: 'serif-inter', label: 'Source Serif + Inter', heading: SERIF, body: SANS },
  ],
  cssFile: 'classic.css',
  docx: {
    fonts: [{ heading: 'Georgia', body: 'Georgia' }, { heading: 'Georgia', body: 'Calibri' }],
    sizes: { name: 22, h1: 11, h2: 10.5, body: 10.5 },
    h1Caps: true, h1Rule: true,
    spacing: { sectionBefore: 10, entryAfter: 6, line: 1.15 },
    marginsMm: { top: 16, right: 18, bottom: 16, left: 18 },
  },
};
