/**
 * All supported countries, in the order they appear in the country picker.
 *
 * getCountry() falls back to the UK when an id is unknown (for example from an old backup).
 */
import type { CountryId, CountryProfile } from '../../types';
import { uk } from './uk';
import { us } from './us';
import { ca } from './ca';
import { au } from './au';
import { nz } from './nz';

export const COUNTRIES: CountryProfile[] = [uk, us, ca, au, nz];
/** A country by id; unknown or missing ids give the UK. */
export const getCountry = (id: CountryId | string | undefined): CountryProfile => COUNTRIES.find((c) => c.id === id) ?? uk;
