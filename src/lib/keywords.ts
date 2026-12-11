/**
 * Job-advert keyword matching, the way a simple ATS screen works: pull the terms an advert
 * stresses, then check which the CV already uses. Runs locally; nothing leaves the browser.
 */
import type { CV, RoleProfile } from '../types';

export type KeywordKind = 'skill' | 'term';
export interface Keyword { term: string; kind: KeywordKind; count: number; found: boolean }

/** Common tools and skills beyond the role taxonomies (UK job-ad vocabulary). */
const EXTRA_VOCAB = [
  'Excel', 'PowerPoint', 'Word', 'Microsoft Office', 'Google Sheets', 'Power BI', 'Tableau', 'Looker', 'SQL', 'Python', 'R', 'SAP',
  'Salesforce', 'HubSpot', 'Jira', 'Confluence', 'Figma', 'Git', 'Azure', 'GCP', 'Google Cloud', 'Linux', 'Snowflake', 'dbt', 'Airflow',
  'stakeholder management', 'project management', 'change management', 'risk management', 'budget management', 'people management',
  'supplier management', 'vendor management', 'account management', 'business development', 'data analysis', 'data visualisation',
  'financial modelling', 'forecasting', 'budgeting', 'reporting', 'process improvement', 'continuous improvement', 'Lean', 'Six Sigma',
  'Agile', 'Scrum', 'Kanban', 'PRINCE2', 'PMP', 'GDPR', 'ISO 27001', 'KPIs', 'OKRs', 'A/B testing', 'SEO', 'SEM', 'CRM', 'ERP',
  'B2B', 'B2C', 'SaaS', 'e-commerce', 'supply chain', 'logistics', 'procurement', 'negotiation', 'customer service', 'presentation skills',
  'communication skills', 'mentoring', 'coaching', 'line management', 'cross-functional', 'user research', 'accessibility', 'machine learning',
];

/** Same meaning, different wording: a CV using either side counts as a match. */
const SYNONYMS: [string, string][] = [
  ['ci/cd', 'continuous integration'], ['kubernetes', 'k8s'], ['javascript', 'js'], ['postgresql', 'postgres'], ['typescript', 'ts'],
  ['machine learning', 'ml'], ['user experience', 'ux'], ['user interface', 'ui'], ['test-driven development', 'tdd'],
  ['customer relationship management', 'crm'], ['key performance indicators', 'kpis'], ['microsoft excel', 'excel'],
  ['google cloud', 'gcp'], ['amazon web services', 'aws'], ['line management', 'managed a team'], ['people management', 'managed a team'],
  ['stakeholder management', 'stakeholders'], ['data visualisation', 'dashboards'], ['a/b testing', 'experiments'],
];

/** Advert boilerplate that is never a screening keyword. */
const STOP = new Set(`a an the and or but if of to in on at by for with from as is are be been being was were will would can could should may might must
we you your our us they their them it its this that these those who whom which what where when why how all any both each few more most other some such
no nor not only own same so than too very just also about above after again against below between into through during before under over out up down off
then once here there per via within without across including include includes etc i me my mine he she his her
role job position candidate candidates applicant applicants opportunity opportunities team teams company business work working works company's
experience experienced years year strong excellent good great proven ability able skills skill knowledge understanding background
looking join joining help helping support supporting ensure ensuring responsible responsibilities requirements required essential desirable
key new day days time based using use used make making well including within across range variety wide high level levels great
salary benefits package hours week weeks month months full part permanent contract location office hybrid remote london uk apply application
please closing date equal employer diversity inclusive inclusion people person individual someone like love want wants need needs
bonus pension holiday holidays leave plus competitive successful ideal ideally minimum least including e.g ie`.split(/\s+/));

const ACRONYM_STOP = new Set(['UK', 'US', 'USA', 'EU', 'CV', 'HR', 'OTE', 'FTE', 'PA', 'AM', 'PM', 'TBC', 'ASAP', 'IT', 'WE', 'OUR', 'YOU', 'THE', 'AND', 'FAQ', 'DBS', 'ID', 'LTD', 'PLC', 'CEO', 'CFO', 'CTO', 'COO']);

/** Fold the differences an ATS ignores: case, UK/US spelling, hyphens, simple plurals. */
export function fold(s: string): string {
  return ` ${s.toLowerCase()
    .replace(/[‐-―]/g, '-')
    .replace(/(\w)is(e|ed|es|ing|ation)\b/g, '$1iz$2')
    .replace(/(\w)ys(e|ed|es|ing)\b/g, '$1yz$2')
    .replace(/(\w)our\b/g, '$1or').replace(/(\w)ours\b/g, '$1ors')
    .replace(/modelling/g, 'modeling').replace(/travelling/g, 'traveling')
    .replace(/(?<=\w)-(?=\w)/g, ' ')
    // keep short pairs like CI/CD, A/B, UI/UX; split "Python/Go"
    .replace(/(\b\w+)\/(\w+\b)/g, (m, a: string, b: string) => (a.length <= 2 && b.length <= 2 ? m : `${a} ${b}`))
    .replace(/[^a-z0-9+#/&.%' ]+/g, ' ')
    .replace(/\.(?=\s|$)/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()} `;
}
const singular = (w: string): string => (w.length > 3 && /[^s]s$/.test(w) && !/(ss|us|is|os)$/.test(w) ? w.slice(0, -1) : w);
const foldTerm = (t: string): string => fold(t).trim().split(' ').map(singular).join(' ');
export const haystack = (t: string): string => ` ${fold(t).trim().split(' ').map(singular).join(' ')} `;

/** Every term a role (or the extra list) knows, split on " / " so "Prometheus / Grafana" counts as two. */
export function vocabulary(roles: RoleProfile[]): string[] {
  const all = [...roles.flatMap((r) => [...r.skillsTaxonomy.flatMap((g) => g.items), ...r.ukKeywords]), ...EXTRA_VOCAB]
    .flatMap((t) => t.split(/\s+\/\s+/)).map((t) => t.trim()).filter(Boolean);
  const seen = new Map<string, string>();
  for (const t of all) if (!seen.has(foldTerm(t))) seen.set(foldTerm(t), t);
  return [...seen.values()];
}

const hits = (hay: string, term: string): number => {
  const needle = ` ${foldTerm(term)} `;
  if (needle.trim().length < 1) return 0;
  let n = 0; for (let i = hay.indexOf(needle); i >= 0; i = hay.indexOf(needle, i + 1)) n++;
  return n;
};

/** Terms the advert stresses, most important first: known skills and tools, acronyms and product names, then repeated phrases. */
export function extractKeywords(ad: string, vocab: string[], max = 30): { term: string; kind: KeywordKind; count: number }[] {
  const hay = haystack(ad);
  const out = new Map<string, { term: string; kind: KeywordKind; count: number; score: number }>();
  const add = (term: string, kind: KeywordKind, count: number, score: number) => {
    const k = foldTerm(term);
    if (!k || out.has(k)) return;
    // a shorter term inside a longer one already found ("management" in "stakeholder management") adds nothing
    for (const o of out.keys()) if (` ${o} `.includes(` ${k} `)) return;
    out.set(k, { term, kind, count, score });
  };
  // 1. known skills and tools (longest first, so "Power BI" wins over "BI")
  for (const t of [...vocab].sort((a, b) => b.length - a.length)) {
    // one- and two-letter names (R, Go, C) only count written exactly so, mid-sentence: "go" the verb is not Go
    const n = t.length <= 2 && /^[A-Za-z]+$/.test(t)
      ? (ad.match(new RegExp(`(?<![.!?]\\s)(?<=[\\s,(/])${t}(?=[\\s,)./]|$)`, 'g')) ?? []).length : hits(hay, t);
    if (n) add(/^[a-z]/.test(t) && !/^e-/.test(t) ? t[0].toUpperCase() + t.slice(1) : t, 'skill', n, 100 + n);
  }
  // 2. acronyms (SQL, GDPR, B2B) and product-style names (HubSpot, PowerPoint)
  for (const m of ad.matchAll(/(?<![/\w])(?:[A-Z][A-Z0-9&+#]{1,6}|[A-Z][a-z]+[A-Z][A-Za-z]+)(?![/\w])/g)) {
    const t = m[0];
    if (ACRONYM_STOP.has(t.toUpperCase()) && /^[A-Z0-9&+#]+$/.test(t)) continue;
    add(t, 'skill', hits(hay, t) || 1, 60 + hits(hay, t));
  }
  // 3. two-word phrases the advert repeats ("supply chain", "client relationships")
  const words = fold(ad).trim().split(' ').map(singular);
  const pairs = new Map<string, number>();
  for (let i = 0; i < words.length - 1; i++) {
    const [a, b] = [words[i], words[i + 1]];
    if (STOP.has(a) || STOP.has(b) || a.length < 3 || b.length < 3 || /\d/.test(a + b)) continue;
    pairs.set(`${a} ${b}`, (pairs.get(`${a} ${b}`) ?? 0) + 1);
  }
  // show a repeated phrase as the advert wrote it ("Operations Analyst", not the folded "operation analyst")
  const asWritten = (p: string): string => {
    const re = new RegExp(p.split(' ').map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/iz/g, 'i[sz]').replace(/yz/g, 'y[sz]').replace(/or\b/g, 'ou?r') + '(?:e?s)?').join('[\\s-]+'), 'i');
    return re.exec(ad)?.[0] ?? p;
  };
  for (const [p, n] of pairs) if (n >= 2) add(asWritten(p), 'term', n, 20 + n);
  return [...out.values()].sort((a, b) => b.score - a.score).slice(0, max).map(({ term, kind, count }) => ({ term, kind, count }));
}

/** All the text an ATS would read from the CV. */
export function cvText(cv: CV): string {
  const p = cv.profile;
  return [p.headline, p.summary, ...cv.experience.flatMap((e) => [e.title, e.scope ?? '', e.employerNote, ...e.bullets]),
    ...cv.education.flatMap((e) => [e.qualification, e.details]), ...cv.skills, cv.extras.certifications, cv.extras.languages].join('\n');
}

export function inCv(term: string, cvHay: string): boolean {
  if (hits(cvHay, term)) return true;
  const k = foldTerm(term);
  return SYNONYMS.some(([a, b]) => (foldTerm(a) === k && hits(cvHay, b)) || (foldTerm(b) === k && hits(cvHay, a)));
}

export function matchKeywords(ad: string, cv: CV, roles: RoleProfile[]): Keyword[] {
  const hay = haystack(cvText(cv));
  return extractKeywords(ad, vocabulary(roles)).map((k) => ({ ...k, found: inCv(k.term, hay) }));
}
