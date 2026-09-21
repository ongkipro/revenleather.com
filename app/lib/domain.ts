/**
 * Domain constants and routing utilities for Reven Leather
 * Primary: revenleather.com
 * Checkout: checkout.revenleather.com
 * Account: account.revenleather.com
 */

export const PRIMARY_DOMAIN = 'revenleather.com';
export const PRIMARY_URL = 'https://revenleather.com';

export const CHECKOUT_DOMAIN = 'checkout.revenleather.com';
export const CHECKOUT_URL = 'https://checkout.revenleather.com';

export const ACCOUNT_DOMAIN = 'account.revenleather.com';
export const ACCOUNT_URL = 'https://account.revenleather.com';

/**
 * Ensures checkout URLs route through the dedicated checkout.revenleather.com domain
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

/**
 * Generates customer account links pointing to account.revenleather.com
 */
export function getAccountUrl(path = ''): string {
  if (!path || path === '/') return ACCOUNT_URL;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${ACCOUNT_URL}${cleanPath}`;
}
