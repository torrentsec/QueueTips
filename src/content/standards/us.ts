/**
 * Published CV guidance for the United States, with sources.
 *
 * Every rule the app enforces for this country should trace back to one of these sources
 * (government careers services, universities, recognised recruiters). The About page and
 * the lint panel link to them so people can read the original advice. lastChecked is the date
 * the link and its content were last reviewed.
 */
import type { CountryStandards } from '../../types';
const SRC = (publisher: string, title: string, url: string) => ({ publisher, title, url, lastChecked: '2026-12-11', verified: false });
const HARVARD = SRC('Harvard College Office of Career Services', 'Resumes & Cover Letters', 'https://ocs.fas.harvard.edu/resumes-cover-letters');
const MIT = SRC('MIT Career Advising & Professional Development', 'Resumes', 'https://capd.mit.edu/resources/resumes/');
const COS = SRC('CareerOneStop (U.S. Department of Labor)', 'Resumes', 'https://www.careeronestop.org/JobSearch/Resumes/resumes.aspx');

export const usStandards: CountryStandards = {
  country: 'us',
  currency: { code: 'USD', symbol: '$', krwPerUnit: 1400 },
  register: {
    summary: {
      en: 'Punchy, confident and metric-led. Lead with the result and its size; direct ownership verbs, no hedging.',
      ko: '간결하고 자신감 있으며 수치 중심의 어조입니다. 결과와 규모를 먼저 제시하고, 소유권이 분명한 동사를 쓰며 얼버무리지 않습니다.',
    },
    avoid: ['helped to', 'assisted with', 'was involved in', 'tried to', 'some', 'various', 'responsible for', 'duties included', 'worked on', 'attempted to', 'participated in', 'a number of', 'hard-working', 'team player', 'hardworking', 'passionate', 'challenging role', 'self-starter'],
  },
  rules: [
    { id: 'title-market', source: HARVARD, rule: {
      en: 'Use titles as they are recognised in the U.S. market, accurate to your actual role; do not inflate them.',
      ko: '미국 시장에서 통용되는 직함을 실제 역할에 맞게 쓰고 부풀리지 않습니다.' } },
    { id: 'gpa-context', source: MIT, rule: {
      en: 'List GPA only if strong, with its scale (e.g. 3.8/4.0); for overseas grades, give the original scale rather than an invented conversion.',
      ko: 'GPA는 우수할 때만 만점 기준(예: 3.8/4.0)과 함께 적습니다. 해외 성적은 임의 환산 없이 원래 기준으로 표기합니다.' } },
    { id: 'interests', source: HARVARD, rule: {
      en: 'An optional short interests line is acceptable only if specific and distinctive; omit generic hobbies.',
      ko: '관심사는 구체적이고 차별화될 때만 짧게 한 줄 넣을 수 있으며, 흔한 취미는 생략합니다.' } },
    { id: 'name-contact', source: COS, rule: {
      en: 'Include name, city and state (or country), phone and email only; no photo, age, marital status or full street address.',
      ko: '이름, 도시와 주(또는 국가), 전화번호, 이메일만 적습니다. 사진, 나이, 결혼 여부, 상세 주소는 쓰지 않습니다.' } },
    { id: 'spelling', source: HARVARD, rule: {
      en: 'Use American spelling (organized, program, analyze, center).',
      ko: '미국식 철자(organized, program, analyze, center)를 사용합니다.' } },
    { id: 'tense', source: MIT, rule: {
      en: 'Use the past tense for previous roles and the present tense for the current role.',
      ko: '이전 직무는 과거형, 현재 직무는 현재형으로 씁니다.' } },
    { id: 'date-format', source: MIT, rule: {
      en: 'Use reverse chronological order and one consistent date format, typically month and year.',
      ko: '최신순으로 쓰고 날짜는 보통 월과 연도의 일관된 형식으로 통일합니다.' } },
    { id: 'bullet-punctuation', source: MIT, rule: {
      en: 'Keep bullet punctuation consistent: either end every bullet with a period or none.',
      ko: '글머리 기호 문장의 마침표를 일관되게 씁니다. 모두 마침표로 끝내거나 모두 생략합니다.' } },
    { id: 'strong-verbs', source: HARVARD, rule: {
      en: 'Begin every bullet with a strong, specific action verb; avoid passive phrases such as "responsible for".',
      ko: '모든 문장을 구체적이고 강한 동사로 시작하고 "responsible for" 같은 수동적 표현은 피합니다.' } },
    { id: 'quantify', source: MIT, rule: {
      en: 'Quantify results: what you did, how much or how many, and the impact (dollars, percent, time).',
      ko: '무엇을 했는지, 얼마나 되는지, 영향(금액, 비율, 시간)을 수치로 제시합니다.' } },
    { id: 'over-claiming', source: COS, rule: {
      en: 'Be truthful; misrepresentation can lead to a withdrawn offer or dismissal after background checks.',
      ko: '사실만 적습니다. 허위 기재는 신원 조회 후 채용 취소나 해고로 이어질 수 있습니다.' } },
    { id: 'konglish', source: HARVARD, rule: {
      en: 'Use plain, idiomatic phrasing: action verbs instead of "responsible for" or "duties included", and no literal translations from Korean.',
      ko: '"responsible for"나 "duties included" 대신 행동 동사를 쓰고, 한국어 직역투 없이 쉽고 자연스러운 표현을 사용합니다.' } },
    { id: 'superlatives', source: HARVARD, rule: {
      en: 'Avoid clichés and unsupported superlatives (best, excellent, world-class); show evidence instead.',
      ko: '근거 없는 최상급이나 상투어(best, excellent, world-class)는 피하고 증거로 보여줍니다.' } },
    { id: 'register', source: HARVARD, rule: {
      en: 'Keep the tone professional and factual, matching the expected register of this market.',
      ko: '전문적이고 사실에 기반한 어조를 유지하며 해당 시장이 기대하는 격에 맞춥니다.' } },
    { id: 'employer-context', source: HARVARD, rule: {
      en: 'Briefly describe an unfamiliar employer (what it does, size, sector) so a U.S. reader understands its scope.',
      ko: '생소한 고용주는 사업 내용, 규모, 업종을 짧게 설명해 미국 독자가 규모를 이해하도록 합니다.' } },
  ],
};
