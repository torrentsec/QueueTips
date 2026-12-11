/**
 * AI prompt templates
 * ===================
 *
 * The prompts on the AI prompts page, shared by every role. Each one is filled in from the CV
 * (placeholders such as [JOB TITLE] are left where information is missing) and then wrapped by
 * the role (./roles/define.ts) with the role and country context and the native-English brief.
 *
 * Every prompt tells the AI not to invent facts, numbers or employers.
 */

import type { CV, Experience, PromptDef } from '../types';

const PH = (label: string): string => `[${label}]`;
const val = (s: string | undefined, label: string): string => (s && s.trim() ? s.trim() : PH(label));

const RULES = [
  'Rules:',
  '- Do not use the first person ("I", "my") in CV bullets.',
  '- Do not invent facts, numbers, employers or qualifications. If information is missing, ask me or leave a [PLACEHOLDER].',
].join('\n');

function fmtBullets(bullets: string[]): string {
  const b = bullets.map((x) => x.trim()).filter(Boolean);
  return b.length ? b.map((x) => `  - ${x}`).join('\n') : `  - ${PH('NO BULLETS YET')}`;
}

function fmtRole(e: Experience): string {
  const dates = `${val(e.start, 'START')} - ${val(e.end, 'END')}`;
  return [
    `* ${val(e.title, 'JOB TITLE')} at ${val(e.employer, 'EMPLOYER')} (${val(e.location, 'LOCATION')}), ${dates}`,
    fmtBullets(e.bullets),
  ].join('\n');
}

function fmtExperience(cv: CV): string {
  return cv.experience.length ? cv.experience.map(fmtRole).join('\n') : PH('NO EXPERIENCE ENTERED');
}

function fmtEducation(cv: CV): string {
  if (!cv.education.length) return PH('NO EDUCATION ENTERED');
  return cv.education
    .map(
      (e) =>
        `* ${val(e.qualification, 'QUALIFICATION')}, ${val(e.institution, 'INSTITUTION')} (${val(e.location, 'LOCATION')}), ${val(e.start, 'START')} - ${val(e.end, 'END')}${e.details.trim() ? `\n  Details: ${e.details.trim()}` : ''}`,
    )
    .join('\n');
}

function fmtSkills(cv: CV): string {
  return cv.skills.length ? cv.skills.join(', ') : PH('NO SKILLS ENTERED');
}

function fmtFullCV(cv: CV): string {
  const p = cv.profile;
  return [
    `Name: ${val(p.fullName, 'NAME')}`,
    `Headline: ${val(p.headline, 'HEADLINE')}`,
    `Location: ${val(p.location, 'LOCATION')}`,
    `Right to work: ${val(p.rightToWork, 'RIGHT TO WORK')}`,
    `Profile: ${val(p.summary, 'PROFILE')}`,
    '',
    'EXPERIENCE',
    fmtExperience(cv),
    '',
    'EDUCATION',
    fmtEducation(cv),
    '',
    `SKILLS: ${fmtSkills(cv)}`,
    '',
    `LANGUAGES: ${val(cv.extras.languages, 'LANGUAGES')}`,
    `CERTIFICATIONS: ${val(cv.extras.certifications, 'CERTIFICATIONS')}`,
    `INTERESTS: ${val(cv.extras.interests, 'INTERESTS')}`,
  ].join('\n');
}

const adBlock = (input: string): string => `JOB ADVERT:\n"""\n${val(input, 'PASTE JOB ADVERT HERE')}\n"""`;

export const PROMPTS: PromptDef[] = [
  {
    id: 'profile',
    section: 'profile',
    title: { en: 'Write my personal profile', ko: '개인 프로필(Personal Profile) 쓰기' },
    explain: {
      en: 'Drafts three versions of a 3 to 4 line profile from your CV data.',
      ko: '입력한 CV 내용으로 3~4줄짜리 프로필 문단을 세 가지 버전으로 만들어 줘요. 마음에 드는 걸 골라 수정하세요.',
    },
    build: (cv) =>
      [
        'Write a personal profile for the top of my CV.',
        '',
        `Target role / headline: ${val(cv.profile.headline, 'TARGET ROLE')}`,
        `Location: ${val(cv.profile.location, 'LOCATION')}`,
        `Right to work: ${val(cv.profile.rightToWork, 'RIGHT TO WORK')}`,
        `Current profile draft: ${val(cv.profile.summary, 'NO DRAFT YET')}`,
        `Key skills: ${fmtSkills(cv)}`,
        '',
        'EXPERIENCE',
        fmtExperience(cv),
        '',
        'EDUCATION',
        fmtEducation(cv),
        '',
        'Task: write 3 alternative profiles, each 50 to 80 words, covering who I am professionally, my strongest evidence, and what I want next.',
        RULES,
      ].join('\n'),
  },
  {
    id: 'duty-to-achievement',
    section: 'experience',
    title: { en: 'Turn duties into achievements', ko: '담당 업무를 성과 문장으로 바꾸기' },
    explain: {
      en: 'Rewrites duty-style bullets as achievement bullets (action verb, task, result).',
      ko: '"~를 담당했다"식 문장을 "동사 + 한 일 + 결과" 형태의 영국식 성과 불릿으로 바꿔 줘요. 숫자가 없으면 AI가 질문하도록 했어요.',
    },
    build: (cv) =>
      [
        'Rewrite my experience bullets from duty lists into achievement bullets.',
        '',
        'EXPERIENCE',
        fmtExperience(cv),
        '',
        'For each bullet: start with a strong past-tense verb (present tense for my current role), say what I did, and end with the result or impact. Keep each bullet under 25 words. If a bullet has no result or number, keep it factual and add a short question after it asking me for the figure.',
        RULES,
        'Output the roles in the same order with the rewritten bullets.',
      ].join('\n'),
  },
  {
    id: 'humble-to-confident',
    section: 'experience',
    title: { en: 'From humble to confident', ko: '겸손한 표현을 자신감 있게 바꾸기' },
    explain: {
      en: 'Makes modest, team-credit wording sound confident without exaggerating.',
      ko: '"도움을 드렸다", "참여했다" 같은 겸손한 표현을 과장 없이 자신감 있는 문장으로 바꿔 줘요. 영국 CV에서는 내 역할을 분명히 써야 해요.',
    },
    build: (cv) =>
      [
        'Korean professionals often write modestly and credit the team. UK recruiters expect clear ownership of results.',
        'Rewrite the bullets below so my own contribution is clear and confident, without exaggeration or false claims.',
        '',
        'EXPERIENCE',
        fmtExperience(cv),
        '',
        'Replace weak phrases ("assisted with", "was involved in", "helped") with precise verbs (led, built, delivered, reduced). Where my role was genuinely a team effort, say "contributed to" and specify what I personally did. Show the before and after for each changed bullet.',
        RULES,
      ].join('\n'),
  },
  {
    id: 'explain-employer',
    section: 'experience',
    title: { en: 'Explain unfamiliar Korean employers', ko: '낯선 한국 회사 소개 문장 만들기' },
    explain: {
      en: 'Writes a one-line description of each Korean employer for UK readers who do not know it.',
      ko: '영국 채용 담당자는 한국 회사를 잘 몰라요. 각 회사의 규모·업종·위상을 한 줄로 설명하는 문구를 만들어 줘요. 회사 설명 칸에 적은 내용을 활용해요.',
    },
    build: (cv) => {
      const list = cv.experience.length
        ? cv.experience
            .map((e) => `* ${val(e.employer, 'EMPLOYER')} (${val(e.location, 'LOCATION')}) - my note: ${val(e.employerNote, 'NO NOTE')}`)
            .join('\n')
        : PH('NO EMPLOYERS ENTERED');
      return [
        'UK recruiters may not know the Korean companies on my CV. Write a one-line employer descriptor for each, to appear under the company name.',
        '',
        'EMPLOYERS',
        list,
        '',
        'Each descriptor should state the industry, approximate size (employees or revenue) and standing (for example "one of South Korea\'s largest ... companies"), and may use a UK comparison only if it is genuinely fair. Maximum 20 words each.',
        'If you are not sure of a fact about a company, do not guess: write [CHECK: ...] and tell me what to verify.',
        RULES,
      ].join('\n');
    },
  },
  {
    id: 'tailor-to-ad',
    section: 'general',
    title: { en: 'Tailor my CV to a job ad', ko: '채용공고에 맞춰 CV 수정하기' },
    explain: {
      en: 'Compares your CV with a pasted job advert and suggests targeted edits and keywords.',
      ko: '채용공고를 붙여 넣으면 공고의 핵심 요건과 내 CV를 비교해서, 고쳐야 할 프로필·불릿·키워드를 알려 줘요. 없는 경험을 만들어내지는 않아요.',
    },
    input: { en: 'Paste the job advert', ko: '채용공고를 붙여 넣으세요' },
    build: (cv, input) =>
      [
        'Tailor my CV to the job advert below.',
        '',
        adBlock(input),
        '',
        'MY CV',
        fmtFullCV(cv),
        '',
        'Tasks:',
        '1. List the 8 to 10 most important requirements and keywords in the advert.',
        '2. Show which are already evidenced in my CV and which are missing.',
        '3. Rewrite my profile (50 to 80 words) for this role.',
        '4. Suggest which bullets to move up, rewrite or cut, with the rewritten text.',
        '5. Suggest skills keywords to add, only if my CV supports them.',
        RULES,
      ].join('\n'),
  },
  {
    id: 'skills-organiser',
    section: 'skills',
    title: { en: 'Organise my skills section', ko: '스킬 섹션 정리하기' },
    explain: {
      en: 'Groups and prioritises your skills into a short, scannable section.',
      ko: '나열된 스킬을 종류별로 묶고 우선순위를 정해 한눈에 읽히는 섹션으로 정리해 줘요.',
    },
    build: (cv) =>
      [
        'Organise my skills into a short, scannable CV section.',
        '',
        `Current skills: ${fmtSkills(cv)}`,
        `Target role: ${val(cv.profile.headline, 'TARGET ROLE')}`,
        `Languages: ${val(cv.extras.languages, 'LANGUAGES')}`,
        '',
        'EXPERIENCE (for evidence)',
        fmtExperience(cv),
        '',
        'Group the skills under 3 to 4 clear headings (for example Technical, Tools, Languages, Professional). Put the most relevant to my target role first, remove duplicates and vague items ("hard-working"), and name tools precisely. Do not add skills the evidence does not support.',
        RULES,
      ].join('\n'),
  },
  {
    id: 'education-translator',
    section: 'education',
    title: { en: 'Translate my qualifications', ko: '학위·자격 UK 표현으로 바꾸기' },
    explain: {
      en: 'Words your Korean degrees in UK-friendly terms (BA/BSc, MA/MSc) and handles the GPA.',
      ko: '한국 학위를 영국에서 이해하기 쉬운 표기(BA/BSc, MA/MSc 등)로 바꾸고, 4.5 만점 학점은 어떻게 쓸지 제안해 줘요. 공식 동등성은 NARIC/ENIC로 확인하세요.',
    },
    build: (cv) =>
      [
        'Help me present my Korean qualifications on a UK CV.',
        '',
        'EDUCATION',
        fmtEducation(cv),
        `Certifications: ${val(cv.extras.certifications, 'CERTIFICATIONS')}`,
        '',
        'For each qualification: give the standard UK-style wording (for example "BSc (Hons) Computer Science, Seoul National University, South Korea"), say what the UK level is likely to be, and suggest how to handle GPA (for example omit, or give context such as "GPA 4.2/4.5, top 10%" only if it is strong). Suggest how to list certificates and English tests (TOEIC, OPIc, IELTS) sensibly.',
        'Remind me that an official comparison needs a UK ENIC (formerly UK NARIC) Statement of Comparability, and do not claim an equivalence is official.',
        RULES,
      ].join('\n'),
  },
  {
    id: 'quantify-impact',
    section: 'experience',
    title: { en: 'Quantify my impact', ko: '성과를 숫자로 표현하기' },
    explain: {
      en: 'Asks you questions to find real numbers, then adds them to your bullets.',
      ko: '숫자가 없는 불릿마다 AI가 질문을 해서 규모·비율·기간·금액을 끌어내고, 답변으로 불릿을 다시 써 줘요. 정확한 숫자를 모르면 근사치임을 표시하세요.',
    },
    build: (cv) =>
      [
        'Many of my bullets lack numbers. Help me quantify my impact honestly.',
        '',
        'EXPERIENCE',
        fmtExperience(cv),
        '',
        'Step 1: for each bullet without a figure, ask me up to 3 short questions (scale, frequency, time saved, money, team size, percentage change). Ask them all at once, grouped by role.',
        'Step 2: after I answer, rewrite the bullets with the figures. If I give approximations, mark them with "approx." or "over".',
        RULES,
      ].join('\n'),
  },
  {
    id: 'career-gap',
    section: 'general',
    title: { en: 'Explain a career gap', ko: '경력 공백 설명하기' },
    explain: {
      en: 'Writes a short, neutral line explaining a gap (study, military service, relocation, family).',
      ko: '공백 기간(어학연수, 병역, 이주, 육아 등)을 짧고 중립적인 한두 줄로 설명하는 문구를 만들어 줘요. 개인 사정은 자세히 쓰지 않아도 돼요.',
    },
    input: { en: 'Describe the gap (dates and what you did)', ko: '공백 기간과 그때 한 일을 적어 주세요' },
    build: (cv, input) =>
      [
        'Help me explain a gap in my work history on a UK CV.',
        '',
        `What happened: ${val(input, 'DESCRIBE THE GAP')}`,
        '',
        'EXPERIENCE (for timeline)',
        fmtExperience(cv),
        '',
        'Write 3 short options (maximum 20 words each) to place in the timeline, using a neutral, positive tone that mentions any skills or learning gained. Do not include private details such as marital status, family circumstances or health. If military service is the reason, use one neutral line without rank details unless relevant. Add one sentence I could use in an interview.',
        RULES,
      ].join('\n'),
  },
  {
    id: 'cover-letter',
    section: 'general',
    title: { en: 'Draft a cover letter', ko: '커버레터 초안 쓰기' },
    explain: {
      en: 'Drafts a one-page UK cover letter from your CV and a pasted job advert.',
      ko: '채용공고와 내 CV를 바탕으로 영국식 한 페이지 커버레터 초안을 만들어 줘요. 한국식 자기소개서와 달리 짧고 직무 중심이에요.',
    },
    input: { en: 'Paste the job advert', ko: '채용공고를 붙여 넣으세요' },
    build: (cv, input) =>
      [
        'Write a UK cover letter for the job below, using my CV as the only source of facts.',
        '',
        adBlock(input),
        '',
        'MY CV',
        fmtFullCV(cv),
        '',
        'Structure: (1) why this role and company, (2) two or three specific achievements that match the advert, (3) a short close with my right to work and availability. Maximum 300 words, one page, "Dear Hiring Manager" if no name is given, end with "Yours sincerely" if a name is used or "Yours faithfully" if not.',
        'Rules: a cover letter may use "I" naturally, but do not invent facts; use [PLACEHOLDER] for missing details; no personal data such as age, marital status or photo.',
      ].join('\n'),
  },
  {
    id: 'uk-polish',
    section: 'general',
    title: { en: 'UK spelling and tone polish', ko: '전체 CV 영국식 철자·톤 다듬기' },
    explain: {
      en: 'Proofreads the whole CV for UK spelling, grammar, tense and tone.',
      ko: 'CV 전체를 영국식 철자, 문법, 시제, 톤으로 교정하고 바꾼 부분을 표로 보여 줘요. 마지막 단계에서 쓰기 좋아요.',
    },
    build: (cv) =>
      [
        'Proofread and polish my whole CV for a UK employer.',
        '',
        fmtFullCV(cv),
        '',
        'Check: UK spelling (organise, centre, programme, licence/license), consistent tenses (past for old roles, present for the current role), consistent date format, no first-person pronouns in bullets, no Korean-style phrasing or unnatural collocations, no personal data (age, marital status, photo, family), and conciseness (bullets under 25 words).',
        'Output (a) the corrected CV text and (b) a short list of the changes you made and why.',
        RULES,
      ].join('\n'),
  },
  {
    id: 'native-read-through',
    section: 'general',
    title: { en: 'Native read-through (final check)', ko: '원어민 최종 점검 (마지막 단계)' },
    explain: {
      en: 'The last step before you send: a local hiring manager reads the whole CV, lists every phrase that sounds translated or non-native, and rewrites each one.',
      ko: '보내기 전 마지막 단계예요. 현지 채용 담당자의 눈으로 CV 전체를 읽고, 번역투이거나 원어민답지 않은 표현을 모두 찾아 하나씩 고쳐 줘요.',
    },
    build: (cv) =>
      [
        'Review my whole CV below as a hiring manager in this country would on first read.',
        '',
        fmtFullCV(cv),
        '',
        'Step 1. List every word or phrase that sounds translated from Korean, non-native or unusual for a local CV (wording, collocations, articles, tense, register, spelling, date format, job titles, section names, and anything a local recruiter would never write). Quote each one exactly.',
        'Step 2. For each, give a native rewrite and one short reason. Keep the meaning and every fact; if a rewrite needs a number I have not given, write [NUMBER?] and ask me.',
        'Step 3. Return the full corrected CV text.',
        'Step 4. Finish with a one-line verdict: would a senior local recruiter see any sign this CV was translated? If yes, say where.',
        RULES,
      ].join('\n'),
  },
];
