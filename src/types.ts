export type Lang = 'en' | 'ko';
export interface Bi { en: string; ko: string }

export interface Profile {
  fullName: string; headline: string; email: string; phone: string;
  location: string; linkedin: string; rightToWork: string; summary: string;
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
