/**
 * Published CV guidance for the United Kingdom, with sources.
 *
 * Every rule the app enforces for this country should trace back to one of these sources
 * (government careers services, universities, recognised recruiters). The About page and
 * the lint panel link to them so people can read the original advice. lastChecked is the date
 * the link and its content were last reviewed.
 */
import type { CountryStandards } from '../../types';
const SRC = (publisher: string, title: string, url: string) => ({ publisher, title, url, lastChecked: '2026-12-11', verified: false });
const PROSPECTS = SRC('Prospects (Jisc)', 'What to include in your CV', 'https://www.prospects.ac.uk/careers-advice/cvs-and-cover-letters/what-to-include-in-your-cv');
const PROSPECTS_HOW = SRC('Prospects (Jisc)', 'How to write a CV', 'https://www.prospects.ac.uk/careers-advice/cvs-and-cover-letters/how-to-write-a-cv');
const NCS = SRC('National Careers Service', 'Writing a CV: sections and examples', 'https://nationalcareers.service.gov.uk/careers-advice/cv-sections-and-examples');

export const ukStandards: CountryStandards = {
  country: 'uk',
  currency: { code: 'GBP', symbol: '£', krwPerUnit: 1850 },
  register: {
    summary: {
      en: 'Understated, precise and factual. Let results and scope speak; avoid hype, self-praise and American-style superlatives.',
      ko: '절제되고 정확하며 사실 중심의 어조입니다. 과장이나 자기 칭찬 없이 성과와 업무 범위로 말하게 하세요.',
    },
    avoid: ['passionate', 'rockstar', 'guru', 'ninja', 'synergy', 'go-getter', 'thought leader', 'world-class', 'best-in-class', 'results-driven', 'dynamic', 'think outside the box', 'team player', 'hard-working', 'hardworking', 'challenging role', 'self-starter'],
  },
  rules: [
    { id: 'title-market', source: NCS, rule: {
      en: 'Use the job title as it is commonly advertised in the UK market, as held; do not inflate it or invent a grander equivalent.',
      ko: '영국 시장에서 통용되는 직함을 실제 직위 그대로 쓰고, 더 높은 직함으로 부풀리거나 새로 만들지 않습니다.' } },
    { id: 'gpa-context', source: PROSPECTS, rule: {
      en: 'UK degrees are shown as the classification awarded (First, 2:1, 2:2). Overseas grades are given with their scale and context (e.g. 4.0/4.5), never converted into an invented classification.',
      ko: '영국 학위는 수여된 등급(First, 2:1, 2:2)으로 적습니다. 해외 성적은 만점 기준 등 맥락과 함께 그대로 적고, 임의로 영국식 등급으로 환산하지 않습니다.' } },
    { id: 'interests', source: PROSPECTS, rule: {
      en: 'Include interests only if they signal something concrete (a role held, a result, a transferable skill); otherwise leave the section out.',
      ko: '구체적인 역량(맡은 역할, 성과, 전이 가능한 기술)을 보여줄 때만 관심사를 넣고, 그렇지 않으면 항목을 생략합니다.' } },
    { id: 'name-contact', source: NCS, rule: {
      en: 'Give your name, email, an international-format phone number and town/city and country only; no full street address, photo, age or marital status.',
      ko: '이름, 이메일, 국제 형식 전화번호, 도시와 국가만 적습니다. 상세 주소, 사진, 나이, 결혼 여부는 쓰지 않습니다.' } },
    { id: 'spelling', source: PROSPECTS_HOW, rule: {
      en: 'Use British spelling throughout (organised, programme, analyse, centre) and proofread carefully.',
      ko: '영국식 철자(organised, programme, analyse, centre)를 일관되게 사용하고 꼼꼼히 교정합니다.' } },
    { id: 'tense', source: PROSPECTS_HOW, rule: {
      en: 'Use the past tense for previous roles and the present tense for the current role.',
      ko: '이전 직무는 과거형, 현재 직무는 현재형으로 씁니다.' } },
    { id: 'date-format', source: NCS, rule: {
      en: 'List experience in reverse chronological order with dates in one consistent month-year format.',
      ko: '경력은 최신순으로 나열하고 날짜는 하나의 일관된 월-연도 형식으로 적습니다.' } },
    { id: 'strong-verbs', source: PROSPECTS_HOW, rule: {
      en: 'Start bullets with strong action verbs (led, delivered, reduced, designed) rather than "responsible for".',
      ko: '"responsible for" 대신 led, delivered, reduced, designed 같은 강한 동사로 문장을 시작합니다.' } },
    { id: 'quantify', source: PROSPECTS, rule: {
      en: 'Back achievements with scope and measurable outcomes (budget, team size, percentages, time saved).',
      ko: '예산, 팀 규모, 비율, 절감 시간 등 범위와 측정 가능한 성과로 업적을 뒷받침합니다.' } },
    { id: 'over-claiming', source: PROSPECTS, rule: {
      en: 'Every claim must be accurate and verifiable; employers check, and exaggeration is easily exposed at interview.',
      ko: '모든 주장은 정확하고 검증 가능해야 합니다. 채용 측은 확인하며 과장은 면접에서 쉽게 드러납니다.' } },
    { id: 'konglish', source: PROSPECTS_HOW, rule: {
      en: 'Use plain, idiomatic phrasing: action verbs instead of "responsible for" or "duties included", and no literal translations from Korean.',
      ko: '"responsible for"나 "duties included" 대신 행동 동사를 쓰고, 한국어 직역투 없이 쉽고 자연스러운 표현을 사용합니다.' } },
    { id: 'superlatives', source: PROSPECTS_HOW, rule: {
      en: 'Avoid clichés and unsupported superlatives (best, excellent, world-class); show evidence instead.',
      ko: '근거 없는 최상급이나 상투어(best, excellent, world-class)는 피하고 증거로 보여줍니다.' } },
    { id: 'register', source: PROSPECTS_HOW, rule: {
      en: 'Keep the tone professional and factual, matching the expected register of this market.',
      ko: '전문적이고 사실에 기반한 어조를 유지하며 해당 시장이 기대하는 격에 맞춥니다.' } },
    { id: 'bullet-punctuation', source: PROSPECTS_HOW, rule: {
      en: 'Keep bullet punctuation consistent throughout: either full stops on every bullet or on none.',
      ko: '글머리 기호 문장의 마침표를 모두 쓰거나 모두 생략하는 식으로 일관되게 유지합니다.' } },
  ],
};
