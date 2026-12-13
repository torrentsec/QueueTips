/**
 * Interview prep: the list of modules and how to load them
 * ========================================================
 *
 * The modules are large (about 80 KB of text each), so each one is its own chunk, loaded with a
 * dynamic import only when its page opens. The hub and the navigation need only the small facts
 * below, so they never load a module.
 *
 * Adding a specialism: write src/content/interview/modules/<slug>.ts, add the slug to
 * MODULE_SLUGS in schema.ts, then add a line to MODULE_META and LOADERS here. The prerender
 * script and the sitemap pick it up from MODULE_META.
 */

import type { Bi } from '../../types';
import type { ModuleSlug, PrepModule } from './schema';

/** What the hub and navigation show for a module, without loading it. Same order as MODULE_SLUGS. */
export interface ModuleMeta { slug: ModuleSlug; kind: PrepModule['kind']; title: Bi; summary: Bi }

const b = (en: string, ko: string): Bi => ({ en, ko });

export const MODULE_META: ModuleMeta[] = [
  { slug: 'case-interviews', kind: 'fundamentals', title: b('Case interview fundamentals', '케이스 인터뷰 기본기'),
    summary: b('Formats, structuring, market sizing, maths, charts, synthesis and a 4-week plan.', '형식, 구조화, 시장 규모 추정, 암산, 차트, 종합, 4주 준비 계획.') },
  { slug: 'm-and-a', kind: 'specialism', title: b('M&A', 'M&A'),
    summary: b('Commercial due diligence, synergies, valuation basics and post-merger integration.', '상업 실사, 시너지, 가치평가 기초, 인수 후 통합(PMI).') },
  { slug: 'carve-outs', kind: 'specialism', title: b('Carve-outs and divestitures', '카브아웃과 사업 매각'),
    summary: b('Separation planning, TSAs, Day 1 readiness and stranded costs.', '분리 계획, TSA, Day 1 준비, 좌초 비용.') },
  { slug: 'digital-transformation', kind: 'specialism', title: b('Digital transformation', '디지털 전환'),
    summary: b('Value-led roadmaps, product operating models, legacy modernisation and adoption.', '가치 중심 로드맵, 제품 운영 모델, 레거시 현대화, 변화 정착.') },
  { slug: 'operating-model', kind: 'specialism', title: b('Operating model design', '운영 모델 설계'),
    summary: b('Design principles, the operating model canvas, spans and layers, and sourcing.', '설계 원칙, 운영 모델 캔버스, 관리 범위와 계층, 소싱.') },
  { slug: 'agile', kind: 'specialism', title: b('Agile and agile at scale', '애자일과 대규모 애자일'),
    summary: b('Team and portfolio agility, scaling frameworks critiqued, flow metrics, agile in regulated FS.', '팀·포트폴리오 애자일, 확장 프레임워크 비판, 흐름 지표, 규제 금융권의 애자일.') },
  { slug: 'cost-performance', kind: 'specialism', title: b('Cost and performance improvement', '비용 및 성과 개선'),
    summary: b('Cost baselines, lever families, zero-based budgeting and making savings stick.', '비용 기준선, 개선 레버, 제로 기반 예산, 절감 효과 유지.') },
  { slug: 'tech-data-ai', kind: 'specialism', title: b('Technology strategy, data and AI', '기술 전략, 데이터, AI'),
    summary: b('IT strategy, cloud economics, data strategy and AI use cases with their risks.', 'IT 전략, 클라우드 경제성, 데이터 전략, AI 활용 사례와 리스크.') },
  { slug: 'fs-regulation', kind: 'specialism', title: b('Financial services regulation', '금융 규제'),
    summary: b('Operational resilience, Consumer Duty, DORA and more: UK-led, with notes for other markets.', '운영 회복력, Consumer Duty, DORA 등: 영국 중심, 타 시장 참고.') },
];

/** One dynamic import per module, so Vite makes one chunk each. Paths must stay plain strings. */
const LOADERS: Record<ModuleSlug, () => Promise<{ MODULE: PrepModule }>> = {
  'case-interviews': () => import('./modules/case-interviews'),
  'm-and-a': () => import('./modules/m-and-a'),
  'carve-outs': () => import('./modules/carve-outs'),
  'digital-transformation': () => import('./modules/digital-transformation'),
  'operating-model': () => import('./modules/operating-model'),
  agile: () => import('./modules/agile'),
  'cost-performance': () => import('./modules/cost-performance'),
  'tech-data-ai': () => import('./modules/tech-data-ai'),
  'fs-regulation': () => import('./modules/fs-regulation'),
};

/** Load one module (its chunk is fetched the first time and cached by the browser after). */
export const loadModule = async (slug: ModuleSlug): Promise<PrepModule> => (await LOADERS[slug]()).MODULE;

/** Load every module, for the flashcards and the case picker. */
export const loadAllModules = (): Promise<PrepModule[]> => Promise.all(MODULE_META.map((m) => loadModule(m.slug)));

/** Is this string a module slug? For reading URLs. */
export const isModuleSlug = (value: string): value is ModuleSlug => MODULE_META.some((m) => m.slug === value);
