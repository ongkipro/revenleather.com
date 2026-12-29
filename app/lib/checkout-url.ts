export const CHECKOUT_DOMAIN = 'checkout.revenleather.com';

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
