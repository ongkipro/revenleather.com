/**
 * Shopify Customer Events (Web Pixels) & Native Facebook/Meta App Bridge
 * - Hydrogen's <Analytics.Provider> connects directly to Shopify Admin Customer Events
 *   and the official "Facebook & Instagram by Meta" Shopify App (Pixel + CAPI).
 * - This helper preserves first-party _fbp & _fbc (from fbclid) across the root domain
 *   (.revenleather.com / .revenleather.id) and forwards them into Shopify Cart Attributes
 *   so checkout.revenleather.com and Shopify's native Meta CAPI receive 100% of ad click attribution.
 */

function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

function setRootCookie(name: string, value: string, maxAgeDays = 90) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const host = window.location.hostname;
  const domainPart =
    host.endsWith('revenleather.com')
      ? '; domain=.revenleather.com'
      : host.endsWith('revenleather.id')
        ? '; domain=.revenleather.id'
        : '';
  const maxAge = maxAgeDays * 86400;
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; samesite=lax${domainPart}`;
}

/**
 * Server-side helper to extract _fbp and _fbc cookies from incoming Request
 * so they are synced to Shopify Cart Attributes for Shopify's native Meta App CAPI.
 */
export function extractMetaAttributesFromRequest(
  request: Request,
): Array<{key: string; value: string}> {
  const cookieHeader = request.headers.get('cookie') || '';
  const attrs: Array<{key: string; value: string}> = [];
  const fbpMatch = cookieHeader.match(/(?:^|;\s*)_fbp=([^;]+)/);
  const fbcMatch = cookieHeader.match(/(?:^|;\s*)_fbc=([^;]+)/);
  if (fbpMatch?.[1]) {
    attrs.push({key: '_fbp', value: decodeURIComponent(fbpMatch[1])});
  }
  if (fbcMatch?.[1]) {
    attrs.push({key: '_fbc', value: decodeURIComponent(fbcMatch[1])});
  }
  return attrs;
}

/**
 * Captures fbclid from landing URL and persists _fbc & _fbp on the root domain
 * so cookies survive handoff to checkout.revenleather.com.
 */
export function captureMetaAttribution(): {
  fbp: string | null;
  fbc: string | null;
} {
  if (typeof window === 'undefined') {
    return {fbp: null, fbc: null};
  }

  try {
    const url = new URL(window.location.href);
    const fbclid = url.searchParams.get('fbclid');
    if (fbclid && fbclid.trim().length > 0) {
      const fbcValue = `fb.1.${Date.now()}.${fbclid.trim()}`;
      setRootCookie('_fbc', fbcValue, 90);
    }

    let fbp = getCookie('_fbp');
    if (!fbp) {
      const randomDigits = Math.floor(1000000000 + Math.random() * 9000000000);
      fbp = `fb.1.${Date.now()}.${randomDigits}`;
      setRootCookie('_fbp', fbp, 90);
    }
  } catch {
    // ignore URL parsing errors
  }

  return {
    fbp: getCookie('_fbp'),
    fbc: getCookie('_fbc'),
  };
}

export function trackProductView(product: {
  id: string;
  title: string;
  price: number;
  currencyCode?: string;
  variantTitle?: string;
  vendor?: string;
}) {
  if (typeof window === 'undefined') return;
  const currency = product.currencyCode || 'USD';
  if (typeof (window as any).fbq === 'function') {
    (window as any).fbq('track', 'ViewContent', {
      content_name: product.title,
      content_ids: [product.id.replace(/^gid:\/\/shopify\/[^/]+\//, '')],
      content_type: 'product',
      value: product.price,
      currency,
    });
  }
}

export function trackAddToCart(line: {
  id: string;
  title: string;
  price: number;
  quantity: number;
  currencyCode?: string;
  variantTitle?: string;
  engravedName?: string;
}) {
  if (typeof window === 'undefined') return;
  const currency = line.currencyCode || 'USD';
  if (typeof (window as any).fbq === 'function') {
    (window as any).fbq('track', 'AddToCart', {
      content_name: line.title,
      content_ids: [line.id.replace(/^gid:\/\/shopify\/[^/]+\//, '')],
      content_type: 'product',
      value: line.price * line.quantity,
      currency,
    });
  }
}

export function trackInitiateCheckout(cart: {
  totalAmount?: number;
  currencyCode?: string;
  itemIds?: string[];
  numItems?: number;
}) {
  if (typeof window === 'undefined') return;
  const currency = cart.currencyCode || 'USD';
  if (typeof (window as any).fbq === 'function') {
    (window as any).fbq('track', 'InitiateCheckout', {
      content_type: 'product',
      value: cart.totalAmount || 0,
      currency,
    });
  }
}
