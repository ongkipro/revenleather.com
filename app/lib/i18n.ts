import type {I18nBase} from '@shopify/hydrogen';
import type {AppSession} from '~/lib/session';

export type LanguageCode = 'EN' | 'ID' | 'AR';

export interface I18nLocale extends I18nBase {
  language: LanguageCode;
  country: I18nBase['country'];
  dir: 'ltr' | 'rtl';
}

export const DEFAULT_LOCALE: I18nLocale = {
  language: 'EN',
  country: 'US',
  dir: 'ltr',
};

export const COUNTRY_REGEX = /^[A-Z]{2}$/;
export const LANGUAGE_REGEX = /^(EN|ID|AR)$/i;

export interface SupportedLanguage {
  code: LanguageCode;
  name: string;
  localName: string;
  flag: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LANGUAGES: SupportedLanguage[] = [
  {code: 'EN', name: 'English', localName: 'English (US)', flag: '🇺🇸', dir: 'ltr'},
  {code: 'ID', name: 'Indonesian', localName: 'Bahasa Indonesia', flag: '🇮🇩', dir: 'ltr'},
  {code: 'AR', name: 'Arabic', localName: 'العربية (Arabic)', flag: '🇦🇪', dir: 'rtl'},
];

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
  defaultLang?: LanguageCode;
}

export const POPULAR_COUNTRIES: SupportedCountry[] = [
  {code: 'US', name: 'United States', currency: 'USD', symbol: '$', flag: '🇺🇸', defaultLang: 'EN'},
  {code: 'ID', name: 'Indonesia', currency: 'IDR', symbol: 'Rp', flag: '🇮🇩', defaultLang: 'ID'},
  {code: 'AE', name: 'United Arab Emirates', currency: 'AED', symbol: 'AED', flag: '🇦🇪', defaultLang: 'AR'},
  {code: 'SA', name: 'Saudi Arabia', currency: 'SAR', symbol: 'SAR', flag: '🇸🇦', defaultLang: 'AR'},
  {code: 'QA', name: 'Qatar', currency: 'QAR', symbol: 'QAR', flag: '🇶🇦', defaultLang: 'AR'},
  {code: 'KW', name: 'Kuwait', currency: 'KWD', symbol: 'KD', flag: '🇰🇼', defaultLang: 'AR'},
  {code: 'GB', name: 'United Kingdom', currency: 'GBP', symbol: '£', flag: '🇬🇧', defaultLang: 'EN'},
  {code: 'DE', name: 'Germany', currency: 'EUR', symbol: '€', flag: '🇩🇪', defaultLang: 'EN'},
  {code: 'FR', name: 'France', currency: 'EUR', symbol: '€', flag: '🇫🇷', defaultLang: 'EN'},
  {code: 'AU', name: 'Australia', currency: 'AUD', symbol: 'A$', flag: '🇦🇺', defaultLang: 'EN'},
  {code: 'CA', name: 'Canada', currency: 'CAD', symbol: 'CA$', flag: '🇨🇦', defaultLang: 'EN'},
  {code: 'SG', name: 'Singapore', currency: 'SGD', symbol: 'S$', flag: '🇸🇬', defaultLang: 'EN'},
  {code: 'JP', name: 'Japan', currency: 'JPY', symbol: '¥', flag: '🇯🇵', defaultLang: 'EN'},
  {code: 'MY', name: 'Malaysia', currency: 'MYR', symbol: 'RM', flag: '🇲🇾', defaultLang: 'EN'},
  {code: 'NL', name: 'Netherlands', currency: 'EUR', symbol: '€', flag: '🇳🇱', defaultLang: 'EN'},
  {code: 'IT', name: 'Italy', currency: 'EUR', symbol: '€', flag: '🇮🇹', defaultLang: 'EN'},
  {code: 'ES', name: 'Spain', currency: 'EUR', symbol: '€', flag: '🇪🇸', defaultLang: 'EN'},
  {code: 'CH', name: 'Switzerland', currency: 'CHF', symbol: 'CHF', flag: '🇨🇭', defaultLang: 'EN'},
  {code: 'NZ', name: 'New Zealand', currency: 'NZD', symbol: 'NZ$', flag: '🇳🇿', defaultLang: 'EN'},
];

export function getDefaultLanguageForCountry(countryCode: string): LanguageCode {
  const upper = countryCode.toUpperCase();
  if (upper === 'ID') return 'ID';
  if (['AE', 'SA', 'QA', 'KW', 'BH', 'OM', 'EG', 'JO', 'LB'].includes(upper)) return 'AR';
  return 'EN';
}

/**
 * Validates whether a specific language is officially published and supported
 * for a given country market to prevent cross-market catalog leakage.
 */
export function isLanguageSupportedForCountry(
  language: LanguageCode,
  countryCode: string,
): boolean {
  const upper = countryCode.toUpperCase();
  if (upper === 'ID') return language === 'ID' || language === 'EN';
  if (['AE', 'SA', 'QA', 'KW', 'BH', 'OM', 'EG', 'JO', 'LB'].includes(upper)) {
    return language === 'AR' || language === 'EN';
  }
  return language === 'EN';
}

/**
 * Resolves the buyer's locale dynamically with strict market isolation:
 * 1. URL search parameter (?country=XX & ?lang=YY)
 * 2. Country-to-Language coupling (e.g. ID -> ID, AE/SA -> AR, US/Global -> EN)
 * 3. Session cookie (user's explicit selection validated against country)
 * 4. Oxygen / Cloudflare Geolocation Edge headers
 * 5. Fallback to US / EN
 */
export function getLocaleFromRequest(
  request: Request,
  session?: AppSession,
): I18nLocale {
  const url = new URL(request.url);
  const queryCountry = url.searchParams.get('country')?.toUpperCase();
  const rawLang = url.searchParams.get('lang') || url.searchParams.get('locale');
  const queryLang = rawLang?.toUpperCase() as LanguageCode | undefined;

  let country: string | undefined;
  let language: LanguageCode | undefined;

  // 1. Process explicit query country
  if (queryCountry && COUNTRY_REGEX.test(queryCountry)) {
    country = queryCountry;
  }

  // 2. Process query language: if language strictly implies a native market, bind country if absent
  if (queryLang && LANGUAGE_REGEX.test(queryLang)) {
    if (!country) {
      if (queryLang === 'ID') {
        country = 'ID';
      } else if (queryLang === 'AR') {
        country = 'AE';
      }
    }
  }

  // 3. Detect country from domain / hostname (e.g. revenleather.id -> ID)
  if (!country) {
    const host = url.hostname.toLowerCase();
    if (host.endsWith('.id') || host.includes('revenleather.id')) {
      country = 'ID';
    }
  }

  // 4. Read country from session if not in query or domain
  if (!country) {
    const sessionCountry = session?.get('country');
    if (
      sessionCountry &&
      typeof sessionCountry === 'string' &&
      COUNTRY_REGEX.test(sessionCountry)
    ) {
      country = sessionCountry;
    }
  }

  // 5. Fallback to Edge Geolocation headers (Cloudflare, Oxygen) if country unknown
  if (!country) {
    const headerCountry =
      request.headers.get('cf-ipcountry')?.toUpperCase() ||
      request.headers.get('oxygen-buyer-country')?.toUpperCase() ||
      request.headers.get('x-country-code')?.toUpperCase();

    if (headerCountry && COUNTRY_REGEX.test(headerCountry)) {
      country = headerCountry;
    }
  }

  // 6. Fallback to browser Accept-Language header if still unresolved
  if (!country) {
    const acceptLang = request.headers.get('accept-language')?.toLowerCase() || '';
    if (acceptLang.startsWith('id') || acceptLang.includes(',id')) {
      country = 'ID';
    } else if (acceptLang.startsWith('ar') || acceptLang.includes(',ar')) {
      country = 'AE';
    }
  }

  const finalCountry = country || DEFAULT_LOCALE.country;

  // 5. Determine Language with Strict Market Support Validation
  // Case A: Explicit query lang is valid for this country
  if (queryLang && LANGUAGE_REGEX.test(queryLang) && isLanguageSupportedForCountry(queryLang, finalCountry)) {
    language = queryLang;
  } else if (queryCountry && !queryLang) {
    // When a country is explicitly specified in the URL without a language, lock directly to that country's native language
    language = getDefaultLanguageForCountry(finalCountry);
  } else if (!language && session) {
    // Case B: Session lang is valid for this country during regular browsing
    const sessionLang = session.get('language');
    if (
      sessionLang &&
      typeof sessionLang === 'string' &&
      LANGUAGE_REGEX.test(sessionLang)
    ) {
      const parsedLang = sessionLang.toUpperCase() as LanguageCode;
      if (isLanguageSupportedForCountry(parsedLang, finalCountry)) {
        language = parsedLang;
      }
    }
  }

  // Case C: Fallback to the country's native default language
  const finalLanguage = language || getDefaultLanguageForCountry(finalCountry);

  // Persist only an explicit buyer choice (URL params written by the country switcher).
  // Geo/domain guesses must stay guesses, and unchanged values must not emit Set-Cookie.
  if (session && (queryCountry || queryLang)) {
    if (session.get('country') !== finalCountry) session.set('country', finalCountry);
    if (session.get('language') !== finalLanguage) session.set('language', finalLanguage);
  }

  const dir: 'ltr' | 'rtl' = finalLanguage === 'AR' ? 'rtl' : 'ltr';

  return {
    country: finalCountry as I18nBase['country'],
    language: finalLanguage,
    dir,
  };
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
