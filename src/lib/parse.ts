import type { CV, Education, Experience } from '../types';
import { emptyEducation, emptyExperience } from './store';

type Sec = 'experience' | 'education' | 'certs' | 'skills' | 'languages' | null;
const HEADINGS: [RegExp, Sec][] = [
  [/^(경력|경력\s*사항|직무\s*경력|work\s*experience|experience)/i, 'experience'],
  [/^(학력|학력\s*사항|education)/i, 'education'],
  [/^(자격증|자격\s*사항|자격|면허|certifications?)/i, 'certs'],
  [/^(기술|보유\s*기술|스킬|skills?)/i, 'skills'],
  [/^(어학|외국어|languages?)/i, 'languages'],
  [/^(자기\s*소개|인적\s*사항|기본\s*정보|병역|가족|취미|수상|활동|프로젝트)/, null],
];
const DATE = /((?:19|20)\d{2})[.\-/년\s]*(\d{1,2})?[월.]?/g;

/** Turn "2019.03 ~ 2022.02" style ranges into "Mar 2019" / "Feb 2022" / "Present". */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function dates(line: string): { start: string; end: string; rest: string } {
  const found = [...line.matchAll(DATE)].map((m) => {
    const mo = m[2] ? Number(m[2]) : 0;
    return mo >= 1 && mo <= 12 ? `${MONTHS[mo - 1]} ${m[1]}` : m[1];
  });
  const present = /(현재|재직\s*중|재학\s*중|present)/i.test(line);
  const rest = line.replace(DATE, '').replace(/(현재|재직\s*중|재학\s*중|present|[~\-–()]|\s{2,})/gi, ' ').trim();
  return { start: found[0] ?? '', end: found[1] ?? (present ? 'Present' : ''), rest };
}

export function parseKoreanCV(text: string): Partial<CV> {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const email = text.match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/)?.[0] ?? '';
  const phoneRaw = text.match(/(\+82[\s-]?1\d[\s-]?\d{3,4}[\s-]?\d{4}|01[016789][\s.-]?\d{3,4}[\s.-]?\d{4})/)?.[0] ?? '';
  const digits = phoneRaw.replace(/\D/g, '');
  const phone = !digits ? '' : digits.startsWith('82') ? `+82 ${digits.slice(2)}` : `+82 ${digits.slice(1)}`;
  const nameLine = text.match(/(?:이름|성명|name)\s*[:：]\s*(.+)/i)?.[1];
  const fullName = (nameLine ?? lines[0] ?? '').replace(/\(.*?\)/g, '').trim().slice(0, 60);

  const experience: Experience[] = [];
  const education: Education[] = [];
  const certs: string[] = [], skills: string[] = [], langs: string[] = [];
  let sec: Sec = null;

  for (const raw of lines) {
    const line = raw.replace(/^[•·\-*▪■□◦]\s*/, '');
    const head = HEADINGS.find(([re]) => re.test(line.replace(/^[\[【<]|[\]】>:：]$/g, '')) && line.length < 20);
    if (head) { sec = head[1]; continue; }
    if (!sec) continue;
    const hasDate = /(19|20)\d{2}/.test(line);
    if (sec === 'experience') {
      const last = experience[experience.length - 1];
      if (hasDate || !last) {
        const d = dates(line);
        const [employer, ...title] = d.rest.split(/\s*[|/,]\s*|\s{2,}|\s(?=\S+$)/);
        experience.push({ ...emptyExperience(), employer: employer ?? '', title: title.join(' '), start: d.start, end: d.end });
      } else last.bullets.push(line);
    } else if (sec === 'education') {
      const last = education[education.length - 1];
      if (hasDate || !last) {
        const d = dates(line);
        const [institution, ...q] = d.rest.split(/\s+/);
        education.push({ ...emptyEducation(), institution: institution ?? '', qualification: q.join(' '), start: d.start, end: d.end });
      } else last.details = [last.details, line].filter(Boolean).join('; ');
    } else if (sec === 'certs') certs.push(line);
    else if (sec === 'skills') skills.push(...line.split(/\s*[,/·]\s*/).filter(Boolean));
    else if (sec === 'languages') langs.push(line);
  }

  const out: Partial<CV> = { experience, education, skills };
  out.profile = { fullName, headline: '', email, phone, location: '', linkedin: '', rightToWork: '', summary: '' };
  out.extras = { languages: langs.join('; '), certifications: certs.join('; '), interests: '', references: 'Available on request.' };
  return out;
}
