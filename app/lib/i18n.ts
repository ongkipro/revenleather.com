import type {I18nBase} from '@shopify/hydrogen';
import {isbot} from 'isbot';
import type {AppSession} from '~/lib/session';

export type LanguageCode = 'EN' | 'ID' | 'AR';

export interface I18nLocale extends I18nBase {
  language: LanguageCode;
  country: I18nBase['country'];
  dir: 'ltr' | 'rtl';
}

export interface SupportedLanguage {
  code: LanguageCode;
  name: string;
  localName: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LANGUAGES: SupportedLanguage[] = [
  {code: 'EN', name: 'English', localName: 'English', dir: 'ltr'},
  {code: 'ID', name: 'Indonesian', localName: 'Bahasa Indonesia', dir: 'ltr'},
  {code: 'AR', name: 'Arabic', localName: 'العربية', dir: 'rtl'},
];

/**
 * Mirror of Shopify Admin > Markets (verified live via Storefront API `localization`
 * on 2026-11-09; handles renamed and US split out the same day). Countries outside this list cannot hold cart lines (Shopify returns
 * quantity 0), so they browse the International market (US) like Shopify itself does.
 * lazy: hand-mirrored; root loader logs drift when Shopify resolves a different country.
 */
export const SHOPIFY_MARKETS = {
  indonesia: ['ID'],
  'united-states': ['US'],
  // Malaysia and Singapore pay reven.id IDR x 2 (PRICING.md); every other non-US market x 3.
  'southeast-asia': ['MY', 'SG'],
  international: ['AT', 'AU', 'CA', 'GB', 'NZ'],
  arabic: ['AE', 'BH', 'EG', 'IQ', 'KW', 'LB', 'MA', 'OM', 'PK', 'PS', 'QA', 'SA', 'SD', 'SR', 'SS', 'TJ', 'TN', 'TZ', 'YE'],
} as const;

const MARKET_COUNTRIES = new Set<string>(Object.values(SHOPIFY_MARKETS).flat());

const DEV_HOST = /^(localhost|127\.0\.0\.1)$|\.tryhydrogen\.dev$|\.myshopify\.dev$/;

export const isDevHost = (hostname: string) => DEV_HOST.test(hostname);
export const isIndonesiaHost = (hostname: string) => /(^|\.)revenleather\.id$/.test(hostname);
/** Also matches `/ar.data`, React Router's data request for the Arabic home page. */
export const isArabicPath = (pathname: string) => /^\/ar(?=\/|\.data$|$)/.test(pathname);

/** Buyer country from Oxygen geolocation (shopify.dev Oxygen runtime headers). */
export function getGeoCountry(request: Request): string | null {
  const geo = request.headers.get('oxygen-buyer-country')?.toUpperCase();
  return geo && /^[A-Z]{2}$/.test(geo) ? geo : null;
}

/** Countries offered in the preview bar; Indonesia has its own domain. */
export const PREVIEW_COUNTRIES = Object.values(SHOPIFY_MARKETS)
  .flat()
  .filter((code) => code !== 'ID');

/**
 * `?country=MY` on revenleather.com shows the store as that country sees it, kept in the session
 * cookie until `?country=off`, `?country=ID` or the visitor's own country. Ignored for crawlers, for
 * loader and API calls (the search box sends its own `country`), and for ad feed links, which carry
 * `currency` too and must not lock a real buyer to another market.
 */
export function getPreviewCountry(request: Request, session?: AppSession): string | null {
  const url = new URL(request.url);
  if (isDevHost(url.hostname) || isIndonesiaHost(url.hostname)) return null;
  if (isbot(request.headers.get('user-agent'))) return null;

  const saved = session?.get('previewCountry') as string | undefined;
  const query = url.searchParams.get('country')?.toUpperCase();
  const isDocument = request.headers.get('accept')?.includes('text/html');
  if (!query || !isDocument || url.searchParams.has('currency')) {
    return saved && MARKET_COUNTRIES.has(saved) ? saved : null;
  }

  const next =
    MARKET_COUNTRIES.has(query) && query !== 'ID' && query !== getGeoCountry(request) ? query : null;
  if (next && next !== saved) session?.set('previewCountry', next);
  if (!next && saved) session?.unset('previewCountry');
  return next;
}

/**
 * Storefront is locked to the buyer's country: Oxygen geo decides the market,
 * there is no manual country switcher. Crawlers get the domain's default market
 * so every URL stays indexable. `?country=XX` previews another market: see
 * getPreviewCountry for revenleather.com; dev/preview hosts accept any country.
 *
 *   revenleather.id        -> Indonesia market (ID / IDR / Bahasa Indonesia)
 *   revenleather.com       -> buyer's International or Arabic market, English
 *   revenleather.com/ar    -> same market, Arabic
 */
export function getLocaleFromRequest(request: Request, session?: AppSession): I18nLocale {
  const url = new URL(request.url);
  const arabic = isArabicPath(url.pathname);

  let country: string | null = null;
  if (isDevHost(url.hostname)) {
    const queryCountry = url.searchParams.get('country')?.toUpperCase();
    const devCountry = queryCountry && /^[A-Z]{2}$/.test(queryCountry) ? queryCountry : null;
    if (devCountry && session?.get('devCountry') !== devCountry) session?.set('devCountry', devCountry);
    country = devCountry ?? (session?.get('devCountry') as string | undefined) ?? null;
  } else if (!isbot(request.headers.get('user-agent'))) {
    country = getPreviewCountry(request, session) ?? getGeoCountry(request);
  }

  if (isIndonesiaHost(url.hostname)) {
    country = 'ID';
  } else if (
    !country ||
    !MARKET_COUNTRIES.has(country) ||
    // Indonesia is served only on revenleather.id (server.ts redirects humans there).
    (country === 'ID' && !isDevHost(url.hostname))
  ) {
    country = arabic ? 'AE' : 'US';
  }

  const language: LanguageCode = country === 'ID' ? 'ID' : arabic ? 'AR' : 'EN';

  return {
    country: country as I18nBase['country'],
    language,
    dir: language === 'AR' ? 'rtl' : 'ltr',
  };
}

/**
 * Human document requests landing on the wrong market domain go to the right one:
 * Indonesian buyers -> revenleather.id, everyone else -> revenleather.com.
 * 302 + no-store because the target depends on the visitor's location.
 */
export function getMarketRedirect(request: Request, session?: AppSession): Response | null {
  if (request.method !== 'GET' && request.method !== 'HEAD') return null;
  if (!request.headers.get('accept')?.includes('text/html')) return null;
  if (isbot(request.headers.get('user-agent'))) return null;

  const url = new URL(request.url);
  const host = url.hostname.replace(/^www\./, '');
  if (host !== 'revenleather.com' && host !== 'revenleather.id') return null;

  const onIndonesia = host === 'revenleather.id';
  const query = url.searchParams.get('country')?.toUpperCase() ?? '';
  // A preview link opened on .id belongs on .com, which shows the other markets.
  const previewOnId =
    onIndonesia && query !== 'ID' && MARKET_COUNTRIES.has(query) && !url.searchParams.has('currency');
  const geo = previewOnId ? query : getGeoCountry(request);
  if (!geo) return null;
  if ((geo === 'ID') === onIndonesia) return null;
  if (!onIndonesia && getPreviewCountry(request, session)) return null;

  const target = new URL(url);
  target.protocol = 'https:';
  target.port = '';
  if (geo === 'ID') {
    target.hostname = 'revenleather.id';
    target.searchParams.delete('country');
    target.pathname = (target.pathname.replace(/^\/ar(?=\/|$)/, '') || '/').replace(/^\/+/, '/');
  } else {
    target.hostname = 'revenleather.com';
  }
  return new Response(null, {
    status: 302,
    headers: {Location: target.toString(), 'Cache-Control': 'private, no-store'},
  });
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
