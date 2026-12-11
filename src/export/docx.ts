/**
 * Word (.docx) export. Loaded lazily (dynamic import on click) so `docx` stays out of the first page load.
 * Uses real Word structure: Title / Heading 1 / Heading 2 / Normal styles, a numbering-based bullet list
 * and real hyperlinks. No text boxes, images or layout tables, except one borderless 2-column table
 * for templates whose DocxConfig sets twoColumn.
 */
import {
  AlignmentType, BorderStyle, Document, ExternalHyperlink, HeadingLevel, LevelFormat, Packer, Paragraph,
  Table, TableCell, TableRow, TabStopType, TextRun, WidthType, convertMillimetersToTwip,
} from 'docx';
import type { CVContent, CountryProfile, CoverLetter, LayoutChoice, RoleProfile, SectionKey, TemplateDef } from '../types';
import { ACCENTS } from '../templates/accents';
import { refereePlan, workRightsLabel } from '../templates/render';
import { officialLine } from '../content/native';

type Child = Paragraph | Table;
const has = (s: string | undefined): s is string => !!s && !!s.trim();
const BULLETS = 'cv-bullets';
const NONE = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const DEFAULT_HEADINGS: Record<SectionKey, string> = {
  profile: 'Profile', experience: 'Experience', education: 'Education', skills: 'Skills', extras: 'Additional information',
};

/** Make a URL for a hyperlink from what the user typed (linkedin.com/in/x -> https://linkedin.com/in/x). */
const href = (s: string): string => (/^https?:\/\//i.test(s) ? s : `https://${s.trim()}`);

/** ASCII file name from the CV name; Hangul-only names fall back to CV.docx. */
export function docxFileName(fullName: string): string {
  const parts = fullName.normalize('NFKD').replace(/[̀-ͯ]/g, '').split(/\s+/)
    .map((p) => p.replace(/[^A-Za-z]/g, '')).filter(Boolean)
    .map((p) => p[0].toUpperCase() + p.slice(1).toLowerCase());
  return parts.length ? `${parts.join('-')}-CV.docx` : 'CV.docx';
}

/** Shared Word styles, numbering and A4 page setup for a template (CV and cover letter use the same). */
function docShell(tpl: TemplateDef, layout: LayoutChoice) {
  const d = tpl.docx;
  const fonts = d.fonts[layout.fontPair] ?? d.fonts[0];
  const accent = (ACCENTS.find((a) => a.id === layout.accent) ?? ACCENTS[0]).hex.slice(1).toUpperCase();
  const m = d.marginsMm;
  const pt = (n: number): number => Math.round(n * 2); // half-points
  const styles = {
    default: {
      document: { run: { font: fonts.body, size: pt(d.sizes.body), color: '1A1A1A' }, paragraph: { spacing: { after: 40, line: Math.round(240 * d.spacing.line) } } },
      title: { run: { font: fonts.heading, size: pt(d.sizes.name), bold: true, color: '111111' }, paragraph: { spacing: { after: 40 } } },
      heading1: {
        run: { font: fonts.heading, size: pt(d.sizes.h1), bold: true, color: accent, allCaps: d.h1Caps },
        paragraph: { spacing: { before: d.spacing.sectionBefore * 20, after: 80 }, keepNext: true,
          ...(d.h1Rule ? { border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: accent, space: 1 } } } : {}) },
      },
      heading2: { run: { font: fonts.body, size: pt(d.sizes.h2), bold: true, color: '111111' }, paragraph: { spacing: { before: 60, after: 20 }, keepNext: true, keepLines: true } },
      hyperlink: { run: { color: accent, underline: {} } },
    },
  };
  const numbering = { config: [{ reference: BULLETS, levels: [{ level: 0, format: LevelFormat.BULLET, text: '\u2022', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 340, hanging: 220 } } } }] }] };
  const page = {
    size: { width: convertMillimetersToTwip(210), height: convertMillimetersToTwip(297) },
    margin: { top: convertMillimetersToTwip(m.top), bottom: convertMillimetersToTwip(m.bottom), left: convertMillimetersToTwip(m.left), right: convertMillimetersToTwip(m.right) },
  };
  return { styles, numbering, page, accent };
}

/** Name (Title), headline and one contact line with real hyperlinks. */
function headerBlock(p: CVContent['profile'], accent: string): Paragraph[] {
  const contact: (TextRun | ExternalHyperlink)[] = [];
  const add = (node: TextRun | ExternalHyperlink): void => {
    if (contact.length) contact.push(new TextRun({ text: '  |  ', color: '999999' }));
    contact.push(node);
  };
  const link = (text: string, url: string): ExternalHyperlink =>
    new ExternalHyperlink({ link: url, children: [new TextRun({ text, style: 'Hyperlink' })] });
  if (has(p.location)) add(new TextRun(p.location.trim()));
  if (has(p.phone)) add(new TextRun(p.phone.trim()));
  if (has(p.email)) add(link(p.email.trim(), `mailto:${p.email.trim()}`));
  for (const l of [p.linkedin, p.github, p.portfolio]) if (has(l)) add(link(l.trim(), href(l)));
  return [
    new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun(has(p.fullName) ? p.fullName.trim() : 'Your Name')] }),
    ...(has(p.headline) ? [new Paragraph({ children: [new TextRun({ text: p.headline.trim(), color: accent })] })] : []),
    ...(contact.length ? [new Paragraph({ children: contact })] : []),
  ];
}

export function buildDocx(cv: CVContent, role: RoleProfile, tpl: TemplateDef, layout: LayoutChoice, country: CountryProfile): Document {
  const d = tpl.docx;
  const { styles, numbering, page, accent } = docShell(tpl, layout);
  const H = { ...DEFAULT_HEADINGS, ...tpl.headings };
  const p = cv.profile;
  const x = cv.extras;
  const m = d.marginsMm;
  const contentTwip = convertMillimetersToTwip(210 - m.left - m.right);
  const twoCol = !!d.twoColumn;
  const sideTwip = Math.round(contentTwip * 0.3);
  const mainTwip = twoCol ? contentTwip - sideTwip : contentTwip;

  const h1 = (text: string): Paragraph => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(text)] });
  const normal = (text: string): Paragraph[] =>
    text.trim().split(/\n+/).filter(has).map((t) => new Paragraph({ children: [new TextRun(t.trim())] }));
  const bullets = (items: string[]): Paragraph[] =>
    items.filter(has).map((b) => new Paragraph({ numbering: { reference: BULLETS, level: 0 }, children: [new TextRun(b.trim())] }));
  const entryHead = (left: string, org: string, dates: string, width: number): Paragraph => new Paragraph({
    heading: HeadingLevel.HEADING_2,
    tabStops: [{ type: TabStopType.RIGHT, position: width }],
    children: [
      new TextRun(left),
      ...(has(org) ? [new TextRun({ text: `, ${org}`, bold: false })] : []),
      ...(has(dates) ? [new TextRun({ text: `\t${dates}`, bold: false })] : []),
    ],
  });
  const meta = (text: string): Paragraph => new Paragraph({ children: [new TextRun({ text, italics: true, color: '555555' })] });
  const gap = (): Paragraph => new Paragraph({ spacing: { after: d.spacing.entryAfter * 20 }, children: [] });
  const dates = (a: string, b: string): string => [a, b].filter(has).join(' – ');
  const extrasRows = (rows: [string, string | undefined][]): Paragraph[] => rows.filter(([, v]) => has(v))
    .map(([k, v]) => new Paragraph({ children: [new TextRun({ text: `${k}: `, bold: true }), new TextRun(v!.trim())] }));

  const header = headerBlock(p, accent);
  const WR = workRightsLabel(country);
  const refs = refereePlan(cv, country);

  // ---- sections ----
  const skills = cv.skills.filter(has).map((s) => s.trim());
  const section = (key: SectionKey, width: number, sidebar: boolean): Paragraph[] => {
    switch (key) {
      case 'profile': return has(p.summary) ? [h1(H.profile), ...normal(p.summary)] : [];
      case 'experience': {
        const items = cv.experience.filter((e) => has(e.title) || has(e.employer) || e.bullets.some(has));
        if (!items.length) return [];
        return [h1(H.experience), ...items.flatMap((e, i) => [
          entryHead(e.title.trim(), e.employer.trim(), dates(e.start, e.end), width),
          ...([e.location, e.employerNote, officialLine(e)].some(has) ? [meta([e.location, e.employerNote, officialLine(e)].filter(has).join(' · '))] : []),
          ...(has(e.scope) ? [meta(e.scope)] : []),
          ...bullets(e.bullets),
          ...(i < items.length - 1 ? [gap()] : []),
        ])];
      }
      case 'education': {
        const items = cv.education.filter((e) => has(e.qualification) || has(e.institution));
        if (!items.length) return [];
        return [h1(H.education), ...items.flatMap((e) => [
          entryHead(e.qualification.trim(), e.institution.trim(), dates(e.start, e.end), width),
          ...(has(e.location) ? [meta(e.location)] : []),
          ...normal(e.details),
        ])];
      }
      case 'skills':
        if (!skills.length) return [];
        return sidebar ? [h1(H.skills), ...bullets(skills)] : [h1(H.skills), new Paragraph({ children: [new TextRun(skills.join(' · '))] })];
      case 'extras': {
        const rows = extrasRows(twoCol
          ? [[WR, p.rightToWork], ['Interests', x.interests], ['References', refs.referencesLine ? x.references : '']]
          : [[WR, p.rightToWork], ['Languages', x.languages], ['Certifications', x.certifications], ['Interests', x.interests], ['References', refs.referencesLine ? x.references : '']]);
        return rows.length ? [h1(H.extras), ...rows] : [];
      }
    }
  };

  const order = (tpl.sectionOrderOverride ?? role.sectionOrder).filter((k) => k !== 'profile');
  const f = tpl.features ?? {};
  const refereeBlock: Paragraph[] = refs.list.length ? [h1('Referees'), ...refs.list.flatMap((r) => [
    new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(r.name.trim())] }),
    ...normal([r.title, r.organisation].filter(has).join(', ')),
    ...(has(r.relationship) ? [meta(r.relationship)] : []),
    ...normal([r.email, r.phone].filter(has).join(' · ')),
  ])] : [];
  let body: Child[];
  if (twoCol) {
    const side: Paragraph[] = [
      ...section('skills', sideTwip, true),
      ...(has(x.languages) ? [h1('Languages'), ...normal(x.languages)] : []),
      ...(has(x.certifications) ? [h1('Certifications'), ...normal(x.certifications)] : []),
    ];
    const main = [...section('profile', mainTwip, false), ...order.filter((k) => k !== 'skills').flatMap((k) => section(k, mainTwip, false)), ...refereeBlock];
    const cell = (children: Paragraph[], w: number, right: boolean): TableCell => new TableCell({
      width: { size: w, type: WidthType.DXA },
      margins: right ? { left: 280 } : { right: 280 },
      borders: { top: NONE, bottom: NONE, left: NONE, right: NONE },
      children: children.length ? children : [new Paragraph('')],
    });
    body = [new Table({
      width: { size: contentTwip, type: WidthType.DXA },
      columnWidths: [sideTwip, mainTwip],
      borders: { top: NONE, bottom: NONE, left: NONE, right: NONE, insideHorizontal: NONE, insideVertical: NONE },
      rows: [new TableRow({ children: [cell(side, sideTwip, false), cell(main, mainTwip, true)] })],
    })];
  } else {
    const impact = f.impactBox
      ? cv.experience.flatMap((e) => e.bullets).filter((b) => /\d/.test(b)).slice(0, 4) : [];
    const band = f.skillsBand ? section('skills', mainTwip, false) : [];
    body = [
      ...band,
      ...section('profile', mainTwip, false),
      ...(impact.length ? [h1('Selected impact'), ...bullets(impact)] : []),
      ...order.filter((k) => !(f.skillsBand && k === 'skills')).flatMap((k) => section(k, mainTwip, false)),
      ...refereeBlock,
    ];
  }

  const name = has(p.fullName) ? p.fullName.trim() : 'CV';
  return new Document({
    title: `${name} ${country.docName === 'résumé' ? 'Resume' : 'CV'}`, creator: name, lastModifiedBy: name,
    styles, numbering, sections: [{ properties: { page }, children: [...header, ...body] }],
  });
}

/** Cover letter: same header and styles as the CV; plain Normal paragraphs. */
export function buildCoverDocx(cv: CVContent, cover: CoverLetter, tpl: TemplateDef, layout: LayoutChoice, country: CountryProfile): Document {
  const { styles, numbering, page, accent } = docShell(tpl, layout);
  const name = has(cv.profile.fullName) ? cv.profile.fullName.trim() : 'Cover letter';
  const para = (t: string): Paragraph[] => t.split(/\n{2,}/).filter(has).map((x) => new Paragraph({ spacing: { after: 160 }, children: [new TextRun(x.trim().replace(/\n/g, ' '))] }));
  const lines = coverLines(cover, country);
  return new Document({
    title: `${name} Cover Letter`, creator: name, lastModifiedBy: name, styles, numbering,
    sections: [{ properties: { page }, children: [
      ...headerBlock(cv.profile, accent),
      new Paragraph({ spacing: { before: 360, after: 160 }, children: [new TextRun(new Date().toLocaleDateString(country.spelling, { day: 'numeric', month: 'long', year: 'numeric' }))] }),
      ...(lines.recipient.length ? lines.recipient.map((r) => new Paragraph({ children: [new TextRun(r)] })) : []),
      ...(lines.recipient.length ? [new Paragraph({ children: [] })] : []),
      ...(has(cover.jobTitle) ? [new Paragraph({ spacing: { after: 160 }, children: [new TextRun({ text: `Re: ${cover.jobTitle.trim()}`, bold: true })] })] : []),
      new Paragraph({ spacing: { after: 160 }, children: [new TextRun(lines.greeting)] }),
      ...para(cover.opening), ...para(cover.body), ...para(cover.closing),
      new Paragraph({ spacing: { before: 200 }, children: [new TextRun(lines.signOff)] }),
      new Paragraph({ children: [new TextRun({ text: name, bold: true })] }),
    ] }],
  });
}

/** Greeting / sign-off / recipient lines from the country's conventions. */
export function coverLines(cover: CoverLetter, country: CountryProfile): { greeting: string; signOff: string; recipient: string[] } {
  const known = has(cover.recipientName);
  const cl = country.coverLetter;
  return {
    greeting: known ? cl.greeting.replace(/\[[^\]]*\](\s*\[[^\]]*\])?/, cover.recipientName.trim()) : cl.greetingUnknown,
    signOff: known ? cl.signOff : cl.signOffUnknown,
    recipient: [cover.recipientName, cover.company].filter(has).map((x) => x.trim()),
  };
}

/** Download a generated Word document. */
async function save(doc: Document, fileName: string): Promise<void> {
  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement('a'), { href: url, download: fileName });
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export const downloadDocx = (cv: CVContent, role: RoleProfile, tpl: TemplateDef, layout: LayoutChoice, country: CountryProfile): Promise<void> =>
  save(buildDocx(cv, role, tpl, layout, country), docxFileName(cv.profile.fullName));

export const downloadCoverDocx = (cv: CVContent, cover: CoverLetter, tpl: TemplateDef, layout: LayoutChoice, country: CountryProfile): Promise<void> =>
  save(buildCoverDocx(cv, cover, tpl, layout, country), docxFileName(cv.profile.fullName).replace(/CV\.docx$/, 'Cover-Letter.docx'));
