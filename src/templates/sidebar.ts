/**
 * The "sidebar" CV template: its name and description, fonts, which roles it suits and
 * how it maps to Word (one or two columns). The layout itself is in the matching .css
 * file; the HTML comes from ./render.ts, shared by every template.
 */
import type { TemplateDef } from '../types';
import { SANS, SERIF } from './fontstacks';
import './sidebar.css';

export const sidebar: TemplateDef = {
  id: 'sidebar',
  name: { en: 'Sidebar', ko: '사이드바' },
  description: {
    en: 'Two-column layout with a tinted side rail for skills and languages, and experience in the main column.',
    ko: '기술과 언어를 담은 색조 사이드바와 경력 중심의 본문으로 나뉜 2단 레이아웃입니다.',
  },
  atsSafe: false,
  density: 'standard',
  recommendedRoles: ['ux', 'marketing'],
  features: { sidebar: true },
  atsWarning: {
    en: 'Some applicant tracking systems read two-column layouts poorly. Use it for design or marketing roles, or send a single-column version to large employers.',
    ko: '일부 채용 관리 시스템(ATS)은 2단 레이아웃을 제대로 읽지 못할 수 있습니다. 디자인·마케팅 직무에 사용하거나, 대기업에는 단일 열 버전을 제출하세요.',
  },
  fontPairs: [
    { id: 'inter', label: 'Inter', heading: SANS, body: SANS },
    { id: 'serif-inter', label: 'Source Serif + Inter', heading: SERIF, body: SANS },
  ],
  cssFile: 'sidebar.css',
  docx: {
    fonts: [{ heading: 'Calibri', body: 'Calibri' }, { heading: 'Cambria', body: 'Calibri' }],
    sizes: { name: 22, h1: 10.5, h2: 10.5, body: 10.5 },
    h1Caps: true, h1Rule: true,
    spacing: { sectionBefore: 10, entryAfter: 6, line: 1.1 },
    marginsMm: { top: 16, right: 18, bottom: 16, left: 18 },
    twoColumn: true,
  },
};
