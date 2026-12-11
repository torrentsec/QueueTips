/**
 * Copy for the home page (#/): headline, introduction and the feature cards.
 */
import type { LandingContent } from '../types';

export const LANDING: LandingContent = {
  title: {
    en: 'Write a UK-style CV, step by step',
    ko: '영국식 CV, 차근차근 써 보세요',
  },
  intro: {
    en: 'A Korean 이력서 and a UK CV look similar but follow very different rules. QueueTips shows you the differences, helps you build a clean two-page CV, and gives you AI prompts and a checker to polish it.',
    ko: '한국 이력서와 영국 CV는 비슷해 보여도 규칙이 많이 달라요. QueueTips에서 차이점을 확인하고, 두 페이지짜리 깔끔한 CV를 만들고, AI 프롬프트와 체크 도구로 다듬어 보세요.',
  },
  diffs: [
    {
      korean: { en: 'Photo included (증명사진)', ko: '증명사진을 붙인다' },
      uk: { en: 'No photo. Employers avoid it to prevent bias.', ko: '사진 없음. 편견 방지를 위해 영국 회사는 사진을 원하지 않아요.' },
    },
    {
      korean: { en: 'Date of birth, age, 주민등록번호', ko: '생년월일, 나이, 주민등록번호 기재' },
      uk: { en: 'No DOB or age. Age discrimination is illegal in the UK.', ko: '생년월일·나이 없음. 영국에서는 나이 차별이 불법이에요.' },
    },
    {
      korean: { en: 'Family, marital status, hometown', ko: '가족관계, 결혼 여부, 본적/출신지 기재' },
      uk: { en: 'Leave all of it out. It is irrelevant and can bias the reader.', ko: '모두 빼세요. 업무와 무관하고 편견을 줄 수 있어요.' },
    },
    {
      korean: { en: 'Gender and military service listed', ko: '성별, 병역 사항 기재' },
      uk: { en: 'Omit both. Explain any gap in a single neutral line only if needed.', ko: '둘 다 생략. 공백이 신경 쓰이면 중립적인 한 줄로만 설명하세요.' },
    },
    {
      korean: { en: 'GPA (4.5 scale) and TOEIC score up front', ko: '학점(4.5 만점)과 토익 점수를 앞세운다' },
      uk: { en: 'Give degree classification or context; show English through your work. TOEIC is rarely the headline.', ko: '학점 대신 학위 등급·맥락을 쓰고, 영어는 실제 경험으로 보여 주세요. 토익은 크게 내세우지 않아요.' },
    },
    {
      korean: { en: 'Lists of duties (담당 업무)', ko: '담당 업무를 나열한다' },
      uk: { en: 'Achievement bullets: action verb, what you did, measurable result.', ko: '성과 중심 불릿: 동사로 시작, 한 일, 숫자로 된 결과.' },
    },
    {
      korean: { en: 'Length is flexible, often long', ko: '분량이 자유롭고 긴 편' },
      uk: { en: 'Two pages maximum, A4, one clear layout.', ko: 'A4 최대 2페이지, 깔끔한 한 가지 레이아웃.' },
    },
    {
      korean: { en: 'Self-introduction (자기소개서) separate and long', ko: '자기소개서가 따로 있고 길다' },
      uk: { en: 'A 3 to 4 line personal profile at the top, tailored to the job.', ko: 'CV 맨 위에 3~4줄 프로필(Personal Profile)을 직무에 맞춰 쓰세요.' },
    },
    {
      korean: { en: 'Visa status usually not mentioned', ko: '비자 상태는 보통 쓰지 않는다' },
      uk: { en: 'State your right to work in the UK (e.g. visa type and end date).', ko: '영국 근무 자격(비자 종류·만료일 등)을 한 줄로 밝히세요.' },
    },
  ],
};
