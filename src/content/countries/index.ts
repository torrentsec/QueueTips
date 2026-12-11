import type { CountryId, CountryProfile } from '../../types';
import { uk } from './uk';
import { us } from './us';
import { ca } from './ca';
import { au } from './au';
import { nz } from './nz';

export const COUNTRIES: CountryProfile[] = [uk, us, ca, au, nz];
export const getCountry = (id: CountryId | string | undefined): CountryProfile => COUNTRIES.find((c) => c.id === id) ?? uk;
