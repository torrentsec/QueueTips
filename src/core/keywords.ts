/**
 * Job-advert keyword matching, the way a simple ATS screen works: pull the terms an advert
 * stresses, then check which the CV already uses. Runs locally; nothing leaves the browser.
 *
 * Steps: split the advert into sections and drop the ones no ATS screens on (benefits, about us,
 * equal-opportunities text); weight what is left (title > essential > desirable); extract known
 * skills, qualifications, acronyms and repeated phrases; group "A or B" alternatives; then match
 * against the CV with case, UK/US spelling, hyphen, word-ending and common-synonym folding.
 */
import type { CV, RoleProfile } from '../types';

export type KeywordKind = 'skill' | 'qual' | 'term';
export interface Keyword {
  term: string; kind: KeywordKind; count: number; found: boolean;
  /** Alternatives the advert accepts ("ACCA or CIMA"): any one of them in the CV is a match */
  alts?: string[];
  /** Only asked for as desirable / nice to have */
  desirable?: boolean;
}
export interface KeywordResult { keywords: Keyword[]; korean: boolean }

/* ---------- vocabulary ---------- */

/** Common tools, methods and qualifications beyond the role taxonomies (UK job-ad vocabulary). */
const EXTRA_VOCAB = [
  'Excel', 'PowerPoint', 'Word', 'Outlook', 'Microsoft Office', 'Google Sheets', 'Power BI', 'Tableau', 'Looker', 'Looker Studio', 'SQL', 'Python',
  'SAP', 'Oracle', 'NetSuite', 'Xero', 'Sage', 'Salesforce', 'HubSpot', 'Jira', 'Confluence', 'Figma', 'Git', 'Azure', 'GCP', 'Google Cloud', 'Linux',
  'Snowflake', 'dbt', 'Airflow', 'BigQuery', 'pandas', 'Shopify', 'Klaviyo', 'GA4', 'Google Analytics', 'Google Ads', 'Meta Ads', 'TikTok',
  'Nunjucks', 'Objective-C', 'C++', 'C#', 'F#', 'GOV.UK Prototype Kit', 'GOV.UK Service Standard', 'GOV.UK Design System', 'pivot tables', 'VLOOKUP', 'XLOOKUP',
  'stakeholder management', 'project management', 'change management', 'risk management', 'budget management', 'people management',
  'line management', 'supplier management', 'vendor management', 'account management', 'business development', 'data analysis', 'data analytics',
  'data visualisation', 'financial modelling', 'forecasting', 'budgeting', 'financial reporting', 'management accounts', 'month-end close',
  'year-end audit', 'balance sheet reconciliations', 'reconciliations', 'accruals', 'prepayments', 'journals', 'variance analysis', 'cash flow',
  'IFRS', 'FRS 102', 'UK GAAP', 'process improvement', 'continuous improvement', 'Lean', 'Six Sigma', 'Agile', 'Scrum', 'Kanban',
  'GDPR', 'ISO 27001', 'KPIs', 'OKRs', 'A/B testing', 'SEO', 'PPC', 'CRM', 'ERP', 'B2B', 'B2C', 'SaaS', 'e-commerce', 'supply chain',
  'logistics', 'procurement', 'negotiation', 'customer service', 'presentation skills', 'communication skills', 'problem-solving', 'mentoring',
  'coaching', 'cross-functional', 'user research', 'usability testing', 'service design', 'user-centred design', 'interaction design',
  'information architecture', 'design systems', 'prototyping', 'accessibility', 'assistive technology', 'WCAG', 'machine learning',
  'software engineering', 'cyber security', 'performance marketing', 'paid social', 'paid search', 'lifecycle marketing', 'email marketing',
  'influencer marketing', 'incrementality', 'attribution', 'ROAS', 'CAC', 'churn', 'segmentation', 'dashboards', 'statistics',
  // qualifications and clearances
  'ACCA', 'CIMA', 'ACA', 'ICAEW', 'AAT', 'CFA', 'CPA', 'PRINCE2', 'PMP', 'APM', 'ITIL', 'CISSP', 'CIPD', 'CIPS', 'CIM', 'NEBOSH',
  'BPSS', 'SC clearance', 'DV clearance', 'security clearance',
];
/** Qualifications, memberships and clearances: real or not, they are never "added" with one click. */
const QUALS = new Set(['acca', 'cima', 'aca', 'icaew', 'aat', 'cfa', 'cpa', 'prince2', 'pmp', 'apm', 'itil', 'cissp', 'cipd', 'cips', 'cim', 'nebosh',
  'bpss', 'sc clearance', 'dv clearance', 'security clearance', 'chartered', 'msp', 'cisa', 'cism', 'ccna', 'aws certified']);
/** Words in role lists that describe a sector or attitude, not something an ATS screens for. */
const GENERIC = new Set(['insight', 'engagement', 'iterative', 'data-informed', 'data-driven', 'customer-centric', 'client-facing', 'workstream',
  'reporting', 'technology', 'energy', 'retail', 'healthcare', 'manufacturing', 'public sector', 'financial services', 'retail & consumer',
  'insight-led recommendations', 'end-to-end design', 'on time and within budget', 'attention to detail', 'operations', 'email', 'research', 'design']);

/** Same meaning, different wording: a CV using either side counts as a match. Kept tight on purpose. */
const SYNONYMS: [string, string][] = [
  ['ci/cd', 'continuous integration'], ['kubernetes', 'k8s'], ['javascript', 'js'], ['postgresql', 'postgres'], ['typescript', 'ts'],
  ['machine learning', 'ml'], ['user experience', 'ux'], ['test-driven development', 'tdd'], ['customer relationship management', 'crm'],
  ['key performance indicators', 'kpis'], ['google cloud', 'gcp'], ['amazon web services', 'aws'], ['meta ads', 'facebook ads'],
  ['line management', 'line managed'], ['people management', 'line managed'], ['line management', 'managed a team'], ['people management', 'managed a team'],
  ['month-end close', 'month end'], ['google analytics', 'ga4'], ['power bi', 'powerbi'],
];

const ACRONYM_STOP = new Set(['UK', 'US', 'USA', 'EU', 'CV', 'HR', 'OTE', 'FTE', 'PA', 'AM', 'PM', 'TBC', 'ASAP', 'IT', 'WE', 'OUR', 'YOU', 'THE', 'AND', 'OR',
  'FAQ', 'DBS', 'ID', 'LTD', 'PLC', 'CEO', 'CFO', 'CTO', 'COO', 'LGBTQ', 'LGBT', 'LGBTQIA', 'EDI', 'DEI', 'DE&I', 'BAME', 'WFH', 'PTO', 'GOV', 'AA', 'AAA',
  'STEM', 'R&D', 'NHS', 'KPI', 'PS', 'NB', 'RE', 'TV', 'OK', 'Q1', 'Q2', 'Q3', 'Q4', 'H1', 'H2', 'FY', 'YOY', 'MOM', 'B']);

/* ---------- text folding ---------- */

/** Fold the differences an ATS ignores: case, UK/US spelling, hyphens. */
export function fold(s: string): string {
  return ` ${s.toLowerCase()
    .replace(/[‐-―]/g, '-')
    .replace(/(\w)is(e|ed|es|ing|ation|ations)\b/g, '$1iz$2')
    .replace(/(\w)ys(e|ed|es|ing)\b/g, '$1yz$2')
    .replace(/(\w)our(s?)\b/g, '$1or$2')
    .replace(/\bcentr(e|es|ed|ing)\b/g, (_m, e: string) => `center${e === 'e' ? '' : e === 'es' ? 's' : e}`)
    .replace(/\b(\w+)tre(s?)\b/g, '$1ter$2')
    .replace(/\bprogramme(s?)\b/g, 'program$1').replace(/\bcatalogue(s?)\b/g, 'catalog$1').replace(/\blicence(s?)\b/g, 'license$1')
    .replace(/(\w)lling\b/g, '$1ling').replace(/(\w)lled\b/g, '$1led')
    .replace(/(?<=\w)-(?=\w)/g, ' ')
    // keep short pairs like CI/CD, A/B, UI/UX; "ACCA/CIMA" and "Python/Go" are alternatives
    .replace(/(\b\w+)\/(\w+\b)/g, (m, a: string, b: string) => (a.length <= 2 && b.length <= 2 ? m : `${a} or ${b}`))
    .replace(/[^a-z0-9+#/&.%' ]+/g, ' ')
    .replace(/\.(?=\s|$)/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()} `;
}
/** Light stemmer so budgets/budgeting, tests/testing, analytics/analytical meet. Applied to both sides. */
export function stem(w: string): string {
  if (w.length < 5 || !/^[a-z]+$/.test(w)) return w;
  let s = w.replace(/sses$/, 'ss').replace(/ies$/, 'y');
  if (/[^su]s$/.test(s) && !/is$/.test(s)) s = s.slice(0, -1);
  if (/ing$/.test(s) && s.length >= 7) s = s.slice(0, -3);
  else if (/ed$/.test(s) && s.length >= 6) s = s.slice(0, -2);
  else if (/al$/.test(s) && s.length >= 7) s = s.slice(0, -2);
  if (/([b-df-hj-km-np-tv-z])\1$/.test(s) && !/(ll|ss)$/.test(s)) s = s.slice(0, -1);
  if (/e$/.test(s) && s.length >= 5) s = s.slice(0, -1);
  return s;
}
const stemAll = (folded: string): string => folded.trim().split(' ').map(stem).join(' ');
const foldTerm = (t: string): string => stemAll(fold(t));
/** Text folded for matching (lower case, UK/US spelling, hyphens, word endings), padded with spaces so terms match on word boundaries. */
export const haystack = (t: string): string => ` ${stemAll(fold(t))} `;
const compact = (s: string): string => s.replace(/[\s.-]/g, '');
const reEsc = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/* ---------- advert sections ---------- */

const DROP_HEAD = /^(?:benefits|perks|what we offer|what we can offer|what(?:'|’)s in it for you|what you(?:'|’)ll get|why join|why work|about us|about the company|who we are|our (?:values|culture|mission|story|commitment)|diversity|equal opportunit|equity|inclusion|dei|edi|salary|package|rewards?|how to apply|application process|interview process|the process|next steps|reasonable adjustments|working here|life at)/i;
const DESIRABLE_HEAD = /^(?:desirable|nice to have|nice-to-have|bonus|preferred|it would be great|great if|a plus|ideally)/i;
const DESIRABLE_SENT = /\b(?:desirable|nice to have|a plus|bonus|ideally|preferred|advantageous|would be great|beneficial)\b/i;
/** Sentences no ATS screens on, wherever they appear. */
const BOILER_SENT = /equal opportunit|reasonable adjustment|\bdivers(?:e|ity)\b|\binclusi(?:ve|on)\b|disability confident|lgbtq|neurodiver|regardless of|from all backgrounds|living wage|protected characteristic|authentic sel|flexible working|parental leave|days(?:'|’)? holiday|annual leave|pension|bank holidays|wellbeing|cycle to work|private medical|best place to work|b corp|employee assistance|free fruit|socials\b|salary\s*£|£\s?\d[\d,]*\s*(?:–|-|to)\s*£/i;

/** Adverts are rarely over 10k characters; longer pastes are cut so matching stays instant. */
export const MAX_AD = 30000;

interface Segment { text: string; w: number; desirable: boolean }

/** Split the advert into weighted pieces: title 3, content 2, desirable 1; boilerplate dropped. */
export function segments(ad: string): Segment[] {
  const out: Segment[] = [];
  type Mode = 'keep' | 'drop' | 'desirable';
  let sticky: Mode = 'keep';
  let first = true;
  for (const line of ad.slice(0, MAX_AD).split(/\n+/).map((l) => l.trim()).filter(Boolean)) {
    let mode: Mode = sticky;
    // "Heading: text" can start a line or follow a sentence on the same line
    for (const part of line.split(/(?<=[.;!?])\s+(?=[A-Z][\w'’&,/ -]{1,48}:\s)/)) {
      const head = /^([A-Z][\w'’&,/ -]{1,48}):\s*([\s\S]*)$/.exec(part);
      let body = part;
      if (head) {
        body = head[2];
        mode = DROP_HEAD.test(head[1]) ? 'drop' : DESIRABLE_HEAD.test(head[1]) ? 'desirable' : 'keep';
        if (!body.trim()) sticky = mode; // "Desirable:" on its own line governs the list below it
      } else if (!first && part.length < 60 && (DROP_HEAD.test(part) || DESIRABLE_HEAD.test(part) || /^[A-Z][\w'’ &/-]{1,48}$/.test(part))) {
        sticky = DROP_HEAD.test(part) ? 'drop' : DESIRABLE_HEAD.test(part) ? 'desirable' : 'keep'; // a bare heading line
        continue;
      }
      if (first) { out.push({ text: part, w: 3, desirable: false }); first = false; continue; }
      if (mode === 'drop') continue;
      for (const s of body.split(/(?<=[.;!?])\s+/)) {
        if (!s.trim() || BOILER_SENT.test(s)) continue;
        const des = mode === 'desirable' || DESIRABLE_SENT.test(s);
        out.push({ text: s, w: des ? 1 : 2, desirable: des });
      }
    }
  }
  return out;
}

/* ---------- extraction ---------- */

/** Every term the roles (and the extra list) know; "(advanced)" stripped, "Prometheus / Grafana" split, sectors left out. */
export function vocabulary(roles: RoleProfile[]): string[] {
  const raw = [
    ...roles.flatMap((r) => [...r.skillsTaxonomy.filter((g) => !/^sectors?$/i.test(g.name)).flatMap((g) => g.items), ...r.ukKeywords]),
    ...EXTRA_VOCAB,
  ];
  const all = raw.map((t) => t.replace(/\s*\([^)]*\)/g, '').trim())
    .flatMap((t) => t.split(/\s+\/\s+/))
    .flatMap((t) => (/^\w+ing and \w+ing$/i.test(t) ? t.split(/ and /i) : [t]))
    .map((t) => t.trim()).filter((t) => t && !GENERIC.has(t.toLowerCase()));
  const seen = new Map<string, string>();
  for (const t of all) if (!seen.has(foldTerm(t))) seen.set(foldTerm(t), t);
  return [...seen.values()];
}

/** Words that are also ordinary English: count them only in their tool/skill sense, read from the original text. */
const AMBIGUOUS: Record<string, RegExp> = {
  excel: /\bExcel\b(?!\s+(?:at|in)\b)/g,
  word: /\b(?:Microsoft|MS)\s+Word\b|\bWord\b(?=\s*(?:,|\/|and|&)\s*(?:Excel|PowerPoint|Outlook)\b)|(?<=\b(?:Excel|PowerPoint|Outlook)\s*(?:,|\/|and|&)\s*)Word\b/g,
  lean: /\bLean\b(?=\s+(?:Six Sigma|or Six|and Six|principles|methodolog|manufacturing|practices|tools|thinking|management)\b)|(?<=[a-z,;(]\s)Lean\b(?!\s+(?:team|start))/g,
  r: /(?<![.!?]\s)(?<!Grade\s)(?<!Stage\s)(?<=[\s,(/]|^)R(?=[\s,)/.]|$)/g,
  go: /(?<![.!?]\s)(?<=[\s,(/])Go(?=[\s,)/.]|$)/g,
  c: /(?<=[\s,(/])C(?=[\s,)/]|$)(?!\s*(?:grade|level))/g,
  swift: /(?<=[a-z,(/]\s|\/)Swift\b/g,
  rust: /(?<=[a-z,(/]\s|\/)Rust\b/g,
  meta: /\bMeta\b/g,
  spark: /\bSpark\b/g,
};
const DOTTED = /(?<![\w.])(?:ASP\.NET(?: Core)?|\.NET(?: Core| Framework)?|GOV\.UK(?: (?:Service Standard|Design System|Prototype Kit|Frontend))?|[A-Za-z][A-Za-z0-9]*\.js)(?!\w)/g;
const VERSIONED = /\b([A-Z]{2,6})[ -]?(\d{2,5}(?:\.\d+)?)\b/g;
const ACRONYM = /(?<![\w./])(?:[A-Z][A-Z0-9&+#]{1,6}|[A-Z][a-z]+[A-Z][A-Za-z]+)(?![\w/])/g;

const count = (hay: string, key: string): number => {
  if (!key) return 0;
  const needle = key.startsWith('.') ? key : ` ${key} `;
  let n = 0; for (let i = hay.indexOf(needle); i >= 0; i = hay.indexOf(needle, i + 1)) n++;
  return n;
};
const kindOf = (term: string): KeywordKind => (QUALS.has(term.toLowerCase()) || /\b(?:clearance|chartered|certified)\b/i.test(term) ? 'qual' : 'skill');
const LOWER_NAMES = new Set(['dbt', 'pandas', 'npm', 'numpy', 'scikit-learn', 'macOS']);
const display = (t: string): string => (!LOWER_NAMES.has(t) && /^[a-z]/.test(t) && !/^e-/.test(t) && !/^[a-z]+[A-Z]/.test(t) ? t[0].toUpperCase() + t.slice(1) : t);

interface Hit { n: number; w: number; desirable: boolean }
interface Found { term: string; kind: KeywordKind; count: number; score: number; desirable: boolean; key: string }

/** Advert boilerplate that never forms a screening phrase. */
const STOP = new Set(`a an the and or but if of to in on at by for with from as is are be been being was were will would can could should may might must
we you your our us they their them it its this that these those who whom which what where when why how all any both each few more most other some such
no nor not only own same so than too very just also about above after again against below between into through during before under over out up down off
then once here there per via within without across including include includes etc i me my mine he she his her
role job position candidate candidates applicant applicants opportunity opportunities team teams company business work working works
experience experienced years year strong excellent good great proven ability able skills skill knowledge understanding background
looking join joining help helping support supporting ensure ensuring responsible responsibilities requirements required essential desirable
key new day days time based using use used make making well range variety wide high level levels closely close
salary benefits package hours week weeks month months full part permanent contract location office hybrid remote london uk apply application
please closing date equal employer diversity inclusive inclusion people person individual someone like love want wants need needs
bonus pension holiday holidays leave plus competitive successful ideal ideally minimum least e.g ie you'll we're you're it's
around every everyone everything annual weekly daily monthly senior junior lead`.split(/\s+/));

/**
 * The keywords an advert stresses, most important first: known skills and qualifications from
 * `vocab`, acronyms, and phrases the advert repeats. Sections nobody screens on (benefits, about
 * us) are skipped. At most `max` keywords.
 */
export function extractKeywords(ad: string, vocab: string[], max = 30): Keyword[] {
  const segs = segments(ad);
  const out = new Map<string, Found>();
  const add = (term: string, kind: KeywordKind, hits: Hit[], boost: number): void => {
    const n = hits.reduce((a, h) => a + h.n, 0);
    if (!n) return;
    const key = foldTerm(term);
    if (!key || out.has(key)) return;
    for (const o of out.keys()) if (` ${o} `.includes(` ${key} `)) return; // "management" inside "stakeholder management"
    out.set(key, { term: display(term), kind, count: n, score: hits.reduce((a, h) => a + h.n * h.w, 0) * boost, desirable: hits.every((h) => !h.n || h.desirable), key });
  };
  const masked = segs.map((s) => ({ ...s, text: s.text.replace(DOTTED, ' ').replace(VERSIONED, ' ') }));
  const maskedHay = masked.map((s) => haystack(s.text));

  // 1. dotted names (.NET, Node.js, GOV.UK …) and versioned standards (FRS 102, ISO 27001, WCAG 2.2)
  const special = new Set<string>();
  for (const s of segs) for (const m of s.text.matchAll(DOTTED)) special.add(m[0]);
  for (const s of segs) for (const m of s.text.matchAll(VERSIONED)) if (!ACRONYM_STOP.has(m[1])) special.add(`${m[1]} ${m[2]}`);
  // 2. known skills, tools and qualifications, longest first ("Power BI" before "BI")
  const vocabKeys = new Set(vocab.map((t) => foldTerm(t)));
  for (const t of [...vocab.filter((v) => !special.has(v)), ...special].sort((a, b) => b.length - a.length)) {
    const amb = AMBIGUOUS[t.toLowerCase()];
    if (t.length <= 2 && /^[A-Za-z]+$/.test(t) && !amb) continue;
    const isSpecial = special.has(t);
    const hits = segs.map((s, i) => ({
      n: amb ? (s.text.match(amb) ?? []).length
        : isSpecial ? s.text.replace(/(\w)[ -](\d)/g, '$1 $2').split(t).length - 1
        : /^[a-z]+ing$/i.test(t) ? count(` ${fold(masked[i].text).trim()} `, fold(t).trim())
        : count(maskedHay[i], foldTerm(t)),
      w: s.w, desirable: s.desirable,
    }));
    const kind = kindOf(t);
    const named = /[A-Z0-9.+#]/.test(t.slice(1)) || /^[A-Z]{2}/.test(t);
    add(t, kind, hits, kind === 'qual' ? 5 : named || isSpecial ? 4 : /\s/.test(t) ? 3 : 2);
  }
  // 3. other acronyms (B2B, DTC) and product-style names (HubSpot) the vocabulary does not know
  const acr = new Set<string>();
  for (const s of masked) for (const m of s.text.matchAll(ACRONYM)) {
    const a = /^[A-Z]{3,}\+$/.test(m[0]) ? m[0].slice(0, -1) : m[0];
    if (!ACRONYM_STOP.has(a.toUpperCase()) && !vocabKeys.has(foldTerm(a))) acr.add(a);
  }
  for (const a of acr) {
    const re = new RegExp(`(?<![\\w./])${reEsc(a)}(?![\\w/])`, 'g');
    add(a, kindOf(a), masked.map((s) => ({ n: (s.text.match(re) ?? []).length, w: s.w, desirable: s.desirable })), 3);
  }
  // 4. two-word phrases the advert repeats ("supplier relationships"), as the advert wrote them
  const pairs = new Map<string, Map<number, number>>();
  masked.forEach((s, i) => {
    const words = fold(s.text).trim().split(' ');
    for (let j = 0; j < words.length - 1; j++) {
      const [a, b] = [words[j], words[j + 1]];
      if (STOP.has(a) || STOP.has(b) || a.length < 3 || b.length < 3 || /[^a-z]/.test(a + b)) continue;
      const k = `${stem(a)} ${stem(b)}`;
      const m = pairs.get(k) ?? new Map<number, number>(); m.set(i, (m.get(i) ?? 0) + 1); pairs.set(k, m);
    }
  });
  const all = masked.map((s) => s.text).join('\n');
  const asWritten = (p: string): string => {
    const re = new RegExp(`\\b${p.split(' ').map((w) => reEsc(w).replace(/iz/g, 'i[sz]').replace(/yz/g, 'y[sz]').replace(/or$/, 'ou?r') + '[a-z]*').join('[\\s-]+')}\\b`, 'i');
    return re.exec(all)?.[0] ?? p;
  };
  for (const [k, by] of pairs) {
    const total = [...by.values()].reduce((a, b) => a + b, 0);
    if (total >= 2) add(asWritten(k), 'term', [...by].map(([i, n]) => ({ n, w: masked[i].w, desirable: masked[i].desirable })), 1.5);
  }

  // 5. "A or B" (and "A, B or C") alternatives become one item
  const found = [...out.values()];
  const hayAll = segs.map((s) => haystack(s.text)).join(' ');
  const parent = new Map<string, string>(found.map((f) => [f.key, f.key]));
  const root = (k: string): string => (parent.get(k) === k ? k : root(parent.get(k)!));
  // a term also asked for on its own ("write SQL") stays separate even if it is listed as an option elsewhere
  const onlyAsOption = (key: string): boolean => {
    let i = hayAll.indexOf(` ${key} `);
    if (i < 0) return false;
    while (i >= 0) {
      const before = hayAll.slice(Math.max(0, i - 3), i), after = hayAll.slice(i + key.length + 2);
      const ok = before === ' or' || after.startsWith('or ') || found.some((c) => c.key !== key && after.startsWith(`${c.key} or `));
      if (!ok) return false;
      i = hayAll.indexOf(` ${key} `, i + 1);
    }
    return true;
  };
  const option = new Set(found.filter((f) => onlyAsOption(f.key)).map((f) => f.key));
  for (const a of found) for (const b of found) {
    if (a === b || root(a.key) === root(b.key) || !option.has(a.key) || !option.has(b.key)) continue;
    if (hayAll.includes(` ${a.key} or ${b.key} `)) parent.set(root(b.key), root(a.key));
  }
  // extend "A B or C" chains (list commas are folded away)
  for (const a of found) for (const b of found) {
    if (a === b || root(a.key) === root(b.key) || !option.has(a.key) || !option.has(b.key)) continue;
    const linked = found.some((c) => root(c.key) === root(b.key) && c !== b && hayAll.includes(` ${a.key} ${b.key} or ${c.key} `));
    if (linked) parent.set(root(a.key), root(b.key));
  }
  const groups = new Map<string, Found[]>();
  for (const f of found) groups.set(root(f.key), [...(groups.get(root(f.key)) ?? []), f]);
  // an option whose alternative is also required on its own ("Tableau or Power BI" + "dashboards in Tableau")
  // keeps that alternative as an accepted match, while the required term stays its own item
  for (const g of groups.values()) {
    if (g.length !== 1 || !option.has(g[0].key)) continue;
    const partners = found.filter((c) => c !== g[0] && !option.has(c.key)
      && (hayAll.includes(` ${c.key} or ${g[0].key} `) || hayAll.includes(` ${g[0].key} or ${c.key} `)));
    g.push(...partners);
  }
  return [...groups.values()].map((g) => {
    g.sort((x, y) => hayAll.indexOf(` ${x.key} `) - hayAll.indexOf(` ${y.key} `));
    return {
      term: g.map((x) => x.term).join(' or '), kind: (g.some((x) => x.kind === 'qual') ? 'qual' : g[0].kind) as KeywordKind,
      count: Math.max(...g.map((x) => x.count)), score: Math.max(...g.map((x) => x.score)), found: false,
      desirable: g.every((x) => x.desirable), alts: g.length > 1 ? g.map((x) => x.term) : undefined,
    };
  }).sort((a, b) => b.score - a.score).slice(0, max).map(({ score: _s, ...k }) => k);
}

/* ---------- matching ---------- */

/** All the text an ATS would read from the CV. */
export function cvText(cv: CV): string {
  const p = cv.profile;
  return [p.headline, p.summary, ...cv.experience.flatMap((e) => [e.title, e.scope ?? '', e.employerNote, ...e.bullets]),
    ...cv.education.flatMap((e) => [e.qualification, e.details]), ...cv.skills, cv.extras.certifications, cv.extras.languages].join('\n');
}

/**
 * Does the CV contain this term? `cvHay` is the CV passed through haystack(); `cvRaw` is the
 * original text, needed for very short terms (such as "R" or "Go") that only count in their exact form.
 */
export function inCv(term: string, cvHay: string, cvRaw = ''): boolean {
  const amb = AMBIGUOUS[term.toLowerCase()];
  if (amb && term.length <= 2) return new RegExp(amb.source, 'g').test(` ${cvRaw} `);
  const k = foldTerm(term);
  if (count(cvHay, k)) return true;
  // multi-word and dotted names written as one word: "PowerBI", "NodeJS", "ecommerce"
  const ck = compact(fold(term).trim());
  if (/\s|\./.test(fold(term).trim()) && ck.length >= 5 && compact(fold(cvRaw || cvHay)).includes(ck)) return true;
  // a versioned standard counts when the CV names the standard ("WCAG 2.1" for "WCAG 2.2")
  const v = /^([A-Z]{2,6}) \d/.exec(term);
  if (v && count(cvHay, v[1].toLowerCase())) return true;
  return SYNONYMS.some(([a, b]) => (foldTerm(a) === k && count(cvHay, foldTerm(b)) > 0) || (foldTerm(b) === k && count(cvHay, foldTerm(a)) > 0));
}

/** True when most of the advert is Korean: the matcher compares English terms only. */
export const isKoreanAd = (ad: string): boolean => {
  const h = (ad.match(/[가-힣]/g) ?? []).length, l = (ad.match(/[A-Za-z]/g) ?? []).length;
  return h >= 10 && h / (h + l) > 0.3;
};

/** True when the CV has nothing to compare yet. */
export const cvIsEmpty = (cv: CV): boolean => !cvText(cv).replace(/\s+/g, '');

/**
 * Match an advert against a CV. `roles` gives the vocabulary of known skills, the CV's own role
 * first. `korean` is true when the advert is mostly Korean, in which case the result is not meaningful.
 */
export function matchKeywords(ad: string, cv: CV, roles: RoleProfile[]): KeywordResult {
  const raw = cvText(cv);
  const hay = haystack(raw);
  const keywords = extractKeywords(ad, vocabulary(roles)).map((k) => ({
    ...k, found: (k.alts ?? [k.term]).some((t) => inCv(t, hay, raw)),
  }));
  return { keywords, korean: isKoreanAd(ad) };
}

/** How well a CV covers an advert's keywords, grouped the way the keywords page shows them. */
export interface MatchSummary {
  found: Keyword[];
  missing: Keyword[];
  /** Missing skills and qualifications: the ones worth adding if the person really has them. */
  missingCore: Keyword[];
  /** Missing everyday terms from the advert ("stakeholders", "roadmap"): worth echoing in bullets. */
  missingTerms: Keyword[];
  /** Share of keywords found, 0 to 100. */
  percent: number;
  /** good at 70% and above, ok from 40%, bad below: the colour of the score ring. */
  tone: 'good' | 'ok' | 'bad';
}

/** Score thresholds for the tone of the result. */
const GOOD_FROM = 70;
const OK_FROM = 40;

/** Summarise a non-empty keyword list into the counts and groups the keywords page needs. */
export function summariseMatch(keywords: Keyword[]): MatchSummary {
  const found = keywords.filter((k) => k.found);
  const missing = keywords.filter((k) => !k.found);
  const percent = keywords.length ? Math.round((found.length / keywords.length) * 100) : 0;
  return {
    found, missing, percent,
    missingCore: missing.filter((k) => k.kind !== 'term'),
    missingTerms: missing.filter((k) => k.kind === 'term'),
    tone: percent >= GOOD_FROM ? 'good' : percent >= OK_FROM ? 'ok' : 'bad',
  };
}
