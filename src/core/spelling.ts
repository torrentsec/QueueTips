/**
 * Spelling and currency for each country
 * ======================================
 *
 * All app text and example content is written once, in British English with pounds. These helpers
 * convert it for the target country (-ise becomes -ize for the US and Canada; -our becomes -or and
 * -re becomes -er only for the US, since Canada keeps colour and centre), and
 * £ amounts to the local currency using the won rates in each country's standards file
 * (rounded, and marked as approximate: "c. A$2m", "~$1.2M").
 *
 * foreignSpellings() finds words in the "wrong" spelling, for the spelling check rule.
 */

import { getStandards } from '../content/standards';
import { fmtMoney, isNorthAmerican } from './money';
import type { CountryProfile, Spelling } from '../types';

/** en-GB -> en-US pairs (stems are matched as whole words, with simple suffixes). */
const PAIRS: [string, string][] = [
  ['organise', 'organize'], ['organised', 'organized'], ['organising', 'organizing'], ['organisation', 'organization'], ['organisations', 'organizations'], ['organisational', 'organizational'],
  ['optimise', 'optimize'], ['optimised', 'optimized'], ['optimising', 'optimizing'], ['optimisation', 'optimization'],
  ['prioritise', 'prioritize'], ['prioritised', 'prioritized'], ['prioritising', 'prioritizing'], ['prioritisation', 'prioritization'],
  ['standardise', 'standardize'], ['standardised', 'standardized'], ['standardisation', 'standardization'],
  ['analyse', 'analyze'], ['analysed', 'analyzed'], ['analysing', 'analyzing'],
  ['utilise', 'utilize'], ['utilised', 'utilized'], ['utilisation', 'utilization'],
  ['specialise', 'specialize'], ['specialised', 'specialized'], ['specialising', 'specializing'], ['specialisation', 'specialization'],
  ['recognise', 'recognize'], ['recognised', 'recognized'], ['summarise', 'summarize'], ['summarised', 'summarized'],
  ['modernise', 'modernize'], ['modernised', 'modernized'], ['centralise', 'centralize'], ['centralised', 'centralized'],
  ['digitise', 'digitize'], ['digitised', 'digitized'], ['digitisation', 'digitization'], ['localise', 'localize'], ['localised', 'localized'], ['localisation', 'localization'],
  ['customise', 'customize'], ['customised', 'customized'], ['visualise', 'visualize'], ['visualisation', 'visualization'],
  ['minimise', 'minimize'], ['minimised', 'minimized'], ['maximise', 'maximize'], ['maximised', 'maximized'],
  ['mobilise', 'mobilize'], ['mobilised', 'mobilized'], ['monetise', 'monetize'], ['monetisation', 'monetization'],
  ['capitalise', 'capitalize'], ['finalise', 'finalize'], ['finalised', 'finalized'], ['emphasise', 'emphasize'], ['apologise', 'apologize'],
  ['revolutionise', 'revolutionize'], ['revolutionised', 'revolutionized'], ['synchronise', 'synchronize'], ['harmonise', 'harmonize'], ['harmonised', 'harmonized'],
  ['colour', 'color'], ['colours', 'colors'], ['behaviour', 'behavior'], ['behaviours', 'behaviors'], ['behavioural', 'behavioral'],
  ['favour', 'favor'], ['favourite', 'favorite'], ['honour', 'honor'], ['labour', 'labor'], ['neighbour', 'neighbor'], ['rumour', 'rumor'], ['endeavour', 'endeavor'],
  ['centre', 'center'], ['centres', 'centers'], ['metre', 'meter'], ['metres', 'meters'], ['litre', 'liter'], ['theatre', 'theater'], ['fibre', 'fiber'],
  ['programme', 'program'], ['programmes', 'programs'], ['catalogue', 'catalog'], ['dialogue', 'dialog'], ['analogue', 'analog'],
  ['licence', 'license'], ['defence', 'defense'], ['offence', 'offense'], ['practise', 'practice'],
  ['travelled', 'traveled'], ['travelling', 'traveling'], ['modelled', 'modeled'], ['modelling', 'modeling'], ['labelled', 'labeled'], ['labelling', 'labeling'],
  ['cancelled', 'canceled'], ['cancelling', 'canceling'], ['fulfil', 'fulfill'], ['enrolment', 'enrollment'], ['enrol', 'enroll'], ['instalment', 'installment'],
  ['judgement', 'judgment'], ['ageing', 'aging'], ['cheque', 'check'], ['grey', 'gray'], ['tyre', 'tire'], ['aluminium', 'aluminum'], ['learnt', 'learned'], ['organiser', 'organizer'], ['organisers', 'organizers'],
];
const GB2US = new Map(PAIRS);
const US2GB = new Map(PAIRS.map(([g, u]) => [u, g]));
// 'program' (software) and 'license' (verb) are valid in en-GB too, so never convert them US -> GB.
US2GB.delete('program'); US2GB.delete('programs'); US2GB.delete('license'); US2GB.delete('practice'); US2GB.delete('check');
// 'learned' and 'judgment' are standard British forms too ("lessons learned", legal "judgment").
US2GB.delete('learned'); US2GB.delete('judgment');

const keepCase = (src: string, out: string): string =>
  src === src.toUpperCase() && src.length > 1 ? out.toUpperCase() : src[0] === src[0].toUpperCase() ? out[0].toUpperCase() + out.slice(1) : out;

/** Canadian: -ize/-yze and "program" like the US, but -our/-re like Britain. */
const caZe = (g: string): boolean => /(?:is|ys)(?:e|ed|es|ing|er|ers|ation|ations)$/.test(g) || /^programmes?$/.test(g);
const CA = new Map<string, string>([...PAIRS.filter(([g]) => caZe(g)), ...[...US2GB].filter(([, g]) => !caZe(g))]);
const mapFor = (s: Spelling): Map<string, string> => (s === 'en-US' ? GB2US : s === 'en-CA' ? CA : US2GB);
/** A spelling standard's name in both languages, as used in "British spelling": "British" / "영국식", "US" / "미국식", "Canadian" / "캐나다식". */
export const spellingName = (s: Spelling): { en: string; ko: string } =>
  s === 'en-US' ? { en: 'US', ko: '미국식' } : s === 'en-CA' ? { en: 'Canadian', ko: '캐나다식' } : { en: 'British', ko: '영국식' };

/** Convert spelling of free text to the target variety. */
export function respell(text: string, to: Spelling): string {
  const map = mapFor(to);
  return text.replace(/[A-Za-z]+/g, (w) => { const r = map.get(w.toLowerCase()); return r ? keepCase(w, r) : w; });
}

/** Words written in the other variety, for the checker. */
export function foreignSpellings(text: string, target: Spelling): string[] {
  const map = mapFor(target);
  const found = new Set<string>();
  for (const w of text.match(/[A-Za-z]+/g) ?? []) { const r = map.get(w.toLowerCase()); if (r) found.add(`${w} → ${r}`); }
  return [...found];
}

/**
 * Adapt shared (UK-written) content to a country: spelling, "UK"/"영국" wording and CV/résumé.
 * Keeps proper names such as UK ENIC.
 */
export function localise(text: string, c: CountryProfile, lang: 'en' | 'ko' = 'en'): string {
  if (c.id === 'uk') return text;
  let s = respell(text, c.spelling);
  const theName = c.id === 'us' ? 'the US' : c.short;
  const an = /^[AEIO]/.test(c.adjective) ? 'an' : 'a';
  s = s.replace(/\b([Aa]) UK\b(?! ENIC| NARIC)/g, (_m, a: string) => `${a === 'A' ? an[0].toUpperCase() + an.slice(1) : an} ${c.adjective}`);
  s = s.replace(/\b[Tt]he UK\b(?! ENIC| NARIC)/g, theName).replace(/\bUK\b(?! ENIC| NARIC)/g, c.adjective);
  s = s.replace(/영국/g, c.name.ko);
  s = convertGBP(s, c);
  if (isNorthAmerican(c.id)) s = s.replace(/\bc\. (?=[\d$])/g, '~').replace(/\b(\d+(?:\.\d+)?)(bn|m|k)\b/g, (_m, n: string, u: string) => n + (u === 'bn' ? 'B' : u.toUpperCase())).replace(/\b(\d+(?:\.\d+)?) (million|billion)\b(?=\+?\s+[a-z])/g, (_m, n: string, u: string) => n + (u === 'million' ? 'M' : 'B'));
  if (c.docName === 'résumé') s = lang === 'ko' ? s.replace(/\bCV\b/g, c.docNameKo) : s.replace(/\bCVs\b/g, 'résumés').replace(/\bCV\b/g, 'résumé');
  return s;
}

/** Shared content is written in GBP; show other countries an approximate local figure marked "c.". */
export function convertGBP(text: string, c: CountryProfile): string {
  if (c.id === 'uk') return text;
  const { krwPerUnit, symbol } = getStandards(c.id).currency;
  const rate = getStandards('uk').currency.krwPerUnit / krwPerUnit;
  return text.replace(/(?:c\.\s*|~)?£(\d[\d,]*(?:\.\d+)?)(bn|m|k)?\b/g, (_m, n: string, u: string | undefined) => {
    const mult = u === 'bn' ? 1e9 : u === 'm' ? 1e6 : u === 'k' ? 1e3 : 1;
    const v = parseFloat(n.replace(/,/g, '')) * mult * rate;
    return fmtMoney(v, symbol, isNorthAmerican(c.id));
  });
}
