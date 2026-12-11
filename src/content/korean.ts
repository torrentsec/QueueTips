/**
 * Korean → English reference data
 * ===============================
 *
 * Tables the Korean CV import uses: grades (직급), departments, well-known employers, universities,
 * degrees, majors and certificates. Employer notes are one neutral line a foreign reader needs
 * ("what is this company?"); people can edit every one.
 */

/** 직급 → the usual official English title (kept as officialTitle for reference checks). */
export const GRADE_EN: Record<string, string> = {
  인턴: 'Intern', 사원: 'Staff', 주임: 'Senior Staff', 선임: 'Senior Staff', 대리: 'Assistant Manager', 과장: 'Manager',
  책임: 'Manager', 차장: 'Deputy General Manager', 수석: 'Principal', 부장: 'General Manager', 팀장: 'Team Leader',
  실장: 'Head of Office', 본부장: 'Head of Division', 이사: 'Director', 상무: 'Executive Director', 전무: 'Senior Executive Director',
  연구원: 'Researcher', 선임연구원: 'Senior Researcher', 책임연구원: 'Principal Researcher', 수석연구원: 'Chief Researcher',
};
/** Grades the builder's title helper knows (it suggests market titles from these). */
export const HELPER_GRADES = ['인턴', '사원', '주임', '대리', '과장', '차장', '부장', '이사'];
/** Grades with no helper entry map to the nearest helper grade. */
export const GRADE_NEAREST: Record<string, string> = { 선임: '주임', 책임: '과장', 수석: '부장', 연구원: '사원', 선임연구원: '대리', 책임연구원: '과장', 수석연구원: '부장', 팀장: '과장', 실장: '부장', 본부장: '이사', 상무: '이사', 전무: '이사' };

/** 부서·팀 words → English function, longest first when matching. */
export const DEPT_EN: [string, string][] = [
  ['해외영업', 'International Sales'], ['영업기획', 'Sales Planning'], ['마케팅기획', 'Marketing Planning'], ['영업관리', 'Sales Operations'], ['영업', 'Sales'], ['마케팅', 'Marketing'], ['홍보', 'PR and Communications'],
  ['인사', 'HR'], ['총무', 'General Affairs'], ['재무', 'Finance'], ['회계', 'Accounting'], ['경리', 'Accounting'], ['세무', 'Tax'],
  ['전략기획', 'Strategy'], ['경영기획', 'Corporate Planning'], ['사업기획', 'Business Planning'], ['서비스기획', 'Product Planning'], ['기획', 'Planning'],
  ['전략', 'Strategy'], ['구매', 'Procurement'], ['물류', 'Logistics'], ['품질', 'Quality'], ['생산', 'Production'], ['연구', 'R&D'],
  ['개발', 'Development'], ['데이터', 'Data'], ['디자인', 'Design'], ['법무', 'Legal'], ['고객', 'Customer Service'], ['CS', 'Customer Service'],
  ['IT', 'IT'], ['인프라', 'Infrastructure'], ['보안', 'Security'], ['운영', 'Operations'], ['상품', 'Merchandising'], ['MD', 'Merchandising'],
];

/** Well-known Korean employers: English name and a one-line note for overseas readers. */
export const EMPLOYERS: { ko: string[]; en: string; note: string }[] = [
  { ko: ['삼성전자'], en: 'Samsung Electronics', note: 'Global electronics manufacturer and South Korea\'s largest company' },
  { ko: ['삼성SDS', '삼성에스디에스'], en: 'Samsung SDS', note: 'IT services and cloud arm of the Samsung group' },
  { ko: ['삼성물산'], en: 'Samsung C&T', note: 'Construction and trading company in the Samsung group' },
  { ko: ['삼성생명'], en: 'Samsung Life Insurance', note: 'South Korea\'s largest life insurer' },
  { ko: ['LG전자', '엘지전자'], en: 'LG Electronics', note: 'Global consumer electronics and appliance manufacturer' },
  { ko: ['LG화학', '엘지화학'], en: 'LG Chem', note: 'Major South Korean chemicals and materials company' },
  { ko: ['LG CNS', 'LGCNS', '엘지씨엔에스'], en: 'LG CNS', note: 'IT services and systems integration arm of the LG group' },
  { ko: ['LG유플러스', 'LG U+', '엘지유플러스'], en: 'LG Uplus', note: 'One of South Korea\'s three mobile network operators' },
  { ko: ['SK하이닉스'], en: 'SK hynix', note: 'One of the world\'s largest memory chip makers' },
  { ko: ['SK텔레콤', 'SKT'], en: 'SK Telecom', note: 'South Korea\'s largest mobile network operator' },
  { ko: ['SK이노베이션'], en: 'SK Innovation', note: 'Energy and battery company in the SK group' },
  { ko: ['현대자동차', '현대차'], en: 'Hyundai Motor Company', note: 'Global car manufacturer headquartered in Seoul' },
  { ko: ['기아', '기아자동차'], en: 'Kia', note: 'Global car manufacturer in the Hyundai Motor Group' },
  { ko: ['현대모비스'], en: 'Hyundai Mobis', note: 'Automotive parts supplier in the Hyundai Motor Group' },
  { ko: ['포스코'], en: 'POSCO', note: 'One of the world\'s largest steel producers' },
  { ko: ['한화'], en: 'Hanwha', note: 'South Korean conglomerate in energy, aerospace, finance and chemicals' },
  { ko: ['롯데'], en: 'Lotte', note: 'South Korean conglomerate in retail, food and hospitality' },
  { ko: ['CJ제일제당'], en: 'CJ CheilJedang', note: 'South Korea\'s largest food company' },
  { ko: ['CJ대한통운'], en: 'CJ Logistics', note: 'South Korea\'s largest logistics and parcel delivery company' },
  { ko: ['CJ ENM'], en: 'CJ ENM', note: 'South Korean entertainment, media and e-commerce company' },
  { ko: ['GS칼텍스'], en: 'GS Caltex', note: 'One of South Korea\'s largest oil refiners' },
  { ko: ['KT', '케이티'], en: 'KT Corporation', note: 'One of South Korea\'s three mobile network operators' },
  { ko: ['네이버'], en: 'Naver', note: 'South Korea\'s leading search engine and internet company' },
  { ko: ['카카오뱅크'], en: 'KakaoBank', note: 'South Korea\'s largest digital-only bank' },
  { ko: ['카카오페이'], en: 'Kakao Pay', note: 'Mobile payments company in the Kakao group' },
  { ko: ['카카오'], en: 'Kakao', note: 'South Korean technology company behind KakaoTalk, the country\'s main messaging app' },
  { ko: ['라인', '라인플러스'], en: 'LINE', note: 'Messaging app widely used in Japan, Taiwan and Thailand' },
  { ko: ['쿠팡'], en: 'Coupang', note: 'South Korea\'s largest e-commerce company, listed on the NYSE' },
  { ko: ['우아한형제들', '배달의민족', '배민'], en: 'Woowa Brothers', note: 'Operator of Baemin, South Korea\'s leading food delivery app' },
  { ko: ['비바리퍼블리카', '토스'], en: 'Toss (Viva Republica)', note: 'South Korean fintech company behind the Toss super-app' },
  { ko: ['당근마켓', '당근'], en: 'Daangn (Karrot)', note: 'South Korea\'s leading local second-hand marketplace app' },
  { ko: ['무신사'], en: 'Musinsa', note: 'South Korea\'s largest online fashion retailer' },
  { ko: ['컬리', '마켓컬리'], en: 'Kurly', note: 'South Korean online grocery retailer known for overnight delivery' },
  { ko: ['야놀자'], en: 'Yanolja', note: 'South Korean travel and hospitality technology company' },
  { ko: ['넥슨'], en: 'Nexon', note: 'Major South Korean video game developer and publisher' },
  { ko: ['엔씨소프트', 'NC소프트'], en: 'NCSoft', note: 'Major South Korean video game developer' },
  { ko: ['넷마블'], en: 'Netmarble', note: 'Major South Korean mobile game publisher' },
  { ko: ['크래프톤'], en: 'Krafton', note: 'South Korean game developer behind PUBG' },
  { ko: ['아모레퍼시픽'], en: 'Amorepacific', note: 'South Korea\'s largest beauty and cosmetics company' },
  { ko: ['대한항공'], en: 'Korean Air', note: 'South Korea\'s flag carrier airline' },
  { ko: ['이마트'], en: 'E-Mart', note: 'South Korea\'s largest hypermarket chain' },
  { ko: ['신세계'], en: 'Shinsegae', note: 'South Korean retail group (department stores and duty free)' },
  { ko: ['신한은행'], en: 'Shinhan Bank', note: 'One of South Korea\'s largest commercial banks' },
  { ko: ['국민은행', 'KB국민은행'], en: 'KB Kookmin Bank', note: 'South Korea\'s largest commercial bank by assets' },
  { ko: ['하나은행'], en: 'Hana Bank', note: 'One of South Korea\'s largest commercial banks' },
  { ko: ['우리은행'], en: 'Woori Bank', note: 'One of South Korea\'s largest commercial banks' },
  { ko: ['현대카드'], en: 'Hyundai Card', note: 'South Korean credit card company known for its design and data work' },
  { ko: ['삼일회계법인', '삼일PwC'], en: 'Samil PwC', note: 'PwC\'s member firm in South Korea' },
  { ko: ['삼정회계법인', '삼정KPMG'], en: 'Samjong KPMG', note: 'KPMG\'s member firm in South Korea' },
  { ko: ['안진회계법인', '딜로이트안진'], en: 'Deloitte Anjin', note: 'Deloitte\'s member firm in South Korea' },
  { ko: ['한영회계법인', 'EY한영'], en: 'EY Han Young', note: 'EY\'s member firm in South Korea' },
  { ko: ['제일기획'], en: 'Cheil Worldwide', note: 'South Korea\'s largest advertising agency, part of the Samsung group' },
];

/** Universities: Korean name (and short forms) → official English name. */
export const UNIVERSITIES: { ko: string[]; en: string }[] = [
  { ko: ['서울대학교', '서울대'], en: 'Seoul National University' },
  { ko: ['연세대학교', '연세대'], en: 'Yonsei University' },
  { ko: ['고려대학교', '고려대'], en: 'Korea University' },
  { ko: ['한국과학기술원', 'KAIST', '카이스트'], en: 'KAIST' },
  { ko: ['포항공과대학교', 'POSTECH', '포스텍'], en: 'POSTECH' },
  { ko: ['성균관대학교', '성균관대'], en: 'Sungkyunkwan University' },
  { ko: ['한양대학교', '한양대'], en: 'Hanyang University' },
  { ko: ['서강대학교', '서강대'], en: 'Sogang University' },
  { ko: ['이화여자대학교', '이화여대'], en: 'Ewha Womans University' },
  { ko: ['중앙대학교', '중앙대'], en: 'Chung-Ang University' },
  { ko: ['경희대학교', '경희대'], en: 'Kyung Hee University' },
  { ko: ['한국외국어대학교', '한국외대'], en: 'Hankuk University of Foreign Studies' },
  { ko: ['서울시립대학교', '서울시립대'], en: 'University of Seoul' },
  { ko: ['건국대학교', '건국대'], en: 'Konkuk University' },
  { ko: ['동국대학교', '동국대'], en: 'Dongguk University' },
  { ko: ['홍익대학교', '홍익대'], en: 'Hongik University' },
  { ko: ['숙명여자대학교', '숙명여대'], en: 'Sookmyung Women\'s University' },
  { ko: ['국민대학교', '국민대'], en: 'Kookmin University' },
  { ko: ['숭실대학교', '숭실대'], en: 'Soongsil University' },
  { ko: ['세종대학교', '세종대'], en: 'Sejong University' },
  { ko: ['인하대학교', '인하대'], en: 'Inha University' },
  { ko: ['아주대학교', '아주대'], en: 'Ajou University' },
  { ko: ['부산대학교', '부산대'], en: 'Pusan National University' },
  { ko: ['경북대학교', '경북대'], en: 'Kyungpook National University' },
  { ko: ['전남대학교', '전남대'], en: 'Chonnam National University' },
  { ko: ['충남대학교', '충남대'], en: 'Chungnam National University' },
  { ko: ['울산과학기술원', 'UNIST', '유니스트'], en: 'UNIST' },
  { ko: ['광주과학기술원', 'GIST', '지스트'], en: 'GIST' },
  { ko: ['한국방송통신대학교', '방송통신대'], en: 'Korea National Open University' },
];

/** Degree level, most specific first (전문학사 before 학사, 대학원 means a master's unless 박사 says otherwise). */
export const DEGREES: [RegExp, 'Associate' | 'PhD' | 'Master' | 'Bachelor'][] = [
  [/전문학사|전문대/, 'Associate'], [/박사/, 'PhD'], [/석사|대학원/, 'Master'], [/학사|졸업|대학교|대학/, 'Bachelor'],
];

/** 전공 → English major, longest first when matching. */
export const MAJORS: [string, string][] = [
  ['컴퓨터공학', 'Computer Science and Engineering'], ['컴퓨터과학', 'Computer Science'], ['소프트웨어', 'Software Engineering'],
  ['전기전자', 'Electrical and Electronic Engineering'], ['전자공학', 'Electronic Engineering'], ['전기공학', 'Electrical Engineering'], ['산업공학', 'Industrial Engineering'],
  ['기계공학', 'Mechanical Engineering'], ['화학공학', 'Chemical Engineering'], ['신소재공학', 'Materials Science and Engineering'],
  ['건축', 'Architecture'], ['경영학', 'Business Administration'], ['경영', 'Business Administration'], ['경제학', 'Economics'], ['경제', 'Economics'],
  ['회계학', 'Accounting'], ['통계학', 'Statistics'], ['통계', 'Statistics'], ['수학', 'Mathematics'], ['물리', 'Physics'], ['화학', 'Chemistry'],
  ['생명과학', 'Life Sciences'], ['영어영문', 'English Language and Literature'], ['영문', 'English Language and Literature'],
  ['국제통상', 'International Trade'], ['국제학', 'International Studies'], ['정치외교', 'Political Science and International Relations'],
  ['행정학', 'Public Administration'], ['심리학', 'Psychology'], ['사회학', 'Sociology'], ['신문방송', 'Media and Communication'],
  ['언론정보', 'Media and Communication'], ['미디어커뮤니케이션', 'Media and Communication'], ['광고홍보', 'Advertising and PR'],
  ['시각디자인', 'Visual Communication Design'], ['산업디자인', 'Industrial Design'], ['디자인', 'Design'], ['중어중문', 'Chinese Language and Literature'],
  ['일어일문', 'Japanese Language and Literature'], ['법학', 'Law'], ['간호', 'Nursing'], ['호텔경영', 'Hospitality Management'], ['관광', 'Tourism'],
];

/** Common Korean certificates → English name with a short explanation (UK readers will not know them). */
export const CERTS: [RegExp, string][] = [
  [/정보처리기사/, 'Engineer Information Processing (Korean national IT qualification)'],
  [/정보처리산업기사/, 'Industrial Engineer Information Processing (Korean national IT qualification)'],
  [/컴퓨터활용능력\s*1급/, 'Computer Proficiency Certificate, Level 1 (spreadsheets and databases)'],
  [/컴퓨터활용능력\s*2급/, 'Computer Proficiency Certificate, Level 2 (spreadsheets)'],
  [/SQLD/, 'SQL Developer (SQLD), Korea Data Agency'],
  [/ADsP/, 'Advanced Data Analytics Semi-Professional (ADsP), Korea Data Agency'],
  [/빅데이터분석기사/, 'Engineer Big Data Analysis (Korean national qualification)'],
  [/재경관리사/, 'Certified Finance and Accounting Manager (Samil, Korea)'],
  [/전산회계\s*1급/, 'Computerised Accounting, Level 1 (Korea)'],
  [/한국공인회계사|KICPA/, 'Korean Certified Public Accountant (KICPA)'],
  [/투자자산운용사/, 'Certified Investment Manager (Korea Financial Investment Association)'],
  [/물류관리사/, 'Certified Logistics Manager (Korean national qualification)'],
  [/무역영어\s*1급/, 'Trade English, Level 1 (Korea Chamber of Commerce)'],
  [/국제무역사/, 'International Trade Specialist (Korea International Trade Association)'],
  [/GTQ/, 'Graphic Technology Qualification (Photoshop)'],
  [/운전면허/, ''], // a Korean driving licence is not a CV qualification
  [/한국사/, ''], // Korean History Proficiency Test: not relevant abroad
];
