/**
 * Domain constants and routing utilities for Reven Leather
 * Global/US: revenleather.com
 * Indonesia: revenleather.id
 * Checkout: checkout.revenleather.com
 * Account: account.revenleather.com
 */

import brandLogoUrl from '~/assets/logo.webp?url';

export const PRIMARY_DOMAIN = 'revenleather.com';
export const PRIMARY_URL = 'https://revenleather.com';

export const ID_DOMAIN = 'revenleather.id';
export const ID_URL = 'https://revenleather.id';

export const CHECKOUT_DOMAIN = 'checkout.revenleather.com';
export const ACCOUNT_URL = 'https://account.revenleather.com';

/**
 * Resolves the authoritative base URL according to market domain architecture
 */
export function getBaseUrl(request?: Request | string, country?: string, language?: string): string {
  if (typeof request === 'string') {
    try {
      const url = new URL(request);
      if (url.hostname.includes('localhost') || url.hostname.includes('127.0.0.1')) {
        return url.origin;
      }
      if (url.hostname.endsWith('.id') || url.hostname.includes('revenleather.id')) {
        return ID_URL;
      }
    } catch {
      // ignore
    }
  } else if (request && 'url' in request) {
    try {
      const url = new URL(request.url);
      if (url.hostname.includes('localhost') || url.hostname.includes('127.0.0.1')) {
        return url.origin;
      }
      if (url.hostname.endsWith('.id') || url.hostname.includes('revenleather.id')) {
        return ID_URL;
      }
    } catch {
      // ignore
    }
  }

  // The page language decides the URL family (Shopify Markets): ID -> .id, AR -> .com/ar
  const lang = language?.toUpperCase();
  if (lang === 'ID' || (!lang && country?.toUpperCase() === 'ID')) {
    return ID_URL;
  }

  // Arabic market lives in the /ar subfolder of revenleather.com (Shopify Markets)
  if (lang === 'AR') {
    return `${PRIMARY_URL}/ar`;
  }

  return PRIMARY_URL;
}

/**
 * Returns Google-compliant multi-market hreflang alternate link tags
 */
export function getHreflangLinks(pathname: string) {
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const pathWithoutSlash = cleanPath === '/' ? '' : cleanPath;

  return [
    {
      tagName: 'link' as const,
      rel: 'alternate',
      hrefLang: 'id',
      href: `${ID_URL}${pathWithoutSlash}`,
    },
    {
      tagName: 'link' as const,
      rel: 'alternate',
      hrefLang: 'id-ID',
      href: `${ID_URL}${pathWithoutSlash}`,
    },
    {
      tagName: 'link' as const,
      rel: 'alternate',
      hrefLang: 'en',
      href: `${PRIMARY_URL}${pathWithoutSlash}`,
    },
    {
      tagName: 'link' as const,
      rel: 'alternate',
      hrefLang: 'ar',
      href: `${PRIMARY_URL}/ar${pathWithoutSlash}`,
    },
    {
      tagName: 'link' as const,
      rel: 'alternate',
      hrefLang: 'x-default',
      href: `${PRIMARY_URL}${pathWithoutSlash}`,
    },
  ];
}

/**
 * Ensures checkout URLs route through the dedicated checkout.revenleather.com domain.
 * Shopify returns the market domain (revenleather.com / revenleather.id) as the
 * checkout host, but both serve Hydrogen, so /cart/c/* there is a 404. Only the
 * checkout subdomain reaches Shopify checkout (verified live for ID and US markets).
 */
export function formatCheckoutUrl(rawCheckoutUrl?: string | null): string {
  if (!rawCheckoutUrl) return '';
  try {
    const url = new URL(rawCheckoutUrl);
    url.hostname = CHECKOUT_DOMAIN;
    url.protocol = 'https:';
    return url.toString();
  } catch {
    return rawCheckoutUrl;
  }
}


/** Official customer-service number for WhatsApp and calls (confirmed by the owner 2026-11-10). */
export const WHATSAPP_NUMBER = '62895342749924';
export const PHONE_DISPLAY = '+62 895-3427-49924';
export const PHONE_TEL = 'tel:+62895342749924';

/** Official return / workshop address (Mengantar "Utama" pickup point). */
export const RETURN_ADDRESS = {
  street: 'Jl. Pahlawan I Kav. No. 9, Karang Rejo',
  district: 'Kec. Bululawang',
  city: 'Kabupaten Malang',
  region: 'Jawa Timur',
  postalCode: '65171',
  country: 'ID',
} as const;

export function whatsappUrl(message?: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}

/**
 * Resolves the bundled brand logo URL to an absolute HTTPS URL in both local dev
 * (where Vite ?url returns a root-relative path) and Shopify Oxygen CDN
 * (where Vite ?url already returns https://cdn.shopify.com/oxygen-v2/...).
 */
export function getBrandLogoUrl(baseUrl = PRIMARY_URL): string {
  if (/^https?:\/\//i.test(brandLogoUrl)) return brandLogoUrl;
  if (brandLogoUrl.startsWith('//')) return `https:${brandLogoUrl}`;
  const origin = baseUrl.replace(/\/ar\/?$/, '').replace(/\/$/, '');
  return `${origin}${brandLogoUrl.startsWith('/') ? '' : '/'}${brandLogoUrl}`;
}
