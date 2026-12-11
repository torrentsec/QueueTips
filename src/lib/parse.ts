import type { Bi, CV, Education, Experience } from '../types';
import { emptyEducation, emptyExperience } from './store';
import { romaniseName } from './romanise';
import { CERTS, DEGREES, DEPT_EN, EMPLOYERS, GRADE_EN, GRADE_NEAREST, HELPER_GRADES, MAJORS, UNIVERSITIES } from '../content/korean';

type Sec = 'experience' | 'education' | 'certs' | 'skills' | 'languages' | 'intro' | 'personal' | null;
const HEADINGS: [RegExp, Sec][] = [
  [/^(경력|경력\s*사항|직무\s*경력|경력\s*기술서|주요\s*경력|work\s*experience|experience|employment)/i, 'experience'],
  [/^(학력|학력\s*사항|education)/i, 'education'],
  [/^(자격증|자격\s*사항|자격|면허|certifications?|qualifications?)/i, 'certs'],
  [/^(기술|보유\s*기술|스킬|기술\s*스택|skills?)/i, 'skills'],
  [/^(어학|외국어|어학\s*능력|languages?)/i, 'languages'],
  [/^(자기\s*소개(서)?|자소서|성장\s*과정|지원\s*동기|성격의?\s*장단점|입사\s*후\s*포부)/, 'intro'],
  [/^(인적\s*사항|기본\s*정보|개인\s*정보|병역|병역\s*사항|가족|가족\s*사항|취미|특기|취미\s*[/·]\s*특기|수상|활동|대외\s*활동|프로젝트)/, 'personal'],
];
const DATE = /((?:19|20)\d{2})\s*[.\-/년]\s*(\d{1,2})?\s*[월.]?/g;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const HANGUL = /[가-힣]/;
const CITIES: [RegExp, string][] = [
  [/서울/, 'Seoul'], [/부산/, 'Busan'], [/인천/, 'Incheon'], [/대구/, 'Daegu'], [/대전/, 'Daejeon'], [/광주/, 'Gwangju'], [/울산/, 'Ulsan'],
  [/세종/, 'Sejong'], [/수원/, 'Suwon'], [/성남|판교|분당/, 'Seongnam'], [/용인/, 'Yongin'], [/고양|일산/, 'Goyang'], [/창원/, 'Changwon'],
  [/평택/, 'Pyeongtaek'], [/천안/, 'Cheonan'], [/청주/, 'Cheongju'], [/전주/, 'Jeonju'], [/포항/, 'Pohang'], [/제주/, 'Jeju'], [/경기/, 'Gyeonggi'],
];

/** What the import did, for the review panel: what was left out, what was translated, and what is left to do. */
export interface ImportReport {
  left: { what: Bi; excerpt: string }[];
  converted: { from: string; to: string }[];
  todo: Bi[];
  koreanBullets: number;
  intro: string;
}
const b = (en: string, ko: string): Bi => ({ en, ko });

function dates(line: string): { start: string; end: string; rest: string } {
  const found = [...line.matchAll(DATE)].map((m) => {
    const mo = m[2] ? Number(m[2]) : 0;
    return mo >= 1 && mo <= 12 ? `${MONTHS[mo - 1]} ${m[1]}` : m[1];
  });
  const present = /(현재|재직\s*중|재학\s*중|present|current)/i.test(line);
  const rest = line.replace(DATE, ' ').replace(/(현재|재직\s*중|재학\s*중|present|current|[~\-–()|]|\s{2,})/gi, ' ').replace(/\s+/g, ' ').trim();
  return { start: found[0] ?? '', end: found[1] ?? (present ? 'Present' : ''), rest };
}
const stripCorp = (s: string): string => s.replace(/\(주\)|㈜|주식회사|\(유\)|유한회사/g, ' ').replace(/\s+/g, ' ').trim();
const findIn = <T extends { ko: string[] }>(list: T[], s: string): T | undefined =>
  list.find((x) => x.ko.some((k) => s.replace(/\s+/g, '').includes(k.replace(/\s+/g, ''))));
const firstMatch = (pairs: [string, string][], s: string): [string, string] | undefined =>
  [...pairs].sort((x, y) => y[0].length - x[0].length).find(([k]) => s.includes(k));

function experienceHead(line: string, rep: ImportReport): Experience {
  const d = dates(line);
  const e: Experience = { ...emptyExperience(), start: d.start, end: d.end, current: d.end === 'Present' || undefined };
  let rest = stripCorp(d.rest);
  const emp = findIn(EMPLOYERS, rest);
  if (emp) {
    e.employer = emp.en; e.employerNote = emp.note;
    rep.converted.push({ from: emp.ko[0], to: emp.en });
    for (const k of emp.ko) rest = rest.replace(new RegExp(k.replace(/[+]/g, '\\+'), 'i'), ' ');
  }
  const tokens = rest.split(/\s*[|/,·]\s*|\s+/).filter(Boolean);
  const gradeTok = tokens.find((tk) => GRADE_EN[tk] || GRADE_EN[tk.replace(/(팀|부|실)?$/, '')]) ?? tokens.map((tk) => Object.keys(GRADE_EN).find((g) => tk.endsWith(g) && tk.length > g.length)).find(Boolean);
  const grade = gradeTok ? (GRADE_EN[gradeTok] ? gradeTok : Object.keys(GRADE_EN).find((g) => gradeTok.endsWith(g))!) : '';
  if (grade) {
    e.officialTitle = GRADE_EN[grade];
    e.grade = HELPER_GRADES.includes(grade) ? grade : GRADE_NEAREST[grade];
    rep.converted.push({ from: grade, to: `${GRADE_EN[grade]} (official title)` });
  }
  const deptTok = tokens.find((tk) => /(팀|부|실|본부|센터|그룹|파트|team)$/i.test(tk) && tk !== grade) ?? (grade && gradeTok && gradeTok !== grade ? gradeTok.slice(0, -grade.length) : undefined);
  const dept = deptTok ? firstMatch(DEPT_EN, deptTok) : undefined;
  if (dept) { e.scope = `${dept[1]} team`; rep.converted.push({ from: deptTok!, to: e.scope }); }
  const english = tokens.filter((tk) => !HANGUL.test(tk)).join(' ').trim();
  if (english && /[a-z]{3}/i.test(english) && !emp) e.title = english; // an English title already on the line
  if (!emp) {
    const name = tokens.filter((tk) => tk !== gradeTok && tk !== deptTok && HANGUL.test(tk)).join(' ');
    e.employer = name;
  }
  return e;
}

function educationHead(line: string, rep: ImportReport): Education | null {
  if (/고등학교|고교|high school/i.test(line)) { rep.left.push({ what: b('High school', '고등학교'), excerpt: line }); return null; }
  const d = dates(line);
  const ed: Education = { ...emptyEducation(), start: d.start, end: d.end };
  const uni = findIn(UNIVERSITIES, d.rest);
  const major = firstMatch(MAJORS, d.rest);
  const level = DEGREES.find(([re]) => re.test(d.rest))?.[1] ?? '';
  const science = major && /Engineering|Science|Statistics|Mathematics|Physics|Chemistry|Nursing/.test(major[1]);
  const degree = level === 'PhD' ? 'PhD' : level.startsWith('MSc') ? (science ? 'MSc' : 'MA') : level.startsWith('BSc') || major ? (science ? 'BSc' : 'BA') : '';
  ed.institution = uni ? uni.en : stripCorp(d.rest.replace(/(학사|석사|박사|졸업|수료|재학|중퇴|편입).*/, '')).split(' ')[0] ?? '';
  ed.qualification = major ? `${degree} ${major[1]}` : degree;
  if (uni) rep.converted.push({ from: uni.ko[0], to: uni.en });
  if (major) rep.converted.push({ from: major[0], to: ed.qualification });
  ed.location = 'South Korea';
  const gpa = line.match(/(\d\.\d{1,2})\s*\/\s*(4\.[35]|4\.0|100)/);
  if (gpa) ed.details = `GPA ${gpa[1]}/${gpa[2]}`;
  return ed;
}

export function convertKoreanCV(text: string): { cv: Partial<CV>; report: ImportReport } {
  const rep: ImportReport = { left: [], converted: [], todo: [], koreanBullets: 0, intro: '' };
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const email = text.match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/)?.[0] ?? '';
  const phoneRaw = text.match(/(\+82[\s-]?1\d[\s-]?\d{3,4}[\s-]?\d{4}|01[016789][\s.-]?\d{3,4}[\s.-]?\d{4})/)?.[0] ?? '';
  const digits = phoneRaw.replace(/\D/g, '');
  const phone = !digits ? '' : digits.startsWith('82') ? `+82 ${digits.slice(2, 4)} ${digits.slice(4, -4)} ${digits.slice(-4)}` : `+82 ${digits.slice(1, 3)} ${digits.slice(3, -4)} ${digits.slice(-4)}`;
  if (phone) rep.converted.push({ from: phoneRaw, to: phone });

  // name: "이름: 김지우 (Kim Ji-woo)" or the first line
  const nameLine = text.match(/^\s*(?:이름|성명|name)\s*[:：]?\s*(.+)/im)?.[1] ?? lines[0] ?? '';
  const inBrackets = nameLine.match(/\(([A-Za-z][A-Za-z .,'-]+)\)/)?.[1];
  const ko = nameLine.replace(/\(.*?\)/g, '').trim();
  const roman = romaniseName(ko);
  let fullName = inBrackets?.trim() || (/[A-Za-z]/.test(ko) ? ko : '') || roman || '';
  if (!inBrackets && roman) { rep.converted.push({ from: ko, to: roman }); rep.todo.push(b(`Check that "${roman}" matches the spelling in your passport.`, `"${roman}"이 여권의 영문 이름과 같은지 확인하세요.`)); }
  fullName = fullName.slice(0, 60);

  // address → city only
  let location = '';
  const addr = lines.find((l) => /^(주소|현\s*주소|거주지|address)\s*[:：]/i.test(l));
  if (addr) {
    const city = CITIES.find(([re]) => re.test(addr))?.[1];
    location = city ? `${city}, South Korea` : '';
    rep.left.push({ what: b('Full home address (only the city is kept)', '상세 주소 (도시만 남김)'), excerpt: addr });
  }

  const experience: Experience[] = [];
  const education: Education[] = [];
  const certs: string[] = [], skills: string[] = [], langs: string[] = [], intro: string[] = [];
  let sec: Sec = null;

  for (const raw of lines) {
    const line = raw.replace(/^[•·\-*▪■□◦○●▶►-]\s*|^\d+[.)]\s+/, '').trim();
    if (!line) continue;
    const bare = line.replace(/^[\[【<〈《]\s*|\s*[\]】>〉》:：]$/g, '').trim();
    const head = bare.length < 20 ? HEADINGS.find(([re]) => re.test(bare)) : undefined;
    if (head) { sec = head[1]; continue; }
    if (!sec || sec === 'personal') continue;
    const hasDate = /(19|20)\d{2}/.test(line);
    if (sec === 'intro') { intro.push(line); continue; }
    if (sec === 'experience') {
      const last = experience[experience.length - 1];
      if (hasDate || !last) experience.push(experienceHead(line, rep));
      else {
        const bullet = line.replace(/^(주요\s*업무|담당\s*업무|업무\s*내용|성과)\s*[:：]\s*/, '');
        last.bullets.push(bullet);
        if (HANGUL.test(bullet)) rep.koreanBullets++;
      }
    } else if (sec === 'education') {
      const last = education[education.length - 1];
      if (hasDate || !last) { const ed = educationHead(line, rep); if (ed) education.push(ed); }
      else last.details = [last.details, line].filter(Boolean).join('; ');
    } else if (sec === 'certs') {
      const hit = CERTS.find(([re]) => re.test(line));
      const year = line.match(/(19|20)\d{2}/)?.[0];
      if (hit && !hit[1]) rep.left.push({ what: b('Not relevant abroad', '해외 지원에 불필요'), excerpt: line });
      else if (hit) { const en = year ? `${hit[1]}, ${year}` : hit[1]; certs.push(en); rep.converted.push({ from: line, to: en }); }
      else certs.push(line);
    } else if (sec === 'skills') skills.push(...line.split(/\s*[,/·]\s*/).filter(Boolean));
    else if (sec === 'languages') {
      if (/토익|TOEIC|오픽|OPIc|토플|TOEFL|텝스|TEPS/i.test(line)) {
        rep.left.push({ what: b('Test score (state your English level instead)', '시험 점수 (대신 영어 수준을 적으세요)'), excerpt: line });
      } else langs.push(line);
    }
  }

  if (!langs.some((l) => /korean|한국어/i.test(l))) { langs.unshift('Korean (native)'); }
  const languages = langs.map((l) => l.replace(/한국어\s*(원어민|모국어)?/, 'Korean (native)').replace(/영어/, 'English').replace(/일본어/, 'Japanese').replace(/중국어/, 'Chinese'));

  if (intro.length) {
    rep.intro = intro.join(' ');
    rep.todo.push(b('Your 자기소개서 was not copied into the CV. A UK CV has a 3–4 line profile instead; use the profile prompt to turn the key points into one.',
      '자기소개서는 CV에 옮기지 않았습니다. 영국 CV에는 3~4줄 프로필만 들어갑니다. 프로필 프롬프트로 핵심만 뽑아 프로필을 만드세요.'));
  }
  if (rep.koreanBullets) rep.todo.push(b(`${rep.koreanBullets} work lines are still in Korean. Rewrite each one as an achievement with the bullet rewriter.`,
    `경력 문장 ${rep.koreanBullets}개가 아직 한국어입니다. 문장 다듬기 도구로 하나씩 성과 문장으로 바꾸세요.`));
  const noTitle = experience.filter((e) => !e.title).length;
  if (noTitle) rep.todo.push(b(`${noTitle} job(s) need an English job title. Your Korean grade is kept as the official title; the builder suggests honest market titles.`,
    `${noTitle}개 경력에 영문 직함이 필요합니다. 한국 직급은 공식 직함으로 남겨 두었고, 작성 화면에서 과장 없는 현지 직함을 추천합니다.`));
  const unknownEmp = experience.filter((e) => HANGUL.test(e.employer)).length;
  if (unknownEmp) rep.todo.push(b(`${unknownEmp} employer name(s) need their English name and a one-line description (what the company does, how big it is).`,
    `${unknownEmp}개 회사명을 영문으로 바꾸고, 어떤 회사인지(업종·규모) 한 줄 설명을 추가하세요.`));
  if (!email) rep.todo.push(b('Add an email address.', '이메일 주소를 추가하세요.'));
  rep.todo.push(b('Add your right to work (visa type and end date).', '근무 자격(비자 종류와 만료일)을 추가하세요.'));

  const out: Partial<CV> = { experience, education, skills };
  out.profile = { fullName, headline: '', email, phone, location, linkedin: text.match(/linkedin\.com\/in\/[\w-]+/i)?.[0] ?? '', rightToWork: '', summary: '' };
  out.extras = { languages: languages.join('; '), certifications: certs.join('; '), interests: '', references: 'Available on request.' };
  return { cv: out, report: rep };
}

export const parseKoreanCV = (text: string): Partial<CV> => convertKoreanCV(text).cv;
