import {isbot} from 'isbot';
import {ID_DOMAIN, PRIMARY_DOMAIN} from './domain';

// Countries whose Shopify market serves Arabic (mirrors getDefaultLanguageForCountry in i18n.ts)
const ARABIC_MARKETS = new Set(['AE', 'SA', 'QA', 'KW', 'BH', 'OM', 'EG', 'JO', 'LB']);

/**
 * Mirrors the Shopify Markets setup: Indonesia -> revenleather.id, Arabic-speaking
 * markets -> revenleather.com/ar, every other market -> revenleather.com. Returns the URL a first-time human
 * visitor should be sent to, or null to serve the request as-is.
 *
 * Never redirects: crawlers (each domain must stay indexable), non-GET or
 * non-document requests, explicit choices (?country / ?lang, or a session
 * country written by the switcher), or visitors who already hold a cart here.
 */
export function getMarketRedirect(
  request: Request,
  session: {country?: unknown; cartId?: unknown},
): string | null {
  const url = new URL(request.url);
  const host = url.hostname.replace(/^www\./, '');
  if (host !== PRIMARY_DOMAIN && host !== ID_DOMAIN) return null;
  if (request.method !== 'GET') return null;
  if (!request.headers.get('accept')?.includes('text/html')) return null;
  if (url.searchParams.has('country') || url.searchParams.has('lang')) return null;
  if (session.country || session.cartId) return null;
  if (isbot(request.headers.get('user-agent'))) return null;

  const geo = (
    request.headers.get('oxygen-buyer-country') ||
    request.headers.get('cf-ipcountry') ||
    ''
  ).toUpperCase();
  if (!/^[A-Z]{2}$/.test(geo)) return null;

  const target = geo === 'ID' ? ID_DOMAIN : PRIMARY_DOMAIN;
  const isArabicPath = /^\/ar(?=\/|$)/.test(url.pathname);
  // Arabic-speaking markets land on the /ar subfolder of revenleather.com
  const wantsArabic = target === PRIMARY_DOMAIN && ARABIC_MARKETS.has(geo);
  if (target === host && (!wantsArabic || isArabicPath)) return null;

  if (target === ID_DOMAIN) url.pathname = url.pathname.replace(/^\/ar(?=\/|$)/, '') || '/';
  else if (wantsArabic && !isArabicPath) url.pathname = `/ar${url.pathname === '/' ? '' : url.pathname}`;

  url.protocol = 'https:';
  url.hostname = target;
  url.port = '';
  return url.toString();
}
