/**
 * Interview prep: the content schema
 * ==================================
 *
 * One shape for every interview-prep module: the case interview fundamentals and each consulting
 * specialism (M&A, carve-outs, operating model…). Writers fill a `PrepModule` in one file under
 * src/content/interview/modules/; the pages, the practice tools and the prerendered SEO pages all
 * read it, and test/interview.test.ts checks every module against the rules below.
 *
 * Text format (the same as the guides, rendered by ui/richText.ts and views/interview):
 *   - a blank line starts a new paragraph;
 *   - a line starting with "- " is a bullet;
 *   - no other markup (no **bold**, no #headings, no links in body text: links go in `sources`).
 *
 * Language: headings, tips, glossary and market notes are bilingual (`Bi`). Long English text
 * (body of knowledge, model answers, case dialogue) stays English, with a one or two sentence
 * Korean summary in `summaryKo`, because candidates must answer in English. Writers leave every
 * Korean field as '' and the translation pass fills them; the test fails on an empty one.
 *
 * Full rules and limits: docs/interview-prep/SCHEMA.md. House style: docs/interview-prep/STYLE.md.
 */

import type { Bi } from '../../types';

/** The modules, in the order the hub lists them. The slug is the URL: /interview-prep/<slug>. */
export const MODULE_SLUGS = [
  'case-interviews', 'm-and-a', 'carve-outs', 'digital-transformation', 'operating-model',
  'agile', 'cost-performance', 'tech-data-ai', 'fs-regulation',
] as const;
export type ModuleSlug = typeof MODULE_SLUGS[number];

/** Interview level a case or question is pitched at. "manager" marks a stretch question. */
export type Level = 'consultant' | 'senior-consultant' | 'manager';

/** Markets with their own notes. The UK is the default; others appear only where they really differ. */
export type Market = 'uk' | 'us' | 'ca' | 'au' | 'nz';

/** A titled block of English body text with a Korean summary. */
export interface KnowledgeSection {
  /** kebab-case, unique in the module; used as the in-page anchor. */
  id: string;
  heading: Bi;
  /** English, in the text format above. 150–600 words. */
  body: string;
  /** Korean: one or two sentences on what this section says. */
  summaryKo: string;
}

/** A framework or tool, including when it is the wrong tool. */
export interface Framework {
  id: string;
  name: Bi;
  /** What it is, in two or three sentences. */
  whatItIs: string;
  /** How to use it in an interview answer, with a short example. */
  howToUse: string;
  /** When NOT to use it, and what to do instead. Required: interviewers mark down forced frameworks. */
  whenNotToUse: string;
  summaryKo: string;
}

/** One table of case data (an exhibit). Numbers as strings so units and formatting are kept. */
export interface Exhibit {
  title: Bi;
  headers: string[];
  rows: string[][];
  /** Where the numbers come from, e.g. "Illustrative figures". Never real client data. */
  note?: string;
}

export type StageKind = 'prompt' | 'clarify' | 'structure' | 'analysis' | 'maths' | 'exhibit' | 'brainstorm' | 'synthesis';

/** One step of a worked case. The practice view reveals these one at a time. */
export interface CaseStage {
  kind: StageKind;
  heading: Bi;
  /** What the interviewer says or hands over at this step. */
  interviewer: string;
  /** A strong candidate's answer, written as they would say it (first person, answer first). */
  candidate: string;
  /** Coach's notes: why this answer works, what weaker answers do. Optional. */
  notes?: string;
  exhibit?: Exhibit;
  /** For maths stages: the working, one step per line, so readers can check every number. */
  working?: string[];
}

export interface WorkedCase {
  id: string;
  title: Bi;
  /** Candidate-led: the candidate drives; interviewer-led: the interviewer asks set questions in turn. */
  format: 'candidate-led' | 'interviewer-led';
  level: Level;
  /** Minutes a strong candidate would take. */
  minutes: number;
  /** Korean summary of the case and its answer. */
  summaryKo: string;
  stages: CaseStage[];
}

export interface TechQuestion {
  id: string;
  /** The question as an interviewer would ask it, in English. */
  q: string;
  /** The question in Korean, so candidates can check they understood it. */
  qKo: string;
  level: Level;
  /** A model answer in English: answer first, then two to four supporting points. 80–250 words. */
  answer: string;
  /** What a strong answer includes: three to five short bullets the reader can self-mark against. */
  strongIncludes: string[];
  summaryKo: string;
}

/** Communication advice for Korean candidates. Fully bilingual. */
export interface KoreanTip {
  title: Bi;
  body: Bi;
  /** Optional before/after phrasing: what candidates often say, and the stronger version. */
  example?: { weak: string; strong: string };
}

export interface GlossaryTerm {
  /** The English term as used in interviews, e.g. "Transitional services agreement (TSA)". */
  en: string;
  /** The usual Korean term, e.g. "과도기 서비스 계약(TSA)". Keep the English acronym where Korean practice does. */
  ko: string;
  /** A one-sentence definition in each language. */
  definition: Bi;
}

export interface MarketNote {
  market: Market;
  note: Bi;
}

/** A source for a fact that could be wrong or go out of date (regulation dates, published formats). */
export interface Source {
  title: string;
  publisher: string;
  url: string;
  /** When it was checked, YYYY-MM. */
  checked: string;
  /** Which claim in the module it supports. */
  supports: string;
}

export interface PrepModule {
  slug: ModuleSlug;
  kind: 'fundamentals' | 'specialism';
  title: Bi;
  /** One sentence for the hub card. */
  summary: Bi;
  /** Search result title (≤ 60 characters) and description (≤ 155 characters), in each language. */
  seo: { title: Bi; description: Bi };
  /** When the content was last checked, YYYY-MM. */
  updated: string;
  overview: Bi;
  /** What interviewers are testing in this specialism: four to seven bullets. */
  interviewersTest: Bi[];
  knowledge: KnowledgeSection[];
  frameworks: Framework[];
  cases: WorkedCase[];
  questions: TechQuestion[];
  mistakes: Bi[];
  koreanTips: KoreanTip[];
  glossary: GlossaryTerm[];
  marketNotes: MarketNote[];
  sources: Source[];
}
