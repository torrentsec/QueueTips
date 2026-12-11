import type { Bi } from '../types';

const b = (en: string, ko: string): Bi => ({ en, ko });

export const UI = {
  nav: {
    home: b('Home', '홈'), builder: b('CV builder', 'CV 작성'), import: b('Import', '가져오기'),
    prompts: b('AI prompts', 'AI 프롬프트'), check: b('Check', '점검'), guides: b('Guides', '가이드'),
  },
  start: b('Start writing my CV', 'CV 작성 시작하기'),
  importLink: b('Already have a Korean CV? Paste it in to start', '한국식 이력서가 있나요? 붙여넣어서 시작하기'),
  diffKorean: b('Korean CV', '한국식 이력서'),
  diffUk: b('UK CV', '영국식 CV'),
  privacy: b('Everything stays in this browser (localStorage). Nothing is uploaded.', '모든 데이터는 이 브라우저(localStorage)에만 저장되며 어디에도 업로드되지 않습니다.'),
  notFound: b('Page not found.', '페이지를 찾을 수 없습니다.'),

  // builder
  steps: {
    profile: b('Profile', '기본 정보'), experience: b('Experience', '경력'), education: b('Education', '학력'),
    skills: b('Skills', '기술'), extras: b('Extras', '기타'),
  },
  version: b('CV version', 'CV 버전'),
  newCv: b('New', '새로 만들기'), duplicate: b('Duplicate', '복제'), rename: b('Rename', '이름 변경'), del: b('Delete', '삭제'),
  renamePrompt: b('New name for this version:', '이 버전의 새 이름:'),
  confirmDelete: b('Delete this CV version? This cannot be undone.', '이 CV 버전을 삭제할까요? 되돌릴 수 없습니다.'),
  download: b('Download PDF', 'PDF 다운로드'),
  printHint: b('In the print dialog choose "Save as PDF", paper A4, and turn off headers/footers.', '인쇄 창에서 "PDF로 저장", 용지 A4를 선택하고 머리글/바닥글은 끄세요.'),
  saved: b('Saved automatically', '자동 저장됨'),
  englishOnly: b('Write all CV fields in English.', 'CV 내용은 모두 영어로 입력하세요.'),
  fullName: b('Full name', '이름 (영문)'), headline: b('Headline (target role)', '헤드라인 (지원 직무)'),
  email: b('Email', '이메일'), phone: b('Phone (+44 / +82)', '전화번호 (+44 / +82)'),
  location: b('Location (city, country)', '거주지 (도시, 국가)'), linkedin: b('LinkedIn URL', 'LinkedIn 주소'),
  rightToWork: b('Right to work in the UK', '영국 취업 자격 (비자)'),
  rightToWorkPh: b('e.g. Youth Mobility Scheme visa, valid until Mar 2027', '예: Youth Mobility Scheme visa, valid until Mar 2027'),
  summary: b('Personal profile (3–4 sentences)', '자기소개 요약 (3–4문장)'),
  jobTitle: b('Job title', '직함'), employer: b('Employer', '회사명'),
  employerNote: b('Explain this employer for UK readers', '영국 채용담당자를 위한 회사 설명'),
  employerNotePh: b('e.g. South Korea\'s largest online retailer (10,000+ staff)', '예: South Korea\'s largest online retailer (10,000+ staff)'),
  startDate: b('Start (e.g. Mar 2021)', '시작 (예: Mar 2021)'), endDate: b('End (or Present)', '종료 (또는 Present)'),
  bullets: b('Achievements — one per line, start with a verb', '성과 — 한 줄에 하나씩, 동사로 시작'),
  addExperience: b('+ Add job', '+ 경력 추가'), addEducation: b('+ Add education', '+ 학력 추가'),
  qualification: b('Qualification (e.g. BA Business Administration)', '학위 (예: BA Business Administration)'),
  institution: b('Institution', '학교'), details: b('Details (grade, dissertation, modules)', '세부사항 (학점, 논문, 주요 과목)'),
  skills: b('Skills — one per line', '기술 — 한 줄에 하나씩'),
  languages: b('Languages', '언어'), certifications: b('Certifications', '자격증'),
  interests: b('Interests (optional)', '관심사 (선택)'), references: b('References', '추천인'),
  up: b('Move up', '위로'), down: b('Move down', '아래로'), removeEntry: b('Remove', '삭제'),
  confirmRemove: b('Remove this entry?', '이 항목을 삭제할까요?'),
  previewTitle: b('Preview (A4)', '미리보기 (A4)'),

  // import
  importTitle: b('Import a Korean CV', '한국식 이력서 가져오기'),
  importIntro: b('Paste the text of your Korean CV. We flag what a UK employer does not expect, and can start a new CV version from it.', '한국식 이력서 텍스트를 붙여넣으세요. 영국 채용담당자가 기대하지 않는 항목을 표시하고, 이를 바탕으로 새 CV 버전을 만들 수 있습니다.'),
  pastePh: b('Paste your CV here…', '이력서 내용을 여기에 붙여넣으세요…'),
  flagsFound: b('Things to change', '수정할 항목'),
  noFlags: b('No issues found in the pasted text.', '붙여넣은 내용에서 문제를 찾지 못했습니다.'),
  sevRemove: b('Remove', '삭제'), sevFix: b('Fix', '수정'),
  createFromImport: b('Create a new CV version from this', '이 내용으로 새 CV 버전 만들기'),
  importNote: b('Detected fields are a starting point — you still need to translate them into English.', '감지된 항목은 시작점일 뿐입니다. 영어로 번역해서 다듬어야 합니다.'),
  importedLabel: b('Imported CV', '가져온 CV'),

  // prompts
  promptsTitle: b('AI prompts', 'AI 프롬프트'),
  promptsIntro: b('Copy a prompt into ChatGPT, Claude or similar. Prompts are filled in from your active CV and are always in English.', 'ChatGPT, Claude 등에 붙여넣을 프롬프트입니다. 현재 CV 내용이 자동으로 채워지며 프롬프트는 항상 영어입니다.'),
  activeCv: b('Using CV', '사용 중인 CV'),
  generated: b('Prompt (English)', '프롬프트 (영어)'),
  copy: b('Copy', '복사'), copied: b('Copied!', '복사됨!'),
  sections: {
    general: b('General', '전체'), profile: b('Profile', '기본 정보'), experience: b('Experience', '경력'),
    education: b('Education', '학력'), skills: b('Skills', '기술'), extras: b('Extras', '기타'),
  },

  // check
  checkTitle: b('CV check', 'CV 점검'),
  checkIntro: b('Checks your active CV against common UK expectations.', '현재 CV가 영국식 기준에 맞는지 점검합니다.'),
  score: b('Score', '점수'), pages: b('Estimated pages', '예상 페이지 수'),
  pass: b('Pass', '통과'), fail: b('Needs work', '개선 필요'),
  recheck: b('Re-run check', '다시 점검'), editCv: b('Edit CV', 'CV 수정'),

  // guides
  guidesTitle: b('Guides', '가이드'), back: b('← All guides', '← 전체 가이드'),

  // roles
  roleStep: b('Role', '직무'),
  roleQ: b('What role are you targeting?', '어떤 직무에 지원하나요?'),
  roleIntro: b('Your choice changes section order, examples, prompts, checks and tips. You can change it any time; nothing you wrote is deleted.', '선택한 직무에 따라 섹션 순서, 예시, 프롬프트, 점검 항목, 팁이 바뀝니다. 언제든 바꿀 수 있으며 작성한 내용은 지워지지 않습니다.'),
  roleNow: b('Role', '직무'),
  profileTips: b('How to write it', '작성 요령'), examples: b('Examples', '예시'),
  titleMapH: b('Korean job titles → UK equivalents', '한국 직급 → 영국식 직함'),
  bulletPairsH: b('Duty → achievement examples', '업무 나열 → 성과 중심 예시'),
  verbsH: b('Action verbs', '추천 동사'), metricsH: b('Metrics to quantify', '수치화할 지표'),
  keywordsH: b('Keywords in UK job ads', '영국 채용공고 키워드'),
  taxonomyH: b('Common skills — click to add', '자주 쓰는 기술 — 클릭해서 추가'),
  roleTips: b('Tips for this role in the UK', '이 직무의 영국 취업 팁'),
  github: b('GitHub URL', 'GitHub 주소'), portfolio: b('Portfolio / website', '포트폴리오 / 웹사이트'),
  // layout
  layoutStep: b('Layout', '레이아웃'),
  layoutIntro: b('Templates only change how the CV looks. Your content stays the same.', '템플릿은 디자인만 바꿉니다. 작성한 내용은 그대로입니다.'),
  recommendedFor: b('Recommended for', '추천 직무:'),
  ats: b('ATS-friendly', 'ATS 호환'), atsWarnBadge: b('ATS caution', 'ATS 주의'),
  density: { spacious: b('Spacious', '여유'), standard: b('Standard', '보통'), compact: b('Compact', '촘촘') },
  accent: b('Accent colour', '강조 색상'), fonts: b('Fonts', '글꼴'),
  sampleNote: b('Thumbnails use sample data until you write your own.', '직접 작성하기 전까지 미리보기는 예시 데이터로 표시됩니다.'),
  pagesNow: b('pages', '페이지'),
  overTwo: b('Over 2 pages — UK CVs should be 2 pages at most. Try the Compact template or trim older roles.', '2페이지 초과 — 영국 CV는 최대 2페이지입니다. Compact 템플릿을 쓰거나 오래된 경력을 줄여 보세요.'),
  useCompact: b('Switch to Compact', 'Compact로 바꾸기'),
  // export & backup
  downloadWord: b('Download Word (.docx)', 'Word 다운로드 (.docx)'),
  wordTwoCol: b('This layout uses a two-column table in Word. A single-column template (e.g. Modern) is easier to edit.', '이 레이아웃은 Word에서 2열 표를 사용합니다. 단일 열 템플릿(예: Modern)이 편집하기 더 쉽습니다.'),
  wordGo: b('Download anyway', '그대로 다운로드'), cancel: b('Cancel', '취소'),
  wordFail: b('Could not create the Word file.', 'Word 파일을 만들지 못했습니다.'),
  backup: b('Backup (.json)', '백업 (.json)'), restore: b('Restore from backup', '백업에서 복원'),
  restored: b('CV versions restored', '개의 CV 버전을 복원했습니다'),
  restoreFail: b('That file is not a valid QueueTips backup.', '올바른 QueueTips 백업 파일이 아닙니다.'),
  pickRole: b('Choose your target role', '지원 직무 선택'),
};
