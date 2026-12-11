/**
 * Korean names in English
 * =======================
 *
 * Writes a Korean name in English order with the usual passport spellings: family names use their
 * common spelling (김 → Kim, 이 → Lee); given names use Revised Romanization per syllable, hyphenated
 * (Ji-woo), with the spellings most passports use for common syllables.
 *
 * Always a suggestion: the CV must match the passport, which the person checks.
 */

const INITIAL = ['g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's', 'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h'];
const VOWEL = ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i'];
const FINAL = ['', 'k', 'k', 'k', 'n', 'n', 'n', 't', 'l', 'k', 'm', 'l', 'l', 'l', 'p', 'l', 'm', 'p', 'p', 't', 't', 'ng', 't', 't', 'k', 't', 'p', 't'];

const FAMILY: Record<string, string> = {
  김: 'Kim', 이: 'Lee', 박: 'Park', 최: 'Choi', 정: 'Jung', 강: 'Kang', 조: 'Cho', 윤: 'Yoon', 장: 'Jang', 임: 'Lim', 한: 'Han', 오: 'Oh',
  서: 'Seo', 신: 'Shin', 권: 'Kwon', 황: 'Hwang', 안: 'Ahn', 송: 'Song', 류: 'Ryu', 유: 'Yoo', 홍: 'Hong', 전: 'Jeon', 고: 'Ko', 문: 'Moon',
  양: 'Yang', 손: 'Son', 배: 'Bae', 백: 'Baek', 허: 'Heo', 노: 'Noh', 남: 'Nam', 심: 'Shim', 하: 'Ha', 곽: 'Kwak', 성: 'Sung', 차: 'Cha',
  주: 'Joo', 우: 'Woo', 구: 'Koo', 민: 'Min', 나: 'Na', 진: 'Jin', 지: 'Ji', 엄: 'Um', 변: 'Byun', 채: 'Chae', 원: 'Won', 천: 'Chun',
  방: 'Bang', 공: 'Kong', 현: 'Hyun', 함: 'Ham', 염: 'Yeom', 여: 'Yeo', 추: 'Choo', 도: 'Do', 소: 'So', 석: 'Seok', 선: 'Sun', 설: 'Seol',
  마: 'Ma', 길: 'Gil', 연: 'Yeon', 표: 'Pyo', 명: 'Myung', 기: 'Ki', 반: 'Ban', 왕: 'Wang', 금: 'Keum', 옥: 'Ok', 육: 'Yook', 인: 'In',
  제: 'Je', 모: 'Mo', 탁: 'Tak', 국: 'Kook', 남궁: 'Namgung', 황보: 'Hwangbo', 제갈: 'Jegal', 선우: 'Sunwoo', 독고: 'Dokgo',
};

/** Revised Romanization of one Hangul syllable ('' for anything else). */
export function syllable(ch: string): string {
  const c = ch.charCodeAt(0) - 0xac00;
  if (c < 0 || c > 11171) return '';
  return INITIAL[Math.floor(c / 588)] + VOWEL[Math.floor((c % 588) / 28)] + FINAL[c % 28];
}

/** Spellings far more common in passports than strict Revised Romanization for given-name syllables. */
const GIVEN: Record<string, string> = { 수: 'soo', 희: 'hee', 훈: 'hoon', 윤: 'yoon', 주: 'joo', 우: 'woo', 영: 'young', 성: 'sung', 정: 'jung', 현: 'hyun', 형: 'hyung', 명: 'myung', 경: 'kyung', 근: 'keun', 규: 'kyu', 구: 'koo', 석: 'seok' };

const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

/** "홍길동" → "Gil-dong Hong"; null when the text is not a 2–5 syllable Hangul name. */
export function romaniseName(ko: string): string | null {
  const name = ko.replace(/\s+/g, '');
  if (!/^[가-힣]{2,5}$/.test(name)) return null;
  // two-syllable family names: always in 4-syllable names; in 3-syllable names only the unambiguous ones (선우 could be 선 + 우X)
  const pair = name.slice(0, 2);
  const two = FAMILY[pair] && (name.length >= 4 || ['남궁', '황보', '제갈', '독고'].includes(pair)) ? 2 : 1;
  const fam = name.slice(0, two), given = name.slice(two);
  const family = FAMILY[fam] ?? cap([...fam].map(syllable).join(''));
  const g = [...given].map((ch) => GIVEN[ch] ?? syllable(ch));
  return `${cap(g.join('-'))} ${family}`;
}
