/**
 * Published CV guidance for Australia, with sources.
 *
 * Every rule the app enforces for this country should trace back to one of these sources
 * (government careers services, universities, recognised recruiters). The About page and
 * the lint panel link to them so people can read the original advice. lastChecked is the date
 * the link and its content were last reviewed.
 */
import type { CountryStandards } from '../../types';
const SRC = (publisher: string, title: string, url: string) => ({ publisher, title, url, lastChecked: '2026-12-11', verified: false });

const SEEK = SRC('SEEK Career Advice (Australia)', 'How to write a resume', 'https://www.seek.com.au/career-advice/article/how-to-write-a-resume');
const YC = SRC('Your Career (Australian Government)', 'Resumes and cover letters', 'https://www.yourcareer.gov.au/');
const HAYS = SRC('Hays Australia', 'Career advice: resume tips', 'https://www.hays.com.au/career-advice');
const UNSW = SRC('UNSW Careers', 'Resume guide', 'https://www.student.unsw.edu.au/careers/resume');

export const auStandards: CountryStandards = {
  country: 'au',
  currency: { code: 'AUD', symbol: 'A$', krwPerUnit: 900 },
  register: {
    summary: {
      en: 'Understated, direct and factual. Australian recruiters favour plain language, concrete results and a modest tone over self-promotion; let the numbers carry the claim.',
      ko: '절제되고 직설적이며 사실 중심입니다. 호주 채용 담당자는 자기 홍보보다 평이한 표현, 구체적 성과, 겸손한 어조를 선호하므로 수치가 주장을 대신하게 하세요.',
    },
    avoid: ['passionate', 'rockstar', 'guru', 'ninja', 'synergy', 'go-getter', 'thought leader', 'world-class', 'best-in-class', 'visionary', 'dynamic', 'results-driven', 'team player', 'hard-working', 'hardworking', 'challenging role', 'self-starter'],
  },
  rules: [
    { id: 'title-market', rule: { en: 'Use the job title Australian employers advertise for the role, and keep it truthful; do not upgrade a title to sound more senior.', ko: '호주 기업이 실제로 공고에 쓰는 직함을 사용하되 사실대로 적고, 더 높아 보이도록 직함을 부풀리지 마세요.' }, source: SEEK },
    { id: 'no-english-skill', rule: { en: 'Do not list English as a skill or give a fluency level; the CV itself demonstrates it. Mention languages only when they are relevant to the role.', ko: '영어를 기술이나 유창성 수준으로 적지 마세요. CV 자체가 증거입니다. 언어는 직무와 관련 있을 때만 언급하세요.' }, source: HAYS },
    { id: 'test-only-if-required', rule: { en: 'Include IELTS or other English test results only if the employer or visa pathway asks for them.', ko: 'IELTS 등 영어 시험 점수는 고용주나 비자 요건에서 요구할 때만 기재하세요.' }, source: YC },
    { id: 'gpa-context', rule: { en: 'Show qualifications with institution, degree and years; give overseas grades with their scale (e.g. 3.9/4.5) rather than inventing an Australian grade or honours class.', ko: '기관, 학위, 연도를 적고, 해외 학점은 척도(예: 3.9/4.5)와 함께 표기하며 호주식 등급이나 honours를 임의로 만들지 마세요.' }, source: UNSW },
    { id: 'interests', rule: { en: 'Interests are optional; include one or two only if they signal something concrete, such as volunteering, leadership or a relevant skill.', ko: '관심사는 선택 사항이며, 봉사, 리더십, 관련 기술처럼 구체적인 점을 보여줄 때만 한두 개 넣으세요.' }, source: SEEK },
    { id: 'currency', rule: { en: 'Express budgets, revenue and savings in Australian dollars (A$), with a brief conversion when the original figure is in won.', ko: '예산, 매출, 절감액은 호주 달러(A$)로 표기하고, 원화 수치는 간단한 환산을 덧붙이세요.' }, source: HAYS },
    { id: 'employer-context', rule: { en: 'Add a short descriptor for employers Australian readers may not know, such as industry, size or market position, in a few words.', ko: '호주 독자에게 낯선 회사는 업종, 규모, 시장 지위를 몇 단어로 간단히 덧붙이세요.' }, source: SEEK },
    { id: 'name-contact', rule: { en: 'Give your name, mobile with international format (+82), email and suburb or city and country only; omit full street address, photo, age and marital status.', ko: '이름, 국제 형식(+82) 휴대전화, 이메일, 도시와 국가만 적고, 상세 주소, 사진, 나이, 결혼 여부는 생략하세요.' }, source: YC },
    { id: 'tense', rule: { en: 'Use the past tense for previous roles and the present tense for the current role.', ko: '이전 직무는 과거형, 현재 직무는 현재형으로 쓰세요.' }, source: UNSW },
    { id: 'spelling', rule: { en: 'Use Australian spelling (organisation, analyse, programme only where customary, centre) consistently.', ko: '호주식 철자(organisation, analyse, centre 등)를 일관되게 사용하세요.' }, source: SEEK },
    { id: 'date-format', rule: { en: 'Use one consistent date format, typically month and year (e.g. Mar 2021 - Jun 2024), most recent first.', ko: '날짜는 월과 연도(예: Mar 2021 - Jun 2024)로 일관되게 쓰고 최신순으로 배열하세요.' }, source: HAYS },
    { id: 'bullet-punctuation', rule: { en: 'Keep bullet punctuation consistent throughout: either all with full stops or none.', ko: '불릿 문장부호는 전체에서 일관되게, 모두 마침표를 쓰거나 모두 쓰지 않으세요.' }, source: UNSW },
    { id: 'konglish', rule: { en: 'Use plain, idiomatic phrasing: replace "responsible for" or "duties included" with action verbs that show what you did and achieved.', ko: '"responsible for"나 "duties included" 대신, 무엇을 했고 어떤 성과를 냈는지 보여주는 동사를 써서 평이하고 자연스러운 표현을 사용하세요.' }, source: UNSW },
    { id: 'superlatives', rule: { en: 'Avoid clichés and unsupported superlatives (best, top, excellent); show evidence of the result instead.', ko: '진부한 표현과 근거 없는 최상급(best, top, excellent)은 피하고 결과의 증거를 보여주세요.' }, source: SEEK },
    { id: 'register', rule: { en: 'Write in a plain, factual and modest tone; avoid hype and let achievements speak.', ko: '평이하고 사실적이며 겸손한 어조로 쓰고, 과장 없이 성과가 말하게 하세요.' }, source: SEEK },
    { id: 'strong-verbs', rule: { en: 'Begin each bullet with a strong action verb (led, delivered, reduced) rather than a passive or generic phrase.', ko: '각 불릿은 수동적이거나 일반적인 표현 대신 led, delivered, reduced 같은 강한 동사로 시작하세요.' }, source: UNSW },
    { id: 'quantify', rule: { en: 'Show scope and measurable results, such as team size, budget, volume or percentage improvement.', ko: '팀 규모, 예산, 물량, 개선율 등 범위와 측정 가능한 성과를 제시하세요.' }, source: SEEK },
    { id: 'over-claiming', rule: { en: 'Claims must be credible and verifiable, as Australian employers routinely check references and qualifications.', ko: '호주 기업은 추천인과 학력을 확인하므로, 모든 주장은 믿을 수 있고 검증 가능해야 합니다.' }, source: HAYS },
  ],
};
