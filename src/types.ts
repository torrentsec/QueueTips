export type Lang = 'en' | 'ko';
export interface Bi { en: string; ko: string }

export interface Profile {
  fullName: string; headline: string; email: string; phone: string;
  location: string; linkedin: string; rightToWork: string; summary: string;
  github?: string; portfolio?: string;
}
export interface Experience {
  id: string; title: string; employer: string; employerNote: string;
  location: string; start: string; end: string; bullets: string[];
}
export interface Education {
  id: string; qualification: string; institution: string; location: string;
  start: string; end: string; details: string;
}
export interface Extras { languages: string; certifications: string; interests: string; references: string }
export interface CV {
  id: string; label: string; updatedAt: number;
  /** RoleProfile id; missing or unknown means 'other' */
  roleId?: string;
  layout?: LayoutChoice;
  profile: Profile; experience: Experience[]; education: Education[];
  skills: string[]; extras: Extras;
}

export type Section = 'profile' | 'experience' | 'education' | 'skills' | 'extras' | 'general';
export interface PromptDef {
  id: string; section: Section; title: Bi;
  /** Korean-first explanation of what the prompt does and how to use it */
  explain: Bi;
  /** If set, the UI shows a textarea with this label; its value is passed as `input` */
  input?: Bi;
  /** Returns the English prompt, filled from the CV; use [PLACEHOLDER] for missing data */
  build: (cv: CV, input: string) => string;
}

export interface GuideSection { heading: Bi; body: Bi } // body: paragraphs split by \n\n, lines starting "- " are bullets
export interface GuidePage { id: string; title: Bi; summary: Bi; sections: GuideSection[] }

export interface LandingContent { title: Bi; intro: Bi; diffs: { korean: Bi; uk: Bi }[] }

export interface CheckContext { pages: number }
export interface CheckResult { pass: boolean; fix: Bi; detail?: string }
export interface CheckRule { id: string; title: Bi; weight: number; run: (cv: CV, ctx: CheckContext) => CheckResult }

export interface ImportFlag {
  id: string; severity: 'remove' | 'fix'; pattern: RegExp; title: Bi; advice: Bi;
}

/* ---------- Role profiles ---------- */
export type SectionKey = 'profile' | 'experience' | 'education' | 'skills' | 'extras';
/** Korean title/grade -> UK equivalent, e.g. {ko:'대리', uk:'Software Engineer', note:'2-4 yrs'} */
export interface TitleMap { ko: string; uk: string; note?: string }
/** Korean-style duty line (ko, as written in a 이력서) -> UK achievement bullet (English) */
export interface BulletPair { before: string; after: string }
export interface SkillGroup { name: string; items: string[] }
export interface RolePlaceholders {
  headline: string; summary: string; jobTitle: string; employer: string; skills: string; bullets: string;
}
export interface RoleCore {
  id: string;
  label: Bi;
  /** UK job titles this profile covers */
  ukTitles: string[];
  /** Order of CV sections (preview + builder steps). Must include all five, 'profile' first. */
  sectionOrder: [SectionKey, SectionKey, SectionKey, SectionKey, SectionKey];
  placeholders: RolePlaceholders;
  titleMap: TitleMap[];
  profileGuidance: Bi;
  exampleProfiles: [string, string];
  skillsTaxonomy: SkillGroup[];
  ukKeywords: string[];
  actionVerbs: string[];
  /** Typical metrics to quantify bullets, e.g. "conversion rate %", "£ revenue" */
  metrics: string[];
  bulletPairs: [BulletPair, BulletPair, BulletPair, BulletPair];
  roleChecks: CheckRule[];
  /** 3-5 role-specific UK hiring tips */
  guideNotes: Bi[];
  /** Template ids, best first */
  recommendedTemplates: TemplateId[];
  /** Sample CV content used for gallery thumbnails before the user writes anything */
  sample: CVContent;
}
export interface RoleProfile extends RoleCore {
  /** Full prompt library for this role (shared templates with role context + role-only extras) */
  prompts: PromptDef[];
}

export type CVContent = Pick<CV, 'profile' | 'experience' | 'education' | 'skills' | 'extras'>;

/* ---------- Templates ---------- */
export type TemplateId = 'classic' | 'modern' | 'compact' | 'tech' | 'consultant' | 'graduate' | 'sidebar' | 'editorial';
export type Density = 'spacious' | 'standard' | 'compact';
export type AccentId = 'navy' | 'slate' | 'forest' | 'burgundy' | 'teal';
/** CSS font-family stacks; families must be self-hosted ones from src/templates/fonts.css or system fallbacks */
export interface FontPair { id: string; label: string; heading: string; body: string }
export interface TemplateDef {
  id: TemplateId;
  name: Bi;
  description: Bi;
  atsSafe: boolean;
  density: Density;
  recommendedRoles: string[];
  sectionOrderOverride?: SectionKey[];
  fontPairs: [FontPair, FontPair];
  /** CSS file in src/templates/, scoped under .cv.tpl-<id>; imported by the template module */
  cssFile: string;
  /** Structural features the shared renderer switches on */
  features?: { skillsBand?: boolean; impactBox?: boolean; sidebar?: boolean };
  /** Override English section headings, e.g. { experience: 'Experience & engagements' } */
  headings?: Partial<Record<SectionKey, string>>;
  /** Show the 'some ATS parse this poorly' warning (set for non-ATS-safe layouts) */
  atsWarning?: Bi;
  /** Word (.docx) export mapping */
  docx: DocxConfig;
}
export interface LayoutChoice { templateId: TemplateId; accent: AccentId; fontPair: number }

/** Fonts people actually have installed (Word/Google Docs safe). */
export type WordFont = 'Calibri' | 'Arial' | 'Georgia' | 'Garamond' | 'Cambria';
export interface DocxConfig {
  /** Word fonts for fontPairs[0] and fontPairs[1] respectively */
  fonts: [{ heading: WordFont; body: WordFont }, { heading: WordFont; body: WordFont }];
  /** Sizes in pt */
  sizes: { name: number; h1: number; h2: number; body: number };
  /** Heading 1 (sections) in capitals and/or with an accent-coloured bottom rule */
  h1Caps: boolean; h1Rule: boolean;
  /** Spacing in pt; line = line-height multiple (1.0-1.3) */
  spacing: { sectionBefore: number; entryAfter: number; line: number };
  /** Page margins in mm (A4) — match the template's print margins */
  marginsMm: { top: number; right: number; bottom: number; left: number };
  /** Sidebar/Editorial only: one borderless 2-column table */
  twoColumn?: boolean;
}
