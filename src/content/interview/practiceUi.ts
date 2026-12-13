/**
 * Interview prep: practice page text
 * ==================================
 *
 * Every interface string of the practice page (timer, mental-maths drill, flashcards, case
 * step-through), in English and Korean. Strings with {n}-style holes are filled by the page.
 */

import type { Bi } from '../../types';

const b = (en: string, ko: string): Bi => ({ en, ko });

export const PRACTICE_UI = {
  title: b('Practice tools', '연습 도구'),
  lead: b('Four short tools for the parts of a case interview you can drill alone: pacing, quick maths, technical questions and full cases. Progress is saved in this browser only.',
    '혼자서 연습할 수 있는 네 가지 도구입니다: 시간 관리, 암산, 기술 질문, 전체 케이스. 진행 상황은 이 브라우저에만 저장됩니다.'),
  needsJs: b('The practice tools need JavaScript. Turn it on in your browser and reload this page.', '연습 도구는 JavaScript가 필요합니다. 브라우저에서 JavaScript를 켠 뒤 새로고침하세요.'),
  panelsLabel: b('Practice tools', '연습 도구'),
  loading: b('Loading practice material…', '연습 자료를 불러오는 중…'),
  loadError: b('Could not load the practice material. Check your connection and reload the page.', '연습 자료를 불러오지 못했습니다. 연결을 확인하고 새로고침하세요.'),
  tabs: { timer: b('Timer', '타이머'), drill: b('Mental maths', '암산'), cards: b('Flashcards', '플래시카드'), cases: b('Practise a case', '케이스 연습') },

  timer: {
    h: b('Timer', '타이머'),
    p: b('Practise answering to time. Choose a length, start, and it keeps running if you switch to another tool.', '시간을 재며 답변을 연습하세요. 시간을 고르고 시작하면 다른 도구로 옮겨도 계속 흐릅니다.'),
    presets: b('Length', '시간'),
    min: b('{n} min', '{n}분'),
    start: b('Start', '시작'), pause: b('Pause', '일시정지'), resume: b('Resume', '계속'), reset: b('Reset', '초기화'),
    oneLeft: b('One minute left.', '1분 남았습니다.'),
    done: b('Time is up.', '시간이 끝났습니다.'),
    remaining: b('Time remaining', '남은 시간'),
  },

  drill: {
    h: b('Mental-maths drill', '암산 훈련'),
    p: b('Ten questions on the sums that come up in cases. Type an answer such as 36m, £1.2bn, 12% or 0.12. Answers within 2% count where the sum is not exact.',
      '케이스에 자주 나오는 계산 10문제입니다. 36m, £1.2bn, 12%, 0.12 같은 형식으로 입력하세요. 딱 떨어지지 않는 계산은 ±2% 이내면 정답입니다.'),
    best: b('Best score: {n} / 10', '최고 점수: {n} / 10'),
    noBest: b('No score yet', '아직 점수 없음'),
    startRound: b('Start a round', '라운드 시작'),
    question: b('Question {i} of {n}', '{n}문제 중 {i}번'),
    answerLabel: b('Your answer', '답'),
    hint: b('Units allowed: k, m, bn, £ and %.', '사용 가능한 단위: k, m, bn, £, %.'),
    check: b('Check', '확인'),
    skip: b('Skip', '건너뛰기'),
    next: b('Next question', '다음 문제'),
    finish: b('See my score', '점수 보기'),
    correct: b('Correct.', '정답입니다.'),
    wrong: b('Not quite. The answer is {a}.', '아쉽습니다. 정답은 {a}입니다.'),
    skipped: b('Skipped. The answer is {a}.', '건너뛰었습니다. 정답은 {a}입니다.'),
    unreadable: b('That is not a number I can read. Try 36m, 1.2bn, 12% or 0.12.', '읽을 수 없는 숫자입니다. 36m, 1.2bn, 12%, 0.12처럼 입력하세요.'),
    working: b('Working', '풀이'),
    result: b('You scored {s} out of {n}.', '{n}문제 중 {s}문제를 맞혔습니다.'),
    newBest: b('A new best score!', '최고 점수를 갱신했습니다!'),
    again: b('Another round', '한 번 더'),
  },

  cards: {
    h: b('Flashcards', '플래시카드'),
    p: b('Every technical question in the modules. Read the question, say your answer aloud, then reveal the model answer and mark whether you knew it. Cards you miss come back more often.',
      '모든 모듈의 기술 질문입니다. 질문을 읽고 소리 내어 답한 뒤 모범 답안을 확인하고 알았는지 표시하세요. 틀린 카드는 더 자주 나옵니다.'),
    module: b('Module', '모듈'), level: b('Level', '직급'),
    all: b('All', '전체'),
    levels: { consultant: b('Consultant', '컨설턴트'), 'senior-consultant': b('Senior consultant', '시니어 컨설턴트'), manager: b('Manager (stretch)', '매니저 (심화)') },
    count: b('{n} cards', '카드 {n}장'),
    none: b('No cards match these filters.', '조건에 맞는 카드가 없습니다.'),
    reveal: b('Show answer', '답 보기'),
    knew: b('I knew it', '알고 있었어요'),
    again: b('Review again', '다시 볼래요'),
    boxLabel: b('Cards in each box (box 1 is the weakest)', '상자별 카드 수 (1번이 가장 약함)'),
    box: b('Box {n}', '상자 {n}'),
    thisBox: b('This card is in box {n}.', '이 카드는 상자 {n}에 있습니다.'),
    strong: b('A strong answer includes', '좋은 답변에 포함되는 것'),
    ko: b('Korean question', '한국어 질문'),
    summaryKo: b('Korean summary', '한국어 요약'),
    rated: b('Saved. Next card.', '저장했습니다. 다음 카드입니다.'),
  },

  cases: {
    h: b('Practise a case', '케이스 연습'),
    p: b('Pick a worked case and step through it. At each step read what the interviewer says, answer out loud, then reveal the model answer to compare.',
      '풀이가 있는 케이스를 골라 단계별로 진행하세요. 각 단계에서 면접관의 말을 읽고 소리 내어 답한 뒤 모범 답안과 비교하세요.'),
    module: b('Module', '모듈'), pick: b('Case', '케이스'),
    start: b('Start the case', '케이스 시작'),
    done: b('done', '완료'),
    minutes: b('about {n} min', '약 {n}분'),
    formats: { 'candidate-led': b('Candidate-led', '지원자 주도형'), 'interviewer-led': b('Interviewer-led', '면접관 주도형') },
    step: b('Step {i} of {n}', '{n}단계 중 {i}단계'),
    interviewer: b('The interviewer', '면접관'),
    thinkFirst: b('Answer out loud first, then compare.', '먼저 소리 내어 답한 뒤 비교하세요.'),
    reveal: b('Show model answer', '모범 답안 보기'),
    candidate: b('A strong answer', '좋은 답변'),
    notes: b('Coach notes', '코치 노트'),
    working: b('Working', '계산 과정'),
    prev: b('Previous step', '이전 단계'), next: b('Next step', '다음 단계'),
    finish: b('Finish the case', '케이스 마치기'),
    finished: b('Case finished and saved as done.', '케이스를 마치고 완료로 저장했습니다.'),
    another: b('Choose another case', '다른 케이스 고르기'),
    summaryKo: b('Korean summary', '한국어 요약'),
    noCases: b('This module has no worked cases.', '이 모듈에는 케이스가 없습니다.'),
  },
};
