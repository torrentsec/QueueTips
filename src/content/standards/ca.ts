/**
 * Published CV guidance for Canada, with sources.
 *
 * Every rule the app enforces for this country should trace back to one of these sources
 * (government careers services, universities, recognised recruiters). The About page and
 * the lint panel link to them so people can read the original advice. lastChecked is the date
 * the link and its content were last reviewed.
 */
import type { CountryStandards } from '../../types';
const SRC = (publisher: string, title: string, url: string) => ({ publisher, title, url, lastChecked: '2026-12-11', verified: false });
const JOBBANK = SRC('Job Bank (Government of Canada)', 'Write a good resume', 'https://www.jobbank.gc.ca/findajob/resources/write-good-resume');
const UBC = SRC('University of British Columbia Centre for Career Design', 'Resumes and cover letters', 'https://students.ubc.ca/career/career-resources/resumes-cover-letters');

export const caStandards: CountryStandards = {
  country: 'ca',
  currency: { code: 'CAD', symbol: 'C$', krwPerUnit: 1000 },
  register: {
    summary: {
      en: 'Professional, clear and moderately confident: results-focused like the US but less brash. Concrete achievements, courteous tone.',
      ko: '전문적이고 명확하며 적당히 자신감 있는 어조입니다. 미국처럼 성과 중심이되 덜 공격적이며, 구체적 성과를 정중하게 서술합니다.',
    },
    avoid: ['rockstar', 'guru', 'ninja', 'synergy', 'go-getter', 'thought leader', 'helped to', 'assisted with', 'tried to', 'was involved in', 'responsible for', 'duties included', 'passionate', 'team player', 'hardworking', 'hard-working', 'challenging role', 'self-starter'],
  },
  rules: [
    { id: 'title-market', source: JOBBANK, rule: {
      en: 'Use job titles as employers in Canada commonly advertise them, matching your actual role.',
      ko: '캐나다 고용주가 흔히 쓰는 직함을 실제 역할에 맞게 사용합니다.' } },
    { id: 'gpa-context', source: UBC, rule: {
      en: 'Include grades only if strong or requested, stating the scale; give overseas grades on their original scale.',
      ko: '성적은 우수하거나 요청받았을 때만 만점 기준과 함께 적고, 해외 성적은 원래 기준 그대로 표기합니다.' } },
    { id: 'name-contact', source: JOBBANK, rule: {
      en: 'List name, phone, email and city and province or country; do not include a photo, age, marital status or full address.',
      ko: '이름, 전화번호, 이메일, 도시와 주(또는 국가)만 적고 사진, 나이, 결혼 여부, 상세 주소는 넣지 않습니다.' } },
    { id: 'spelling', source: JOBBANK, rule: {
      en: 'Use Canadian spelling (colour, centre, organize, analyze) consistently.',
      ko: '캐나다식 철자(colour, centre, organize, analyze)를 일관되게 사용합니다.' } },
    { id: 'tense', source: UBC, rule: {
      en: 'Use the past tense for previous roles and the present tense for the current role.',
      ko: '이전 직무는 과거형, 현재 직무는 현재형으로 씁니다.' } },
    { id: 'date-format', source: JOBBANK, rule: {
      en: 'Order experience from most recent and use one consistent month-year date format.',
      ko: '경력은 최신순으로 쓰고 날짜는 하나의 일관된 월-연도 형식으로 통일합니다.' } },
    { id: 'strong-verbs', source: UBC, rule: {
      en: 'Start each bullet with a strong action verb rather than passive wording.',
      ko: '수동적 표현 대신 강한 동사로 각 문장을 시작합니다.' } },
    { id: 'quantify', source: UBC, rule: {
      en: 'Describe accomplishments with scope and measurable results rather than listing duties.',
      ko: '업무 나열 대신 범위와 측정 가능한 성과로 업적을 설명합니다.' } },
    { id: 'over-claiming', source: JOBBANK, rule: {
      en: 'Keep every statement honest and verifiable; employers check references and credentials.',
      ko: '모든 서술은 정직하고 검증 가능해야 합니다. 고용주는 추천인과 자격을 확인합니다.' } },
    { id: 'konglish', source: UBC, rule: {
      en: 'Use plain, idiomatic phrasing: action verbs instead of "responsible for" or "duties included", and no literal translations from Korean.',
      ko: '"responsible for"나 "duties included" 대신 행동 동사를 쓰고, 한국어 직역투 없이 쉽고 자연스러운 표현을 사용합니다.' } },
    { id: 'superlatives', source: UBC, rule: {
      en: 'Avoid clichés and unsupported superlatives (best, excellent, world-class); show evidence instead.',
      ko: '근거 없는 최상급이나 상투어(best, excellent, world-class)는 피하고 증거로 보여줍니다.' } },
    { id: 'register', source: UBC, rule: {
      en: 'Keep the tone professional and factual, matching the expected register of this market.',
      ko: '전문적이고 사실에 기반한 어조를 유지하며 해당 시장이 기대하는 격에 맞춥니다.' } },
    { id: 'bullet-punctuation', source: UBC, rule: {
      en: 'Keep bullet punctuation consistent throughout: either full stops on every bullet or on none.',
      ko: '글머리 기호 문장의 마침표를 모두 쓰거나 모두 생략하는 식으로 일관되게 유지합니다.' } },
  ],
};
