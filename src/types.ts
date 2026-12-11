/**
 * Shared types
 * ============
 *
 * The shapes of the app's data, used by every layer: the CV itself (CV, Experience, Education…),
 * the content that drives the app (RoleProfile, CountryProfile, CountryStandards, TemplateDef),
 * and the check and lint results. Types only, plus the EXEMPLAR_LEVELS list.
 *
 * Bi is used everywhere for text shown in both languages: { en, ko }.
 */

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
  /** Korean grade (직급) chosen in the title translator, e.g. '대리' */
  grade?: string;
  managedPeople?: boolean;
  /** One-line scope note under the title: team size, budget, remit */
  scope?: string;
  /** The employer's official English title, kept for reference checks when the market title differs */
  officialTitle?: string;
  /** True when this is the current role (present tense) */
  current?: boolean;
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
  /** CountryProfile id; missing means 'uk' */
  countryId?: CountryId;
  layout?: LayoutChoice;
  referees?: Referees;
  english?: EnglishLevel;
  cover?: CoverLetter;
  /** Job advert pasted on the keyword-match page; kept with this CV version */
  jobAd?: string;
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
  build: (cv: CV, input: string, ctx: PromptCtx) => string;
}

export interface GuideSection { heading: Bi; body: Bi } // body: paragraphs split by \n\n, lines starting "- " are bullets
export interface GuidePage { id: string; title: Bi; summary: Bi; sections: GuideSection[] }

export interface LandingContent { title: Bi; intro: Bi; diffs: { korean: Bi; uk: Bi }[] }

export interface CheckContext { pages: number }
/** Prompt builders may use the target country (third argument; older builders can ignore it). */
export interface PromptCtx { country: CountryProfile }
export interface CheckResult { pass: boolean; fix: Bi; detail?: string }
export interface CheckRule { id: string; title: Bi; weight: number; run: (cv: CV, ctx: CheckContext) => CheckResult }

export interface ImportFlag {
  id: string; severity: 'remove' | 'fix'; pattern: RegExp; title: Bi; advice: Bi;
}

/* ---------- Role profiles ---------- */
export type SectionKey = 'profile' | 'experience' | 'education' | 'skills' | 'extras';
/** A step of the CV builder: the two set-up steps, one per CV section, and the final layout step. */
export type BuilderStep = 'country' | 'role' | SectionKey | 'layout';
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
/** Phrase bank + interview prep, one file per role (src/content/roles/<id>.extras.ts) */
export interface InterviewQuestion {
  kind: 'behavioural' | 'technical' | 'case';
  /** English question as an interviewer would ask it */
  q: string;
  /** Korean meaning / what they are really testing */
  ko: string;
}
export interface RoleExtras {
  /** 15-20 Korean-style duty -> quantified achievement pairs (after in en-GB; adapted per country) */
  phraseBank: BulletPair[];
  /** Exactly 10: mix of behavioural and technical/case */
  interviewQuestions: InterviewQuestion[];
}
export interface RoleProfile extends RoleCore, RoleExtras {
  /** Full prompt library for this role (shared templates with role context + role-only extras) */
  prompts: PromptDef[];
}

export type CVContent = Pick<CV, 'profile' | 'experience' | 'education' | 'skills' | 'extras'> & Partial<Pick<CV, 'referees'>>;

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

/* ---------- Countries ---------- */
export type CountryId = 'uk' | 'us' | 'ca' | 'au' | 'nz';
export type Spelling = 'en-GB' | 'en-US' | 'en-CA';
export interface OfficialLink {
  label: Bi; url: string;
  /** ISO date the link was last checked */
  lastChecked: string;
  /** true only if the URL was fetched and resolved */
  verified: boolean;
}
export interface WorkRightsOption {
  id: 'citizen-pr' | 'youth' | 'graduate' | 'sponsorship';
  label: Bi;
  /** English CV line; may contain [VISA NAME] / [DATE] placeholders */
  template: string;
  link: OfficialLink;
}
export type RefereesMode = 'with-contacts' | 'on-request' | 'omit';
export interface CoverLetterRules {
  greeting: string;          // with a name, e.g. 'Dear Ms [Surname],'
  greetingUnknown: string;   // e.g. 'Dear Hiring Manager,'
  signOff: string;           // when the name is known
  signOffUnknown: string;    // when it is not
  maxWords: number;
  /** One line per paragraph: what it should do */
  structure: Bi[];
  notes: Bi;
}
export interface CountryProfile {
  id: CountryId;
  name: Bi;
  /** Short English name used inside sentences: 'UK', 'US', 'Canada', 'Australia', 'New Zealand' */
  short: string;
  /** Adjective: 'UK', 'US', 'Canadian', 'Australian', 'New Zealand' */
  adjective: string;
  docName: 'CV' | 'résumé';
  docNameKo: string;
  typicalPages: string;      // e.g. '1-2'
  maxPages: number;
  spelling: Spelling;
  dateFormat: string;        // e.g. 'Mar 2024'
  personalDetails: Bi;       // the no-photo/DOB/personal-details rule
  referees: RefereesMode;
  workRights: WorkRightsOption[];
  /** Country rules: build with the factories in src/content/countries/rules.ts */
  checks: CheckRule[];
  coverLetter: CoverLetterRules;
  guideNotes: Bi[];
  /** Plain-Korean explanation (with English) of how visa sponsorship generally works */
  sponsorship: Bi;
  /** How to find recruiters / talent acquisition people there (LinkedIn kit guide) */
  recruiterTips: Bi[];
  /** Tone hint for outreach prompts, English */
  outreachTone: string;
  /** Templates to add to the role's recommendations for this country */
  recommendedTemplates?: TemplateId[];
}

/* ---------- Extra CV data ---------- */
export interface Referee { id: string; name: string; title: string; organisation: string; email: string; phone: string; relationship: string }
export interface Referees { enabled?: boolean; list: Referee[] }
export type EnglishTest = '' | 'TOEIC' | 'IELTS' | 'OPIc' | 'TOEFL' | 'PTE Academic' | 'Cambridge C1/C2';
export interface EnglishLevel {
  test: EnglishTest; score: string; tasks: string[];
  /** Native-standard: a test is shown only when the job or visa requires it */
  required?: boolean;
  /** e.g. 'Academic, 2025' */
  detail?: string;
}
export interface CoverLetter {
  recipientName: string; company: string; jobTitle: string; ad: string;
  opening: string; body: string; closing: string;
}

/* ---------- Native standards (per country, each rule sourced) ---------- */
/** Every implemented native-standard check/lint has an id here; a rule is active for a country only if its standards file lists it with a source. */
export type StandardRuleId =
  | 'title-market' | 'no-english-skill' | 'test-only-if-required' | 'local-certs' | 'gpa-context' | 'military'
  | 'interests' | 'currency' | 'employer-context' | 'name-contact'
  | 'konglish' | 'articles' | 'tense' | 'spelling' | 'date-format' | 'bullet-punctuation'
  | 'register' | 'superlatives' | 'strong-verbs' | 'quantify' | 'over-claiming';
export interface SourceRef { publisher: string; title: string; url: string; lastChecked: string; verified: boolean }
export interface StandardRule { id: StandardRuleId; rule: Bi; source: SourceRef }
export type CurrencyCode = 'GBP' | 'USD' | 'CAD' | 'AUD' | 'NZD';
export interface CountryStandards {
  country: CountryId;
  /** Approximate KRW per 1 unit of local currency, for "c." conversions */
  currency: { code: CurrencyCode; symbol: string; krwPerUnit: number };
  /** Register guidance for this market */
  register: { summary: Bi; /** words/phrases that read as off-register here (lower-case) */ avoid: string[] };
  rules: StandardRule[];
}

/* ---------- Lint ---------- */
export type LintField = 'bullet' | 'profile' | 'title' | 'text';
export interface LintContext {
  country: CountryProfile; standards: CountryStandards;
  field: LintField;
  /** for bullets: is this the current role? */
  current?: boolean;
  /** other bullets in the same role (tense/punctuation consistency) */
  siblings?: string[];
}
export interface LintIssue {
  rule: StandardRuleId;
  start: number; end: number;
  message: Bi;
  /** Replacement for text[start, end); the first is the preferred native rewrite */
  rewrites: string[];
}

/** Two complete exemplar CVs per role (UK English) */
/** Example CVs by career level: graduate (신입), junior (1–3 years), mid and senior. */
export interface RoleExemplars { graduate?: CVContent; junior?: CVContent; mid: CVContent; senior: CVContent }
export const EXEMPLAR_LEVELS = ['graduate', 'junior', 'mid', 'senior'] as const;
export type ExemplarLevel = typeof EXEMPLAR_LEVELS[number];
