import type {I18nBase} from '@shopify/hydrogen';
import type {AppSession} from '~/lib/session';

export type I18nLocale = I18nBase;

export const DEFAULT_LOCALE: I18nLocale = {
  language: 'EN',
  country: 'US',
};

export const COUNTRY_REGEX = /^[A-Z]{2}$/;

/**
 * Curated list of prominent international markets.
 * Used as fast lookup and fallback metadata for the Country / Currency Switcher.
 */
export interface SupportedCountry {
  code: string;
  name: string;
  currency: string;
  symbol: string;
  flag: string;
}

export const POPULAR_COUNTRIES: SupportedCountry[] = [
  {code: 'US', name: 'United States', currency: 'USD', symbol: '$', flag: '🇺🇸'},
  {code: 'GB', name: 'United Kingdom', currency: 'GBP', symbol: '£', flag: '🇬🇧'},
  {code: 'DE', name: 'Germany', currency: 'EUR', symbol: '€', flag: '🇩🇪'},
  {code: 'FR', name: 'France', currency: 'EUR', symbol: '€', flag: '🇫🇷'},
  {code: 'AU', name: 'Australia', currency: 'AUD', symbol: 'A$', flag: '🇦🇺'},
  {code: 'CA', name: 'Canada', currency: 'CAD', symbol: 'CA$', flag: '🇨🇦'},
  {code: 'SG', name: 'Singapore', currency: 'SGD', symbol: 'S$', flag: '🇸🇬'},
  {code: 'ID', name: 'Indonesia', currency: 'IDR', symbol: 'Rp', flag: '🇮🇩'},
  {code: 'JP', name: 'Japan', currency: 'JPY', symbol: '¥', flag: '🇯🇵'},
  {code: 'MY', name: 'Malaysia', currency: 'MYR', symbol: 'RM', flag: '🇲🇾'},
  {code: 'NL', name: 'Netherlands', currency: 'EUR', symbol: '€', flag: '🇳🇱'},
  {code: 'IT', name: 'Italy', currency: 'EUR', symbol: '€', flag: '🇮🇹'},
  {code: 'ES', name: 'Spain', currency: 'EUR', symbol: '€', flag: '🇪🇸'},
  {code: 'CH', name: 'Switzerland', currency: 'CHF', symbol: 'CHF', flag: '🇨🇭'},
  {code: 'AE', name: 'United Arab Emirates', currency: 'AED', symbol: 'AED', flag: '🇦🇪'},
  {code: 'NZ', name: 'New Zealand', currency: 'NZD', symbol: 'NZ$', flag: '🇳🇿'},
];

/**
 * Resolves the buyer's locale dynamically from:
 * 1. URL search parameter (?country=XX)
 * 2. Session cookie (user's explicit selection)
 * 3. Oxygen / Cloudflare Geolocation Edge headers
 * 4. Fallback to US
 */
export function getLocaleFromRequest(
  request: Request,
  session?: AppSession,
): I18nLocale {
  const url = new URL(request.url);
  const queryCountry = url.searchParams.get('country')?.toUpperCase();

  if (queryCountry && COUNTRY_REGEX.test(queryCountry)) {
    if (session) {
      session.set('country', queryCountry);
    }
    return {
      language: 'EN',
      country: queryCountry as I18nLocale['country'],
    };
  }

  const sessionCountry = session?.get('country');
  if (
    sessionCountry &&
    typeof sessionCountry === 'string' &&
    COUNTRY_REGEX.test(sessionCountry)
  ) {
    return {
      language: 'EN',
      country: sessionCountry as I18nLocale['country'],
    };
  }

  // Edge geolocation headers:
  // - Shopify Oxygen edge sets 'oxygen-buyer-country'
  // - Cloudflare edge sets 'cf-ipcountry'
  // - Generic proxy header 'x-country-code'
  const headerCountry =
    request.headers.get('oxygen-buyer-country')?.toUpperCase() ||
    request.headers.get('cf-ipcountry')?.toUpperCase() ||
    request.headers.get('x-country-code')?.toUpperCase();

  if (headerCountry && COUNTRY_REGEX.test(headerCountry)) {
    return {
      language: 'EN',
      country: headerCountry as I18nLocale['country'],
    };
  }

  return DEFAULT_LOCALE;
}

/**
 * Returns the regional flag emoji for a 2-letter ISO country code.
 * Example: 'US' -> 🇺🇸, 'GB' -> 🇬🇧, 'ID' -> 🇮🇩
 */
export function getCountryFlag(isoCode: string): string {
  if (!isoCode || isoCode.length !== 2) return '🌐';
  const codePoints = isoCode
    .toUpperCase()
    .split('')
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}

