/**
 * Interview prep: interface strings
 * =================================
 *
 * Bilingual labels for the hub and the module pages (the practice page has its own file,
 * practiceUi.ts). The long content (knowledge, answers, cases) is in modules/*.ts.
 * Views pick a language with `pick(bi, lang)` because they are pure and cannot call t().
 */

import type { Bi } from '../../types';

const b = (en: string, ko: string): Bi => ({ en, ko });

export const PREP_UI = {
  /** Navigation label (Prepare group). */
  nav: b('Consulting interviews', '컨설팅 면접'),
  section: b('Interview prep', '면접 준비'),
  home: b('Home', '홈'),
  breadcrumb: b('Breadcrumb', '경로'),
  onThisPage: b('On this page', '이 페이지의 목차'),
  lastChecked: b('Content last checked', '내용 확인 시점'),
  loading: b('Loading…', '불러오는 중…'),
  loadFailed: b('This page could not be loaded. Check your connection and try again.', '페이지를 불러오지 못했습니다. 연결을 확인하고 다시 시도하세요.'),
  notFound: b('That interview-prep page does not exist. Pick one below.', '찾으시는 면접 준비 페이지가 없습니다. 아래에서 선택하세요.'),
  kindFundamentals: b('Fundamentals', '기본기'),
  kindSpecialism: b('Specialism', '전문 분야'),
  englishAnswers: b('Answers are in English because the interview will be.', '실제 면접이 영어로 진행되므로 답안은 영어입니다.'),

  // Hub
  hubTitle: b('Consulting interview prep', '컨설팅 면접 준비'),
  hubLead: b('Case interview fundamentals, eight consulting specialisms and practice tools, written for Korean candidates applying to consulting firms abroad. Free, and your progress stays on your device.',
    '해외 컨설팅 펌에 지원하는 한국인 지원자를 위한 케이스 인터뷰 기본기, 8개 전문 분야, 연습 도구입니다. 무료이며 진행 상황은 내 기기에만 저장됩니다.'),
  fundamentalsH: b('Start here: case interview fundamentals', '먼저 보기: 케이스 인터뷰 기본기'),
  specialismsH: b('Specialisms', '전문 분야'),
  specialismsLead: b('Read the ones your target team works on. Each page has the knowledge, frameworks, worked cases and technical questions.', '지원하는 팀이 다루는 분야를 읽으세요. 각 페이지에 지식, 프레임워크, 풀이 사례, 기술 질문이 있습니다.'),
  practiceH: b('Practice tools', '연습 도구'),
  practiceBody: b('A timer, a mental-maths drill, flashcards from every module and a step-by-step case walk-through.', '타이머, 암산 훈련, 전 모듈 플래시카드, 단계별 케이스 풀이.'),
  practiceCta: b('Open practice tools', '연습 도구 열기'),
  openModule: b('Read', '읽기'),
  howH: b('How to use this section', '이용 방법'),
  how: [
    b('Read the fundamentals first, then the specialism your target team works on.', '기본기를 먼저 읽고, 지원 팀의 전문 분야를 읽으세요.'),
    b('Try every case and question yourself before opening the answer. Answers are collapsed on purpose.', '답을 열기 전에 모든 케이스와 질문을 먼저 직접 풀어 보세요. 답은 일부러 접어 두었습니다.'),
    b('Use the practice page for timed cases, maths drills and flashcards; it remembers what you have done.', '연습 페이지에서 시간제한 케이스, 암산, 플래시카드를 쓰세요. 한 내용은 기억해 둡니다.'),
    b('Say your answers out loud in English. The Korean notes are there to check understanding, not to be recited.', '답은 영어로 소리 내어 말해 보세요. 한국어 설명은 이해 확인용이지 외우는 용도가 아닙니다.'),
  ],

  // Module sections (headings and TOC entries)
  secOverview: b('Overview', '개요'),
  secTests: b('What interviewers test', '면접관이 보는 것'),
  secKnowledge: b('Body of knowledge', '핵심 지식'),
  secFrameworks: b('Frameworks', '프레임워크'),
  secCases: b('Worked cases', '풀이 사례'),
  secQuestions: b('Technical questions', '기술 질문'),
  secMistakes: b('Common mistakes', '흔한 실수'),
  secKorean: b('For Korean candidates', '한국인 지원자를 위한 조언'),
  secGlossary: b('Glossary', '용어집'),
  secMarkets: b('Market notes', '시장별 참고'),
  secSources: b('Sources', '출처'),

  // Frameworks
  howToUse: b('How to use it', '사용 방법'),
  whenNot: b('When not to use it', '쓰지 말아야 할 때'),

  // Cases
  formatCandidate: b('Candidate-led', '지원자 주도'),
  formatInterviewer: b('Interviewer-led', '면접관 주도'),
  minutes: b('min', '분'),
  stage: b('Stage', '단계'),
  interviewer: b('Interviewer', '면접관'),
  candidateAnswer: b('Candidate answer', '지원자 답안'),
  coachNotes: b("Coach's notes", '코치 노트'),
  working: b('Working', '계산 과정'),
  stepThrough: b('Step through', '단계별로 풀기'),
  startTimer: b('Start timer', '타이머 시작'),
  stopTimer: b('Stop timer', '타이머 중지'),
  showAnswer: b('Show answer', '답안 보기'),
  nextStage: b('Next stage', '다음 단계'),
  exitStep: b('Show all stages', '전체 단계 보기'),
  stageOf: b('Stage', '단계'),
  caseDone: b('Case completed. Well done.', '케이스를 완료했습니다. 수고하셨습니다.'),
  oneMinuteLeft: b('One minute left.', '1분 남았습니다.'),
  timeUp: b("Time's up.", '시간이 끝났습니다.'),

  // Questions
  strongIncludes: b('What a strong answer includes', '좋은 답안에 들어갈 것'),
  modelAnswer: b('Model answer', '모범 답안'),
  knewIt: b('I knew this', '알고 있었어요'),
  reviewAgain: b('Review again', '다시 복습'),
  rated: b('Saved to your flashcards.', '플래시카드에 저장했습니다.'),
  ratedReview: b('Added to your review pile.', '복습 목록에 추가했습니다.'),

  // Korean tips
  weak: b('Often said', '흔히 하는 말'),
  strong: b('Stronger', '더 좋은 표현'),

  // Glossary
  term: b('Term', '용어'),
  definition: b('Definition', '정의'),

  // Sources
  checked: b('checked', '확인'),
  supports: b('Supports', '근거 내용'),

  // Footer links on a module page
  backToHub: b('← All interview prep', '← 면접 준비 전체'),
  toPractice: b('Practice tools', '연습 도구'),
  toBuilder: b('Build your CV', 'CV 만들기'),

  // Markets
  markets: { uk: b('United Kingdom', '영국'), us: b('United States', '미국'), ca: b('Canada', '캐나다'), au: b('Australia', '호주'), nz: b('New Zealand', '뉴질랜드') },
  levels: { consultant: b('Consultant', '컨설턴트'), 'senior-consultant': b('Senior consultant', '시니어 컨설턴트'), manager: b('Manager (stretch)', '매니저(심화)') },
  stageKinds: {
    prompt: b('Prompt', '문제 제시'), clarify: b('Clarify', '확인 질문'), structure: b('Structure', '구조화'), analysis: b('Analysis', '분석'),
    maths: b('Maths', '계산'), exhibit: b('Exhibit', '차트'), brainstorm: b('Brainstorm', '아이디어 발상'), synthesis: b('Synthesis', '종합'),
  },

  // Search / social
  hubSeoTitle: b('Consulting interview prep for Korean candidates', '한국인을 위한 컨설팅 면접 준비'),
  hubSeoDescription: b('Case interview fundamentals, eight consulting specialisms, worked cases and practice tools for Korean candidates. Free, with no account.',
    '케이스 인터뷰 기본기, 8개 컨설팅 전문 분야, 풀이 사례, 연습 도구. 한국인 지원자를 위한 무료 면접 준비, 계정 불필요.'),
  practiceSeoTitle: b('Consulting interview practice tools', '컨설팅 면접 연습 도구'),
  practiceSeoDescription: b('A case timer, mental-maths drill, flashcards and a step-by-step case walk-through for consulting interviews. Progress stays on your device.',
    '컨설팅 면접용 케이스 타이머, 암산 훈련, 플래시카드, 단계별 케이스 풀이. 진행 상황은 내 기기에만 저장됩니다.'),
  practiceName: b('Practice', '연습'),
} as const;

/** Pick a language for a bilingual string, falling back to English if the Korean is empty. */
export const pick = (bi: Bi, lang: 'en' | 'ko'): string => bi[lang] || bi.en;
