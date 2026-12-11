/**
 * Extra material for data analysts and data scientists: the phrase bank ("before" is how a Korean CV
 * usually says it, "after" is the English bullet to aim for) and ten likely interview questions.
 * Pure data: no logic. Merged into the role profile in ./index.ts.
 */
import type { RoleExtras } from '../../types';

export const dataExtras: RoleExtras = {
  phraseBank: [
    { before: '월간 KPI 리포트 작성', after: 'Automated monthly KPI reporting in SQL and Looker, saving 20 analyst hours a month and improving report accuracy to 99%' },
    { before: '고객 세분화 분석', after: 'Segmented 1.5m customers with k-means clustering, enabling targeted campaigns that lifted repeat purchases by 14%' },
    { before: '수요 예측 모델 개발', after: 'Built a demand forecasting model in Python, reducing stock-outs by 18% and excess inventory by £300k' },
    { before: 'SQL 쿼리 작성 및 데이터 추출', after: 'Wrote and optimised SQL queries across 200+ tables, cutting dashboard load time from 45 seconds to 6' },
    { before: '마케팅 캠페인 효과 분석', after: 'Measured the ROI of 30 marketing campaigns, reallocating 15% of budget to top channels and lowering acquisition cost by 20%' },
    { before: '데이터 품질 관리', after: 'Introduced automated data validation checks on 50 tables, reducing data incidents by 65%' },
    { before: '추천 시스템 개발', after: 'Developed a collaborative filtering recommender, increasing average order value by 7% across 2m monthly users' },
    { before: '경영진 보고용 대시보드 제작', after: 'Designed an executive Power BI dashboard replacing 12 weekly slide decks, adopted by 25 senior leaders' },
    { before: '설문 데이터 분석', after: 'Analysed 8,000 survey responses with regression and text analysis, identifying three drivers that raised customer satisfaction by 9 points' },
    { before: '데이터 웨어하우스 구축 참여', after: 'Contributed to a Snowflake data warehouse consolidating 15 source systems, giving 100+ staff a single source of truth' },
    { before: '이상 거래 탐지 모델', after: 'Trained a gradient-boosting fraud model with 94% precision, preventing an estimated £1.2m in annual losses' },
    { before: '비즈니스 부서 요청 분석 대응', after: 'Delivered 150+ ad hoc analyses for sales and operations, reducing average turnaround from 5 days to 2' },
    { before: '통계 분석 기법 교육', after: 'Trained 40 non-technical colleagues in SQL and basic statistics, doubling self-serve dashboard usage' },
    { before: '웹 로그 분석', after: 'Analysed clickstream data from 5m sessions to find a checkout drop-off, with the fix recovering £250k in annual revenue' },
    { before: '모델 성능 모니터링', after: 'Set up monitoring for 6 production models, detecting drift early and sustaining accuracy above 90%' },
    { before: '가격 정책 분석', after: 'Modelled price elasticity across 400 products, informing a pricing change that grew gross margin by 3 points' },
    { before: '데이터 거버넌스 문서화', after: 'Created a data dictionary covering 300 metrics, resolving conflicting definitions between 5 departments' },
    { before: '머신러닝 모델 배포', after: 'Deployed a scikit-learn model through an Airflow pipeline, cutting manual scoring effort by 30 hours a week' },
  ],
  interviewQuestions: [
    { kind: 'behavioural', q: 'Tell me about a time your analysis led to a decision the business did not expect. How did you present it?', ko: '분석 결과가 예상과 달랐을 때 어떻게 설명했는지 말해 주세요 (데이터 스토리텔링과 설득력을 봅니다)' },
    { kind: 'behavioural', q: 'Describe a time you found an error in your own work after sharing it. What did you do?', ko: '공유한 뒤 본인 분석의 오류를 발견한 경험을 말해 주세요 (정직함과 책임감, 대처 방식을 봅니다)' },
    { kind: 'behavioural', q: 'Give an example of working with a stakeholder who was unclear about what they needed.', ko: '요구사항이 불분명한 이해관계자와 일한 경험을 말해 주세요 (질문하고 문제를 정의하는 능력을 봅니다)' },
    { kind: 'behavioural', q: 'Tell me about a time you had to explain a technical result to a non-technical audience.', ko: '비전문가에게 기술적인 결과를 설명했던 경험을 말해 주세요 (쉽게 소통하는 능력을 봅니다)' },
    { kind: 'behavioural', q: 'Tell me about a project where the data was messy or incomplete. How did you proceed?', ko: '데이터가 지저분하거나 불완전했던 프로젝트를 어떻게 진행했나요? (현실적인 문제 해결력과 판단 기준을 봅니다)' },
    { kind: 'technical', q: 'Write a SQL query to find the top three customers by revenue in each region.', ko: '지역별 매출 상위 3명의 고객을 구하는 SQL을 작성해 보세요 (윈도우 함수 등 SQL 실력을 봅니다)' },
    { kind: 'technical', q: 'How would you design an A/B test for a new checkout page, and how would you decide when to stop it?', ko: '새 결제 페이지의 A/B 테스트를 어떻게 설계하고, 언제 종료할지 어떻게 정하나요? (실험 설계와 통계적 사고를 봅니다)' },
    { kind: 'technical', q: 'Explain the difference between precision and recall, and when you would favour one over the other.', ko: '정밀도와 재현율의 차이와, 어떤 상황에서 어느 쪽을 중시하는지 설명해 주세요 (모델 평가 지표에 대한 이해를 봅니다)' },
    { kind: 'technical', q: 'Weekly active users dropped 10% last week. How would you work out why?', ko: '지난주 주간 활성 사용자가 10% 줄었습니다. 원인을 어떻게 찾으시겠어요? (가설을 세우고 분석을 구조화하는 능력을 봅니다)' },
    { kind: 'technical', q: 'How would you check whether a model that performs well offline will work in production?', ko: '오프라인에서 성능이 좋은 모델이 실제 운영에서도 잘 작동할지 어떻게 확인하나요? (과적합, 드리프트 등 실무 감각을 봅니다)' },
  ],
};
