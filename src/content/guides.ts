/**
 * The guide articles shown on the Guides page (#/guides), in both languages.
 *
 * Pure content: each guide has an id, a title, a summary and a list of sections.
 */
import type { GuidePage } from '../types';

export const GUIDES: GuidePage[] = [
  {
    id: 'uk-vs-korean',
    title: { en: 'UK CV vs Korean 이력서', ko: '영국 CV vs 한국 이력서' },
    summary: {
      en: 'What to remove, what to add, and how the layout changes.',
      ko: '무엇을 빼고, 무엇을 더하고, 구성이 어떻게 달라지는지 정리했어요.',
    },
    sections: [
      {
        heading: { en: 'What to remove', ko: '빼야 할 것' },
        body: {
          en: 'UK employers want to judge you on skills, not personal traits. Equality law means they would rather not see this information at all.\n\n- Photo\n- Date of birth, age, national ID number\n- Marital status, children, family details\n- Gender, height, weight, religion\n- Military service details\n- Hometown or parents\' jobs',
          ko: '영국 회사는 개인 특성이 아니라 실력으로 평가하고 싶어 해요. 평등법 때문에 이런 정보는 아예 보지 않는 편을 선호해요.\n\n- 증명사진\n- 생년월일, 나이, 주민등록번호\n- 결혼 여부, 자녀, 가족사항\n- 성별, 신장, 체중, 종교\n- 병역 사항\n- 본적·출신지, 부모님 직업',
        },
      },
      {
        heading: { en: 'What to add', ko: '더해야 할 것' },
        body: {
          en: 'A short personal profile at the top (3 to 4 lines) saying who you are, your strongest evidence and your target role.\n\nA right-to-work line, such as your visa type and end date, so the employer knows immediately whether they can hire you.\n\nA skills section with tools and languages named precisely.',
          ko: '맨 위에 3~4줄의 프로필을 넣어, 나는 어떤 사람이고 가장 강한 근거가 무엇이며 어떤 직무를 원하는지 알려 주세요.\n\n영국 근무 자격(비자 종류와 만료일)을 한 줄로 쓰면 채용 담당자가 바로 채용 가능 여부를 알 수 있어요.\n\n스킬 섹션에는 도구와 언어 이름을 정확하게 적으세요.',
        },
      },
      {
        heading: { en: 'Duties vs achievements', ko: '담당 업무 vs 성과' },
        body: {
          en: 'A Korean 이력서 often lists responsibilities ("담당 업무"). A UK CV proves value with results.\n\n- Start each bullet with a verb: Led, Built, Reduced, Delivered\n- Say what you did and what changed\n- Add a number where you honestly can: %, £/₩, team size, time saved\n- Keep bullets to one or two lines',
          ko: '한국 이력서는 맡은 일(담당 업무)을 나열하는 경우가 많아요. 영국 CV는 결과로 가치를 증명해요.\n\n- 모든 불릿을 동사로 시작하세요: Led, Built, Reduced, Delivered\n- 무엇을 했고 무엇이 달라졌는지 쓰세요\n- 정직하게 가능한 곳에는 숫자를 넣으세요: %, 금액, 팀 규모, 절약한 시간\n- 불릿은 한두 줄로 짧게',
        },
      },
      {
        heading: { en: 'Layout and length', ko: '구성과 분량' },
        body: {
          en: 'Use A4, a maximum of two pages, and reverse-chronological order (most recent first). One page is fine early in your career.\n\nSuggested order: name and contact, profile, experience, education, skills, then extras. Use a plain, readable font and avoid tables, graphics and photos, which confuse applicant tracking systems.',
          ko: 'A4 용지에 최대 2페이지, 최신 경력부터 쓰는 역순 구성이에요. 경력이 짧다면 1페이지도 충분해요.\n\n권장 순서는 이름·연락처, 프로필, 경력, 학력, 스킬, 기타예요. 읽기 쉬운 기본 글꼴을 쓰고, 표·그래픽·사진은 지원자 추적 시스템(ATS)이 잘 읽지 못하니 피하세요.',
        },
      },
    ],
  },
  {
    id: 'qualifications',
    title: { en: 'Presenting Korean qualifications', ko: '한국 학위·자격 표기하기' },
    summary: {
      en: 'Degrees, GPA, English tests and certificates, in UK-friendly terms.',
      ko: '학위, 학점, 영어 시험, 자격증을 영국에서 통하는 방식으로 쓰는 법이에요.',
    },
    sections: [
      {
        heading: { en: 'Degrees', ko: '학위 표기' },
        body: {
          en: 'Write the degree in the format UK readers know.\n\n- 학사 (Bachelor): BA (arts, humanities, social science) or BSc (science, engineering, business)\n- 석사 (Master): MA or MSc by the same logic, or MBA / MEng where the title matches\n- Example: BSc Computer Science, Yonsei University, Seoul, South Korea\n\nKeep the Korean institution name in English and add the country so there is no confusion. Do not add "(Hons)" unless you are sure; it is a UK classification term.',
          ko: '영국 담당자에게 익숙한 형식으로 학위를 쓰세요.\n\n- 학사: 인문·사회·예술 계열은 BA, 이공·경영 계열은 BSc\n- 석사: 같은 기준으로 MA 또는 MSc, 학위명이 맞으면 MBA, MEng\n- 예시: BSc Computer Science, Yonsei University, Seoul, South Korea\n\n학교 이름은 영어 공식 명칭으로 쓰고 국가를 덧붙이면 헷갈리지 않아요. "(Hons)"는 영국식 등급 표현이라 확실하지 않으면 붙이지 마세요.',
        },
      },
      {
        heading: { en: 'GPA on the 4.5 scale', ko: '4.5 만점 학점' },
        body: {
          en: 'UK degrees are classified (First, 2:1, 2:2), not scored by GPA, so a bare "3.8" means little to a UK reader.\n\n- If your GPA is strong, give context: "GPA 4.1/4.5 (top 10% of cohort)"\n- If it is average or you are experienced, leave it out\n- Never write only the number without the scale\n- Experienced applicants can drop it entirely; results matter more than grades',
          ko: '영국 학위는 GPA가 아니라 등급(First, 2:1, 2:2)으로 나뉘어서, 숫자만 "3.8"이라고 쓰면 의미가 잘 전달되지 않아요.\n\n- 성적이 좋다면 맥락을 붙이세요: "GPA 4.1/4.5 (상위 10%)"\n- 평범하거나 경력이 있다면 빼도 돼요\n- 만점 기준 없이 숫자만 쓰지 마세요\n- 경력직은 학점을 아예 생략해도 돼요. 성과가 더 중요해요',
        },
      },
      {
        heading: { en: 'TOEIC, OPIc and certificates', ko: '토익, 오픽, 자격증' },
        body: {
          en: 'Native UK CVs do not list English: the CV itself shows it. "English (fluent)" or a TOEIC/OPIc score marks the writer as non-native, and most UK employers do not know TOEIC or OPIc.\n\n- List "Korean (native)" and any other language you speak\n- Add IELTS (or another UK-accepted test) only when the job advert or your visa requires it, with the overall score and year\n- Use the official English name of a certificate and keep only those relevant to the job',
          ko: '영국 원어민의 CV에는 영어를 따로 적지 않아요. CV 자체가 영어 실력을 보여 주니까요. "English (fluent)"나 토익·오픽 점수는 오히려 비원어민임을 드러내고, 영국 회사 대부분은 토익·오픽을 잘 몰라요.\n\n- "Korean (native)"와 그 밖에 할 줄 아는 언어만 쓰세요\n- IELTS(또는 영국에서 인정되는 시험)는 채용 공고나 비자가 요구할 때만 총점과 응시 연도를 함께 쓰세요\n- 자격증은 공식 영문명을 쓰고, 직무와 관련 있는 것만 남기세요',
        },
      },
      {
        heading: { en: 'Official comparison: UK ENIC (NARIC)', ko: '공식 비교: UK ENIC (NARIC)' },
        body: {
          en: 'If an employer, university or visa process needs proof of level, UK ENIC (formerly UK NARIC) issues a Statement of Comparability that says how your Korean qualification compares with UK levels.\n\n- It is a paid service and takes some time, so apply only when asked or if it clearly helps\n- Do not claim "equivalent to a UK degree" on your CV unless you hold the statement\n- Until then, state the facts: the degree name, institution and country',
          ko: '회사, 대학, 비자 절차에서 학력 수준의 증빙을 요구하면 UK ENIC(구 UK NARIC)에서 한국 학위가 영국 기준으로 어느 수준인지 알려 주는 Statement of Comparability를 발급받을 수 있어요.\n\n- 유료이고 시간이 걸리니 요청받았거나 분명히 도움이 될 때만 신청하세요\n- 이 서류가 없으면 CV에 "영국 학위와 동등"이라고 쓰지 마세요\n- 그 전에는 학위명, 학교, 국가를 사실대로 쓰면 돼요',
        },
      },
    ],
  },
  {
    id: 'cover-letter',
    title: { en: 'Writing a UK cover letter', ko: '영국식 커버레터 쓰기' },
    summary: {
      en: 'Short, specific and different from a Korean 자기소개서.',
      ko: '한국 자기소개서와 달리 짧고 구체적으로 쓰는 법이에요.',
    },
    sections: [
      {
        heading: { en: 'How it differs from a 자기소개서', ko: '자기소개서와의 차이' },
        body: {
          en: 'A 자기소개서 often tells a long personal story: upbringing, personality, growth. A UK cover letter is a one-page business letter that answers a single question: why should we interview you for this job?\n\nSkip childhood and family. Focus on the role, the company and your evidence.',
          ko: '자기소개서는 성장 과정, 성격, 포부 같은 긴 개인 이야기를 담는 경우가 많아요. 영국 커버레터는 "왜 이 직무에 당신을 면접해야 하나요?"라는 한 가지 질문에 답하는 한 페이지짜리 비즈니스 레터예요.\n\n어린 시절과 가족 이야기는 빼고, 직무·회사·내 근거에 집중하세요.',
        },
      },
      {
        heading: { en: 'Structure', ko: '구성' },
        body: {
          en: 'Keep it to about 250 to 300 words.\n\n- Opening: the role you are applying for and why it interests you\n- Middle: two or three achievements that match the job advert, with numbers\n- Why this company: one specific reason, not a generic compliment\n- Close: right to work, availability and a polite call to action',
          ko: '분량은 250~300단어 정도로 맞추세요.\n\n- 도입: 지원하는 직무와 관심을 갖게 된 이유\n- 본문: 채용공고와 맞는 성과 2~3개를 숫자와 함께\n- 이 회사인 이유: 막연한 칭찬이 아니라 구체적인 이유 하나\n- 마무리: 근무 자격, 입사 가능 시기, 정중한 마무리 인사',
        },
      },
      {
        heading: { en: 'Tone and etiquette', ko: '톤과 예절' },
        body: {
          en: 'Be confident and polite, not overly humble or dramatic.\n\n- "Dear Ms Smith" if you know the name; otherwise "Dear Hiring Manager"\n- Close with "Yours sincerely" if you used a name, "Yours faithfully" if not\n- Use UK spelling and "I" naturally in the letter, unlike in CV bullets\n- Do not repeat the CV line by line; add the story behind it',
          ko: '자신감 있고 정중하게, 지나치게 겸손하거나 과장되지 않게 쓰세요.\n\n- 이름을 알면 "Dear Ms Smith", 모르면 "Dear Hiring Manager"\n- 이름을 썼다면 "Yours sincerely", 아니면 "Yours faithfully"로 마무리\n- 영국식 철자를 쓰고, CV 불릿과 달리 편지에서는 "I"를 자연스럽게 써도 돼요\n- CV 내용을 그대로 반복하지 말고 그 뒤의 이야기를 더하세요',
        },
      },
      {
        heading: { en: 'Before you send', ko: '보내기 전 확인' },
        body: {
          en: '- Match keywords from the advert, using your own true experience\n- Name the company and role correctly everywhere\n- Keep to one page and save as PDF\n- Read it aloud or run the UK polish prompt on the Prompts page',
          ko: '- 채용공고의 키워드를 내 실제 경험과 연결해 쓰세요\n- 회사명과 직무명이 모든 곳에서 정확한지 확인하세요\n- 한 페이지로 맞추고 PDF로 저장하세요\n- 소리 내어 읽어 보거나 프롬프트 페이지의 영국식 다듬기 프롬프트를 사용하세요',
        },
      },
    ],
  },
];
