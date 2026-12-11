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
import type { CVContent, LayoutChoice, RoleProfile, SectionKey, TemplateDef } from '../types';
import { ACCENTS } from '../templates/accents';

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

export function buildDocx(cv: CVContent, role: RoleProfile, tpl: TemplateDef, layout: LayoutChoice): Document {
  const d = tpl.docx;
  const fonts = d.fonts[layout.fontPair] ?? d.fonts[0];
  const accent = (ACCENTS.find((a) => a.id === layout.accent) ?? ACCENTS[0]).hex.slice(1).toUpperCase();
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

  // ---- header: name (Title), headline, single contact line with hyperlinks ----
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
  const header: Paragraph[] = [
    new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun(has(p.fullName) ? p.fullName.trim() : 'Your Name')] }),
    ...(has(p.headline) ? [new Paragraph({ children: [new TextRun({ text: p.headline.trim(), color: accent })] })] : []),
    ...(contact.length ? [new Paragraph({ children: contact })] : []),
  ];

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
          ...([e.location, e.employerNote].some(has) ? [meta([e.location, e.employerNote].filter(has).join(' · '))] : []),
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
          ? [['Right to work', p.rightToWork], ['Interests', x.interests], ['References', x.references]]
          : [['Right to work', p.rightToWork], ['Languages', x.languages], ['Certifications', x.certifications], ['Interests', x.interests], ['References', x.references]]);
        return rows.length ? [h1(H.extras), ...rows] : [];
      }
    }
  };

  const order = (tpl.sectionOrderOverride ?? role.sectionOrder).filter((k) => k !== 'profile');
  const f = tpl.features ?? {};
  let body: Child[];
  if (twoCol) {
    const side: Paragraph[] = [
      ...section('skills', sideTwip, true),
      ...(has(x.languages) ? [h1('Languages'), ...normal(x.languages)] : []),
      ...(has(x.certifications) ? [h1('Certifications'), ...normal(x.certifications)] : []),
    ];
    const main = [...section('profile', mainTwip, false), ...order.filter((k) => k !== 'skills').flatMap((k) => section(k, mainTwip, false))];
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
    ];
  }

  const pt = (n: number): number => Math.round(n * 2); // half-points
  const name = has(p.fullName) ? p.fullName.trim() : 'CV';
  return new Document({
    title: `${name} CV`,
    creator: name,
    lastModifiedBy: name,
    styles: {
      default: {
        document: {
          run: { font: fonts.body, size: pt(d.sizes.body), color: '1A1A1A' },
          paragraph: { spacing: { after: 40, line: Math.round(240 * d.spacing.line) } },
        },
        title: {
          run: { font: fonts.heading, size: pt(d.sizes.name), bold: true, color: '111111' },
          paragraph: { spacing: { after: 40 } },
        },
        heading1: {
          run: { font: fonts.heading, size: pt(d.sizes.h1), bold: true, color: accent, allCaps: d.h1Caps },
          paragraph: {
            spacing: { before: d.spacing.sectionBefore * 20, after: 80 },
            keepNext: true,
            ...(d.h1Rule ? { border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: accent, space: 1 } } } : {}),
          },
        },
        heading2: {
          run: { font: fonts.body, size: pt(d.sizes.h2), bold: true, color: '111111' },
          paragraph: { spacing: { before: 60, after: 20 }, keepNext: true, keepLines: true },
        },
        hyperlink: { run: { color: accent, underline: {} } },
      },
    },
    numbering: {
      config: [{
        reference: BULLETS,
        levels: [{
          level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 340, hanging: 220 } } },
        }],
      }],
    },
    sections: [{
      properties: {
        page: {
          size: { width: convertMillimetersToTwip(210), height: convertMillimetersToTwip(297) },
          margin: {
            top: convertMillimetersToTwip(m.top), bottom: convertMillimetersToTwip(m.bottom),
            left: convertMillimetersToTwip(m.left), right: convertMillimetersToTwip(m.right),
          },
        },
      },
      children: [...header, ...body],
    }],
  });
}

/** Build and download the .docx in the browser. */
export async function downloadDocx(cv: CVContent, role: RoleProfile, tpl: TemplateDef, layout: LayoutChoice): Promise<void> {
  const blob = await Packer.toBlob(buildDocx(cv, role, tpl, layout));
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement('a'), { href: url, download: docxFileName(cv.profile.fullName) });
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
