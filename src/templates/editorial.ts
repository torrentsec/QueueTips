/**
 * The "editorial" CV template: its name and description, fonts, which roles it suits and
 * how it maps to Word (one or two columns). The layout itself is in the matching .css
 * file; the HTML comes from ./render.ts, shared by every template.
 */
import type { TemplateDef } from '../types';
import { SANS, SERIF } from './fontstacks';
import './editorial.css';

export const editorial: TemplateDef = {
  id: 'editorial',
  name: { en: 'Editorial', ko: '에디토리얼' },
  description: {
    en: 'A magazine-style single column with a large serif name and generous letter-spacing, for designers and creatives.',
    ko: '큼직한 세리프 이름과 넉넉한 자간으로 구성한 매거진 스타일 단일 열 템플릿으로, 디자이너와 크리에이티브 직무에 어울립니다.',
  },
  atsSafe: false,
  density: 'spacious',
  recommendedRoles: ['ux', 'marketing'],
  fontPairs: [
    { id: 'serif-inter', label: 'Source Serif + Inter', heading: SERIF, body: SANS },
    { id: 'serif', label: 'Source Serif', heading: SERIF, body: SERIF },
  ],
  cssFile: 'editorial.css',
  features: { sidebar: false },
  sectionOrderOverride: ['profile', 'experience', 'education', 'skills', 'extras'],
  atsWarning: {
    en: 'Some applicant tracking systems read stylised layouts poorly. Use it for design or marketing roles, or send a single-column version to large employers.',
    ko: '일부 지원자 추적 시스템(ATS)은 스타일이 강한 레이아웃을 제대로 읽지 못할 수 있습니다. 디자인·마케팅 직무에 사용하거나, 대기업에는 단순한 단일 열 버전을 제출하세요.',
  },
  docx: {
    fonts: [{ heading: 'Georgia', body: 'Calibri' }, { heading: 'Georgia', body: 'Georgia' }],
    sizes: { name: 28, h1: 10.5, h2: 11.5, body: 10.5 },
    h1Caps: true, h1Rule: false,
    spacing: { sectionBefore: 16, entryAfter: 8, line: 1.2 },
    marginsMm: { top: 16, right: 18, bottom: 16, left: 18 },
    twoColumn: false,
  },
};
