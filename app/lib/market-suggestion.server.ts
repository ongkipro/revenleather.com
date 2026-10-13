import {isbot} from 'isbot';
import {ID_DOMAIN, PRIMARY_DOMAIN} from './domain';

// Countries whose Shopify market serves Arabic (mirrors getDefaultLanguageForCountry in i18n.ts)
const ARABIC_MARKETS = new Set(['AE', 'SA', 'QA', 'KW', 'BH', 'OM', 'EG', 'JO', 'LB']);

/** Cookie written when the visitor dismisses the market suggestion banner. */
export const MARKET_BANNER_COOKIE = 'market_banner';

export interface MarketSuggestion {
  url: string;
  market: 'ID' | 'AR' | 'EN';
}

/**
 * Mirrors the Shopify Markets setup: Indonesia -> revenleather.id, Arabic-speaking
 * markets -> revenleather.com/ar, every other market -> revenleather.com.
 *
 * Google advises against forced IP redirects between language versions, so this
 * only *suggests* the matching market (rendered as a dismissible banner).
 *
 * Returns null for crawlers, non-document requests, explicit choices (?country /
 * ?lang or a switcher session country), a dismissed banner, or when the visitor
 * is already on their market URL.
 */
export function getMarketSuggestion(
  request: Request,
  session: {country?: unknown},
): MarketSuggestion | null {
  const url = new URL(request.url);
  const host = url.hostname.replace(/^www\./, '');
  if (host !== PRIMARY_DOMAIN && host !== ID_DOMAIN) return null;
  if (request.method !== 'GET') return null;
  if (!request.headers.get('accept')?.includes('text/html')) return null;
  if (url.searchParams.has('country') || url.searchParams.has('lang')) return null;
  if (session.country) return null;
  if (request.headers.get('cookie')?.includes(`${MARKET_BANNER_COOKIE}=dismissed`)) return null;
  if (isbot(request.headers.get('user-agent'))) return null;

  const geo = (
    request.headers.get('oxygen-buyer-country') ||
    request.headers.get('cf-ipcountry') ||
    ''
  ).toUpperCase();
  if (!/^[A-Z]{2}$/.test(geo)) return null;

  const target = geo === 'ID' ? ID_DOMAIN : PRIMARY_DOMAIN;
  const isArabicPath = /^\/ar(?=\/|$)/.test(url.pathname);
  const wantsArabic = target === PRIMARY_DOMAIN && ARABIC_MARKETS.has(geo);
  if (target === host && (!wantsArabic || isArabicPath)) return null;

  if (target === ID_DOMAIN) url.pathname = url.pathname.replace(/^\/ar(?=\/|$)/, '') || '/';
  else if (wantsArabic && !isArabicPath) url.pathname = `/ar${url.pathname === '/' ? '' : url.pathname}`;

  url.protocol = 'https:';
  url.hostname = target;
  url.port = '';
  // Accepting the suggestion is an explicit choice, so the target stops suggesting.
  url.searchParams.set('country', geo.toLowerCase());
  return {url: url.toString(), market: target === ID_DOMAIN ? 'ID' : wantsArabic ? 'AR' : 'EN'};
}
