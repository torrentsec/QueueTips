/**
 * Published CV guidance for New Zealand, with sources.
 *
 * Every rule the app enforces for this country should trace back to one of these sources
 * (government careers services, universities, recognised recruiters). The About page and
 * the lint panel link to them so people can read the original advice. lastChecked is the date
 * the link and its content were last reviewed.
 */
import type { CountryStandards } from '../../types';
const SRC = (publisher: string, title: string, url: string) => ({ publisher, title, url, lastChecked: '2026-12-11', verified: false });

const CGN = SRC('Careers NZ (Tahatū, New Zealand Government)', 'CVs and cover letters', 'https://www.careers.govt.nz/job-hunting/cvs-and-cover-letters/');
const HAYS = SRC('Hays New Zealand', 'Career advice: CV tips', 'https://www.hays.co.nz/career-advice');
const UOA = SRC('University of Auckland Careers', 'CVs and cover letters', 'https://www.auckland.ac.nz/en/students/careers-employability.html');

export const nzStandards: CountryStandards = {
  country: 'nz',
  currency: { code: 'NZD', symbol: 'NZ$', krwPerUnit: 820 },
  register: {
    summary: {
      en: 'Modest, honest and plain-spoken. New Zealand employers value humility, teamwork and clear facts over self-promotion; keep claims measured and specific.',
      ko: '겸손하고 정직하며 담백합니다. 뉴질랜드 고용주는 자기 홍보보다 겸손, 팀워크, 명확한 사실을 중시하므로 주장은 절제하고 구체적으로 쓰세요.',
    },
    avoid: ['passionate', 'rockstar', 'guru', 'ninja', 'synergy', 'go-getter', 'thought leader', 'world-class', 'best-in-class', 'visionary', 'dynamic', 'results-driven', 'self-starter', 'hard-working', 'hardworking', 'team player', 'challenging role'],
  },
  rules: [
    { id: 'title-market', rule: { en: 'Use job titles New Zealand employers recognise and keep them accurate; do not inflate seniority.', ko: '뉴질랜드 고용주가 알아보는 직함을 정확하게 쓰고 직급을 부풀리지 마세요.' }, source: CGN },
    { id: 'no-english-skill', rule: { en: 'Do not list English as a skill; the CV itself shows your command. List other languages only if relevant to the job.', ko: '영어를 기술로 적지 마세요. CV가 곧 증거입니다. 다른 언어는 직무와 관련될 때만 적으세요.' }, source: HAYS },
    { id: 'test-only-if-required', rule: { en: 'Show IELTS or similar results only if the employer or visa requirements ask for them.', ko: 'IELTS 등 시험 점수는 고용주나 비자 요건에서 요구할 때만 보여주세요.' }, source: CGN },
    { id: 'gpa-context', rule: { en: 'List qualifications with institution, name and year; for overseas grades give the original scale and brief context rather than converting to a New Zealand grade.', ko: '기관, 학위명, 연도를 적고, 해외 학점은 뉴질랜드 등급으로 환산하지 말고 원래 척도와 간단한 설명을 함께 적으세요.' }, source: UOA },
    { id: 'interests', rule: { en: 'Include interests only briefly and only if they show something relevant, such as community involvement, teamwork or leadership.', ko: '관심사는 지역사회 활동, 팀워크, 리더십처럼 관련된 점을 보여줄 때만 짧게 넣으세요.' }, source: CGN },
    { id: 'currency', rule: { en: 'State financial figures in New Zealand dollars (NZ$), adding a short conversion where the original was in won.', ko: '금액은 뉴질랜드 달러(NZ$)로 표기하고, 원화 수치는 짧은 환산을 덧붙이세요.' }, source: HAYS },
    { id: 'employer-context', rule: { en: 'Briefly describe employers New Zealand readers will not know, in a few words on sector and size.', ko: '뉴질랜드 독자에게 낯선 회사는 업종과 규모를 몇 단어로 간단히 설명하세요.' }, source: CGN },
    { id: 'name-contact', rule: { en: 'Provide name, phone in international format, email and city and country only; leave out full address, photo, age and marital status.', ko: '이름, 국제 형식 전화번호, 이메일, 도시와 국가만 적고, 상세 주소, 사진, 나이, 결혼 여부는 빼세요.' }, source: CGN },
    { id: 'tense', rule: { en: 'Use the past tense for previous roles and the present tense for the current role.', ko: '이전 직무는 과거형, 현재 직무는 현재형으로 쓰세요.' }, source: UOA },
    { id: 'spelling', rule: { en: 'Use New Zealand English spelling, which follows British conventions (organisation, analyse, centre).', ko: '영국식 규칙을 따르는 뉴질랜드 영어 철자(organisation, analyse, centre)를 사용하세요.' }, source: CGN },
    { id: 'date-format', rule: { en: 'Use one consistent date format, usually month and year, with the most recent role first.', ko: '날짜는 보통 월과 연도로 일관되게 쓰고 최신 경력을 먼저 두세요.' }, source: HAYS },
    { id: 'bullet-punctuation', rule: { en: 'Keep bullet punctuation consistent: all with full stops or none.', ko: '불릿 문장부호는 모두 마침표를 쓰거나 모두 쓰지 않는 식으로 일관되게 하세요.' }, source: UOA },
    { id: 'konglish', rule: { en: 'Use plain, idiomatic phrasing: replace "responsible for" or "duties included" with action verbs that show what you did and achieved.', ko: '"responsible for"나 "duties included" 대신, 무엇을 했고 어떤 성과를 냈는지 보여주는 동사를 써서 평이하고 자연스러운 표현을 사용하세요.' }, source: UOA },
    { id: 'superlatives', rule: { en: 'Avoid clichés and unsupported superlatives (best, top, excellent); show evidence of the result instead.', ko: '진부한 표현과 근거 없는 최상급(best, top, excellent)은 피하고 결과의 증거를 보여주세요.' }, source: CGN },
    { id: 'register', rule: { en: 'Keep the tone modest, factual and plain; New Zealand readers distrust boasting.', ko: '어조는 겸손하고 사실적이며 평이하게 유지하세요. 뉴질랜드 독자는 자랑을 불신합니다.' }, source: CGN },
    { id: 'strong-verbs', rule: { en: 'Start bullets with clear action verbs and describe what you personally did.', ko: '불릿은 명확한 행동 동사로 시작하고 본인이 직접 한 일을 설명하세요.' }, source: UOA },
    { id: 'quantify', rule: { en: 'Back up achievements with numbers such as team size, budget, time saved or growth.', ko: '팀 규모, 예산, 절감 시간, 성장률 같은 수치로 성과를 뒷받침하세요.' }, source: CGN },
    { id: 'over-claiming', rule: { en: 'Keep every claim honest and checkable; New Zealand employers commonly contact referees and verify qualifications.', ko: '뉴질랜드 고용주는 추천인에게 연락하고 학력을 확인하므로 모든 주장은 정직하고 확인 가능해야 합니다.' }, source: HAYS },
  ],
};
