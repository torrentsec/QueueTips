/**
 * Money formatting
 * ================
 *
 * Approximate amounts for a CV: British style "c. £1.2m", North American style "~$1.2M".
 * Rounded on purpose: an exact figure converted from won would claim more precision than it has.
 */

/**
 * Write an amount approximately: 1,234,567 with £ → "c. £1.2m"; with $ in North America → "~$1.2M".
 * Units are k, m and bn (K, M and B in North America); small amounts are written in full.
 */
export function fmtMoney(v: number, symbol: string, northAmerican: boolean): string {
  const [n, u] = v >= 1e11 ? [Math.round(v / 1e9), 'bn'] : v >= 1e9 ? [+(v / 1e9).toFixed(1), 'bn'] : v >= 1e8 ? [Math.round(v / 1e6), 'm'] : v >= 1e6 ? [+(v / 1e6).toFixed(1), 'm']
    : v >= 1e4 ? [Math.round(v / 1e3), 'k'] : [Math.round(v), ''];
  const num = u ? `${n}${northAmerican ? (u === 'bn' ? 'B' : u.toUpperCase()) : u}` : (n as number).toLocaleString('en-GB');
  return northAmerican ? `~${symbol}${num}` : `c. ${symbol}${num}`;
}
/** The US and Canada write amounts as "~$1.2M"; elsewhere "c. £1.2m". */
export const isNorthAmerican = (countryId: string): boolean => countryId === 'us' || countryId === 'ca';
