/**
 * Published CV guidance for every supported country, keyed by country id.
 */
import type { CountryId, CountryStandards } from '../../types';
import { ukStandards } from './uk';
import { usStandards } from './us';
import { caStandards } from './ca';
import { auStandards } from './au';
import { nzStandards } from './nz';

export const STANDARDS: Record<CountryId, CountryStandards> = { uk: ukStandards, us: usStandards, ca: caStandards, au: auStandards, nz: nzStandards };
/** The standards for a country; unknown or missing ids give the UK. */
export const getStandards = (id: CountryId | undefined): CountryStandards => STANDARDS[id ?? 'uk'] ?? ukStandards;
