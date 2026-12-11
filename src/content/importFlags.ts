/**
 * Things to look for in a pasted or uploaded Korean CV that do not belong in an English one
 * (photo, age, resident number, family, military service, TOEIC scores and so on).
 *
 * Each flag has a pattern to find it, a severity ("remove" or "fix") and advice in both
 * languages. Used by the Import page review.
 */
import type { ImportFlag } from '../types';

export const IMPORT_FLAGS: ImportFlag[] = [
  {
    id: 'photo', severity: 'remove', pattern: /증명사진|사진|\bphoto(graph)?\b/iu,
    title: { en: 'Photo', ko: '사진' },
    advice: { en: 'Remove the photo. UK CVs do not use one.', ko: '사진은 삭제하세요. 영국 CV에는 사진을 넣지 않아요.' },
  },
  {
    id: 'dob-age', severity: 'remove', pattern: /생년월일|나이|만\s*\d+\s*세|(19|20)\d\d\s*년\s*생|date of birth|\bDOB\b|\bage\b\s*[:\d]/iu,
    title: { en: 'Date of birth / age', ko: '생년월일 / 나이' },
    advice: { en: 'Remove DOB and age; age discrimination is illegal in the UK.', ko: '생년월일과 나이는 삭제하세요. 영국에서는 나이 차별이 불법이에요.' },
  },
  {
    id: 'rrn', severity: 'remove', pattern: /주민등록번호|주민번호|\b\d{6}\s*-\s*[1-4]\d{6}\b/u,
    title: { en: 'National ID number', ko: '주민등록번호' },
    advice: { en: 'Delete it immediately. Never put an ID number on a CV.', ko: '바로 삭제하세요. CV에 주민등록번호를 쓰면 안 돼요. 개인정보 보호에도 위험해요.' },
  },
  {
    id: 'marital', severity: 'remove', pattern: /결혼|기혼|미혼|marital|\bmarried\b|\bsingle\b/iu,
    title: { en: 'Marital status', ko: '결혼 여부' },
    advice: { en: 'Remove marital status.', ko: '결혼 여부는 삭제하세요.' },
  },
  {
    id: 'family', severity: 'remove', pattern: /가족관계|가족사항|가족\s*사항|부모|형제|^\s*(부|모)\s*[:：]|\bfamily (background|members?)\b/imu,
    title: { en: 'Family details', ko: '가족 사항' },
    advice: { en: 'Remove family details; they are irrelevant to the job.', ko: '가족 사항은 업무와 관계없으니 삭제하세요.' },
  },
  {
    id: 'gender', severity: 'remove', pattern: /성별|\bmale\b|\bfemale\b|\bgender\b|[:：]\s*[남여]\s*(성|자)?(?=\s|$)|(?:^|\s)[남여](?:자|성)(?=\s|$)/imu,
    title: { en: 'Gender', ko: '성별' },
    advice: { en: 'Remove gender.', ko: '성별은 삭제하세요.' },
  },
  {
    id: 'military', severity: 'remove', pattern: /병역|군필|미필|면제|육군|해군|공군|병장|상병|일병|이병|전역|military service/iu,
    title: { en: 'Military service', ko: '병역 사항' },
    advice: { en: 'Remove it. If it explains a gap, use one neutral line in the timeline.', ko: '삭제하세요. 공백 기간 설명이 필요하면 경력 타임라인에 중립적인 한 줄만 쓰세요.' },
  },
  {
    id: 'height-weight', severity: 'remove', pattern: /신장|체중|키\s*[:：]?\s*\d{3}|몸무게|\bheight\b|\bweight\b/iu,
    title: { en: 'Height / weight', ko: '신장 / 체중' },
    advice: { en: 'Remove physical details.', ko: '신장과 체중 같은 신체 정보는 삭제하세요.' },
  },
  {
    id: 'hometown', severity: 'remove', pattern: /본적|출신지|출생지|출신\s*[:：]|hometown|place of birth/iu,
    title: { en: 'Hometown / registered address', ko: '본적 / 출신지' },
    advice: { en: 'Remove it. Give only your current city and country.', ko: '삭제하세요. 현재 거주 도시와 국가만 쓰면 돼요.' },
  },
  {
    id: 'religion', severity: 'remove', pattern: /종교|\breligion\b/iu,
    title: { en: 'Religion', ko: '종교' },
    advice: { en: 'Remove religion.', ko: '종교는 삭제하세요.' },
  },
  {
    id: 'hobby-filler', severity: 'fix', pattern: /취미|특기|\bhobbies\b/iu,
    title: { en: 'Hobbies / special skills filler', ko: '취미 / 특기' },
    advice: { en: 'Keep interests only if brief and relevant; drop generic ones like "reading" or "music".', ko: '짧고 직무와 관련 있을 때만 남기세요. "독서", "음악 감상" 같은 일반적인 항목은 빼세요.' },
  },
  {
    id: 'gpa', severity: 'fix', pattern: /학점|\bGPA\b\s*[:：]?\s*\d(\.\d+)?\s*\/\s*\d(\.\d+)?|\b\d\.\d{1,2}\s*\/\s*4\.[35]\b/iu,
    title: { en: 'GPA on a Korean scale', ko: '학점 (4.5 만점 등)' },
    advice: { en: 'UK readers use classifications. Add context (scale, ranking) or leave it out.', ko: '영국은 등급제라 학점만으로는 전달이 안 돼요. 만점 기준과 석차 같은 맥락을 붙이거나 생략하세요.' },
  },
  {
    id: 'toeic', severity: 'fix', pattern: /토익|오픽|\bOPIc\b|\bTOEIC\b|토플|텝스/iu,
    title: { en: 'TOEIC / OPIc scores', ko: '토익 / 오픽 점수' },
    advice: { en: 'Show English through your work; mention a score only briefly, or use IELTS if needed.', ko: '영어는 실제 업무 경험으로 보여 주고, 점수는 짧게만 쓰거나 필요하면 IELTS를 쓰세요.' },
  },
  {
    id: 'duty-list', severity: 'fix', pattern: /담당|업무\s*내용|주요\s*업무|\bresponsible for\b|\bduties (included|include)\b|\bresponsibilities\b/iu,
    title: { en: 'Duty list', ko: '담당 업무 나열' },
    advice: { en: 'Rewrite duties as achievements: verb, action, measurable result.', ko: '담당 업무를 "동사 + 한 일 + 숫자로 된 결과" 형태의 성과로 바꾸세요.' },
  },
];
