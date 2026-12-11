/** Job-seeker toolkit content: title translator, English level helper, phone screen, LinkedIn, interview and cover letter prompts. */
import type { Bi, CV, CountryProfile, InterviewQuestion, RoleProfile } from '../types';

const b = (en: string, ko: string): Bi => ({ en, ko });
const has = (s: string | undefined): s is string => !!s && !!s.trim();
const val = (s: string | undefined, label: string): string => (has(s) ? s.trim() : `[${label}]`);

/* ---------- 1. Korean job title translator ---------- */
/** Standard Korean grades, most junior first (index = seniority). */
export const KO_GRADES = ['인턴', '사원', '주임', '대리', '과장', '차장', '부장', '이사'];
const GENERIC_IC = ['Associate', 'Associate', 'Senior Associate', 'Specialist', 'Senior Specialist', 'Principal Specialist', 'Principal Specialist', 'Director'];
const MANAGERIAL = /\b(manager|head of|head|director|team lead|lead|chief|vp|vice president|partner)\b/i;

/** Grades for the dropdown: standard ones plus the role's own (e.g. consulting or engineering grades). */
export function gradesFor(role: RoleProfile): string[] {
  const extra = role.titleMap.flatMap((m) => m.ko.split(/\s*[/,·]\s*/)).filter((g) => g && !KO_GRADES.includes(g));
  return [...KO_GRADES, ...new Set(extra)];
}

/**
 * English title suggestions for a Korean grade, role and people-management answer.
 * Never suggests a managerial title for an individual contributor.
 */
export function suggestTitles(role: RoleProfile, grade: string, managedPeople: boolean): string[] {
  const base = role.ukTitles[0].replace(/^(Senior|Junior|Lead|Principal)\s+/i, '');
  const level = KO_GRADES.indexOf(grade);
  const row = role.titleMap.find((m) => m.ko.split(/\s*[/,·]\s*/).includes(grade)) ?? role.titleMap.find((m) => m.ko.includes(grade));
  let out = row ? row.uk.split(/\s*\/\s*|\s+or\s+|,\s*/) : [];
  if (!managedPeople) {
    out = out.filter((o) => !MANAGERIAL.test(o));
    const lvl = level < 0 ? 3 : level;
    out.push(lvl <= 1 ? base : lvl <= 3 ? base : lvl <= 5 ? `Senior ${base}` : `Principal ${base}`);
    if (role.id === 'other') out.push(GENERIC_IC[Math.max(0, lvl)]);
  } else {
    const mgr = role.ukTitles.find((x) => MANAGERIAL.test(x));
    if (!out.some((o) => MANAGERIAL.test(o))) out.push(mgr ?? `${base} Team Lead`);
  }
  return [...new Set(out.map((x) => x.trim()).filter(Boolean))].slice(0, 5);
}

export const TITLE_UI = {
  grade: b('Korean grade (직급)', '직급'),
  managed: b('Did you manage people (line management, appraisals)?', '팀원을 직접 관리했나요? (평가·업무 배분 등)'),
  suggest: b('Suggested English titles — tap to use', '추천 영문 직함 — 눌러서 적용'),
  icNote: b('Without direct reports, a "Manager" title misleads employers abroad, so we suggest individual-contributor titles.', '직속 부하가 없다면 해외에서는 "Manager"가 오해를 줍니다. 그래서 실무자 직함을 추천합니다.'),
  scope: b('Scope (optional, one line): team size, budget, remit', '업무 범위 (선택, 한 줄): 팀 규모, 예산, 담당 범위'),
  scopePh: b('e.g. Team of 6; £2m budget; owned checkout for 3 markets', '예: Team of 6; £2m budget; owned checkout for 3 markets'),
};

/* ---------- 3. English level helper ---------- */
export const ENGLISH_TESTS = ['', 'TOEIC', 'IELTS', 'OPIc', 'TOEFL'] as const;
export const ENGLISH_TASKS: { id: string; label: Bi }[] = [
  { id: 'meetings', label: b('Led or ran meetings in English', '영어로 회의를 진행했다') },
  { id: 'reports', label: b('Wrote reports, proposals or documentation in English', '영어로 보고서·제안서·문서를 작성했다') },
  { id: 'clients', label: b('Presented or negotiated with clients or senior stakeholders in English', '고객이나 임원에게 영어로 발표·협상했다') },
  { id: 'daily', label: b('Used English every day at work for a year or more', '1년 이상 업무에서 매일 영어를 썼다') },
  { id: 'abroad', label: b('Studied or worked in an English-speaking country for a year or more', '영어권 국가에서 1년 이상 공부·근무했다') },
  { id: 'calls', label: b('Handle unscripted calls and interviews in English comfortably', '대본 없이 영어 통화·인터뷰를 편하게 한다') },
];
export function englishLevel(tasks: string[]): { label: string; ko: string } {
  const n = tasks.length;
  if (n >= 5 && tasks.includes('abroad') && tasks.includes('daily')) return { label: 'Native or bilingual proficiency', ko: '원어민 또는 이중언어 수준' };
  if (n >= 3) return { label: 'Full professional proficiency', ko: '업무 전반을 영어로 수행 가능한 수준' };
  return { label: 'Professional working proficiency', ko: '업무에 영어를 사용할 수 있는 수준' };
}
export const ENGLISH_UI = {
  title: b('English level', '영어 실력 표기'),
  test: b('Test (recorded as a fact)', '시험 (사실 그대로 기록)'), score: b('Score / grade', '점수 / 등급'),
  tasks: b('What have you actually done in English?', '실제로 영어로 해 본 일은?'),
  suggested: b('Suggested wording', '추천 표현'), use: b('Use in Languages', '언어 항목에 넣기'),
  why: b(
    'Korean CVs often say "intermediate" out of modesty. Abroad that reads as "cannot do the job in English", and recruiters filter on it. Describe what you can do; the test score stays as a plain fact.',
    '한국에서는 겸손하게 "중급"이라고 쓰는 경우가 많지만, 해외에서는 "영어로 업무가 어렵다"로 읽혀 서류에서 걸러집니다. 실제로 할 수 있는 일을 기준으로 수준을 쓰고, 시험 점수는 사실 그대로만 적으세요.',
  ),
};
export const englishLine = (lvl: string, test: string, score: string): string =>
  `English (${lvl}${test && has(score) ? `; ${test} ${score.trim()}` : ''})`;

/* ---------- Shared CV summary for prompts ---------- */
export function cvSummary(cv: CV): string {
  const exp = cv.experience.map((e) => `- ${val(e.title, 'TITLE')}, ${val(e.employer, 'EMPLOYER')} (${[e.start, e.end].filter(has).join('–')})${has(e.employerNote) ? ` — ${e.employerNote}` : ''}\n${e.bullets.filter(has).map((x) => `    • ${x.trim()}`).join('\n')}`).join('\n');
  return [`Name: ${val(cv.profile.fullName, 'NAME')}`, `Headline: ${val(cv.profile.headline, 'HEADLINE')}`,
    `Profile: ${val(cv.profile.summary, 'PROFILE')}`, `Experience:\n${exp || '[NO EXPERIENCE ENTERED]'}`,
    `Skills: ${cv.skills.filter(has).join(', ') || '[SKILLS]'}`, `Work rights: ${val(cv.profile.rightToWork, 'WORK RIGHTS')}`].join('\n');
}
const rules = (c: CountryProfile): string =>
  `Write in ${c.spelling === 'en-US' ? 'US' : 'British'} English. Do not invent facts or numbers; use [PLACEHOLDER] where something is missing.`;

/* ---------- 5. Interview prep ---------- */
export function starPrompt(q: InterviewQuestion, cv: CV, role: RoleProfile, c: CountryProfile): string {
  return `I am preparing for a ${role.label.en} interview in ${c.name.en}. Help me answer this ${q.kind} question:
"${q.q}"

Using only the facts in my CV below, suggest the best example to use and draft a spoken answer of about 90 seconds in STAR form (Situation, Task, Action, Result), ending with a measurable result. Then list 2 follow-up questions the interviewer may ask and short notes on how to answer them. Keep the language simple and natural for a non-native speaker.
${q.kind !== 'behavioural' ? 'This is a technical/case question: structure the answer clearly, state assumptions, and talk through the reasoning step by step.\n' : ''}${rules(c)}

MY CV:
${cvSummary(cv)}`;
}

/* ---------- Phone screen survival (shared) ---------- */
export const PHONE_GROUPS: { title: Bi; phrases: { en: string; ko: string }[] }[] = [
  { title: b('Asking them to repeat', '다시 말해 달라고 할 때'), phrases: [
    { en: 'Sorry, the line broke up for a second. Could you say that again?', ko: '죄송해요, 잠깐 끊겼어요. 다시 말씀해 주시겠어요?' },
    { en: 'Could you repeat the last part of the question, please?', ko: '질문의 마지막 부분을 다시 말씀해 주시겠어요?' },
    { en: 'Just to make sure I understood: you would like to know about …?', ko: '제가 이해한 게 맞는지 확인할게요. … 에 대해 물으신 거죠?' },
  ] },
  { title: b('Buying time', '생각할 시간 벌기'), phrases: [
    { en: "That's a good question. Let me think for a moment.", ko: '좋은 질문이네요. 잠시 생각해 볼게요.' },
    { en: 'There are a couple of examples I could use. Let me pick the most relevant one.', ko: '예가 몇 가지 있는데, 가장 관련 있는 것으로 말씀드릴게요.' },
    { en: 'Can I come back to that at the end of the call?', ko: '그 부분은 통화 마지막에 다시 말씀드려도 될까요?' },
  ] },
  { title: b('Confirming next steps', '다음 단계 확인하기'), phrases: [
    { en: 'What are the next steps in the process, and roughly when should I expect to hear back?', ko: '다음 절차는 무엇이고, 대략 언제쯤 연락을 받을 수 있을까요?' },
    { en: 'Who will I be speaking to in the next round?', ko: '다음 면접에서는 누구와 이야기하게 되나요?' },
    { en: 'Is there anything else you need from me, such as references or a portfolio?', ko: '추천인이나 포트폴리오 등 더 필요한 것이 있을까요?' },
  ] },
  { title: b('Availability and work rights', '입사 가능 시기와 근무 자격'), phrases: [
    { en: 'I can start with [X] weeks’ notice.', ko: '[X]주 전에 알려 주시면 시작할 수 있습니다.' },
    { en: 'I am available for interviews on [DAYS] between [TIMES].', ko: '[요일] [시간]에 면접이 가능합니다.' },
    { en: '{WORK_RIGHTS}', ko: '근무 자격을 한 문장으로 먼저 분명히 말하세요.' },
    { en: 'My salary expectation is in the range of [RANGE], depending on the full package.', ko: '연봉 기대치는 전체 조건에 따라 [범위] 정도입니다.' },
  ] },
];

/* ---------- 6. LinkedIn kit ---------- */
function yearsOfExperience(cv: CV): number {
  const years = cv.experience.flatMap((e) => `${e.start} ${e.end}`.match(/\b(19|20)\d{2}\b/g) ?? []).map(Number);
  return years.length ? Math.max(1, new Date().getFullYear() - Math.min(...years)) : 0;
}
export function linkedinHeadlines(cv: CV, role: RoleProfile, c: CountryProfile): string[] {
  const title = has(cv.profile.headline) ? cv.profile.headline.trim() : (cv.experience[0]?.title || role.ukTitles[0]);
  const top = cv.skills.filter(has).slice(0, 3).join(' · ') || role.skillsTaxonomy[0]?.items.slice(0, 3).join(' · ');
  const yrs = yearsOfExperience(cv);
  const metric = cv.experience.flatMap((e) => e.bullets).find((x) => /\d/.test(x));
  return [
    `${title} | ${top} | Open to roles in ${c.short}`,
    `${title}${yrs ? ` with ${yrs}+ years` : ''} in ${role.label.en}${has(cv.profile.rightToWork) ? ` | ${cv.profile.rightToWork.trim()}` : ''}`,
    `${title} | ${metric ? metric.replace(/\.$/, '').slice(0, 90) : role.ukKeywords.slice(0, 3).join(' · ')}`,
  ].map((h) => h.slice(0, 220));
}
export function aboutPrompt(cv: CV, role: RoleProfile, c: CountryProfile): string {
  return `Write a LinkedIn "About" section (around 180 words, first person is fine on LinkedIn) for a ${role.label.en} looking for work in ${c.name.en}. Open with a one-line hook about the value I bring, give 2-3 achievements with numbers from my CV, list key skills naturally, and end with what I am looking for and my work rights. Tone: ${c.outreachTone}. Use keywords recruiters there search for: ${role.ukKeywords.slice(0, 10).join(', ')}. ${rules(c)}

MY CV:
${cvSummary(cv)}`;
}
export function outreachPrompts(cv: CV, role: RoleProfile, c: CountryProfile): { title: Bi; text: string }[] {
  return [
    { title: b('Message to an in-house recruiter', '사내 리크루터에게 보내는 메시지'),
      text: `Write a LinkedIn connection note (max 300 characters) and a follow-up message (max 120 words) to a talent acquisition partner at [COMPANY] in ${c.name.en} about the [JOB TITLE] role. Mention one relevant achievement from my CV and my work rights early. Tone: ${c.outreachTone}. ${rules(c)}\n\nMY CV:\n${cvSummary(cv)}` },
    { title: b('Message to an agency recruiter', '에이전시 리크루터에게 보내는 메시지'),
      text: `Write a short LinkedIn message (max 120 words) to an agency recruiter in ${c.name.en} who specialises in ${role.label.en} roles. Say what roles and locations I am looking for, my strongest 2 selling points, notice period [X weeks] and work rights. Tone: ${c.outreachTone}. ${rules(c)}\n\nMY CV:\n${cvSummary(cv)}` },
    { title: b('Asking someone for a referral or a quick chat', '추천·커피챗 요청 메시지'),
      text: `Write a polite LinkedIn message (max 100 words) to a ${role.label.en} at [COMPANY] in ${c.name.en} whom I do not know, asking for a 15-minute chat about their team, not directly for a job. Mention one genuine reason I chose them ([REASON]). Tone: ${c.outreachTone}. ${rules(c)}` },
  ];
}

/* ---------- 7. Cover letter prompts ---------- */
export function coverPrompts(cv: CV, role: RoleProfile, c: CountryProfile, ad: string): { title: Bi; text: string }[] {
  const adBlock = `JOB ADVERT:\n"""\n${val(ad, 'PASTE THE JOB ADVERT')}\n"""`;
  const cl = c.coverLetter;
  return [
    { title: b('Match the advert to my evidence', '공고 요건과 내 경험 매칭'),
      text: `List the 5 most important requirements in this job advert. For each, quote the best matching evidence from my CV, or say "gap" and suggest how to address it honestly in a cover letter. ${rules(c)}\n\n${adBlock}\n\nMY CV:\n${cvSummary(cv)}` },
    { title: b('Draft the cover letter', '커버레터 초안 작성'),
      text: `Write a cover letter for a ${role.label.en} applying in ${c.name.en}, under ${cl.maxWords} words. Structure:\n${cl.structure.map((s, i) => `${i + 1}. ${s.en}`).join('\n')}\nGreeting: "${cl.greeting}" (or "${cl.greetingUnknown}" if no name). Sign-off: "${cl.signOff}" (or "${cl.signOffUnknown}"). Use only facts from my CV. ${rules(c)}\n\n${adBlock}\n\nMY CV:\n${cvSummary(cv)}` },
    { title: b('Polish my draft', '내 초안 다듬기'),
      text: `Improve my cover letter draft below for a ${c.adjective} employer: tighten it to under ${cl.maxWords} words, make the tone confident but not boastful, remove clichés and Korean-style humility, and keep all facts. Return the full revised letter, then 3 bullet notes on what you changed. ${rules(c)}\n\nMY DRAFT:\n"""\n${[cv.cover?.opening, cv.cover?.body, cv.cover?.closing].filter(has).join('\n\n') || '[PASTE YOUR DRAFT]'}\n"""\n\n${adBlock}` },
  ];
}
