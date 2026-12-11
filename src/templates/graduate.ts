/**
 * The "graduate" CV template: its name and description, fonts, which roles it suits and
 * how it maps to Word (one or two columns). The layout itself is in the matching .css
 * file; the HTML comes from ./render.ts, shared by every template.
 */
import type { TemplateDef } from '../types';
import { SANS, SERIF } from './fontstacks';
import './graduate.css';

export const graduate: TemplateDef = {
  id: 'graduate',
  name: { en: 'Graduate', ko: '신입/졸업생' },
  description: {
    en: 'Spacious single column that leads with education, ideal for students and early-career applicants.',
    ko: '학력을 먼저 보여주는 여유로운 단일 열 구성으로, 신입이나 사회 초년생에게 잘 맞습니다.',
  },
  atsSafe: true,
  density: 'spacious',
  recommendedRoles: ['data', 'other', 'frontend'],
  sectionOrderOverride: ['profile', 'education', 'experience', 'skills', 'extras'],
  headings: { experience: 'Experience & projects' },
  fontPairs: [
    { id: 'inter', label: 'Inter', heading: SANS, body: SANS },
    { id: 'serif-inter', label: 'Source Serif + Inter', heading: SERIF, body: SANS },
  ],
  cssFile: 'graduate.css',
  docx: {
    fonts: [{ heading: 'Calibri', body: 'Calibri' }, { heading: 'Cambria', body: 'Calibri' }],
    sizes: { name: 22, h1: 11.5, h2: 11, body: 11 },
    h1Caps: true, h1Rule: false,
    spacing: { sectionBefore: 14, entryAfter: 8, line: 1.2 },
    marginsMm: { top: 16, right: 18, bottom: 16, left: 18 },
  },
};
