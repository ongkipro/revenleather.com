/**
 * Shopify Web Pixels & Meta Ads Signal Engine (Pixel + CAPI Attribution Bridge)
 * - Captures & persists first-party _fbp and _fbc (from fbclid) across root domain (.revenleather.com / .revenleather.id)
 *   so checkout.revenleather.com and Shopify Order Webhooks receive attribution cookies.
 * - Normalizes Shopify GIDs to numeric catalog IDs for 1:1 Meta Catalog matching.
 * - Emits deterministic eventID on every fbq('track', ..., {eventID}) call for Pixel + CAPI deduplication.
 */

function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

/**
 * Server-side helper to extract _fbp and _fbc cookies from incoming Request
 * so they can be persisted into Shopify Cart Attributes for Order Webhooks / CAPI.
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

export function extractShopifyNumericId(gidOrId: string): string {
  if (!gidOrId) return '';
  return gidOrId.replace(/^gid:\/\/shopify\/[^/]+\//, '');
}

export function generateEventId(prefix: string, entityId?: string): string {
  const cleanId = entityId ? extractShopifyNumericId(entityId) : 'evt';
  const rand = Math.random().toString(36).slice(2, 9);
  return `${prefix}_${cleanId}_${Date.now()}_${rand}`;
}

/**
 * Captures fbclid from landing URL and persists _fbc & _fbp on the root domain
 * so cookies survive handoff to checkout.revenleather.com.
 */
export function captureMetaAttribution(): {fbp: string | null; fbc: string | null} {
  if (typeof window === 'undefined') return {fbp: null, fbc: null};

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

/**
 * Initializes Meta Pixel (fbevents.js) once when pixelId is configured.
 */
export function initMetaPixel(pixelId?: string) {
  if (typeof window === 'undefined' || !pixelId) return;
  const w = window as any;
  if (w.fbq) return;

  const n: any = (w.fbq = function (...args: any[]) {
    if (n.callMethod) {
      n.callMethod.apply(n, args);
    } else {
      n.queue.push(args);
    }
  });
  if (!w._fbq) w._fbq = n;
  n.push = n;
  n.loaded = true;
  n.version = '2.0';
  n.queue = [];

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);

  const {fbp, fbc} = captureMetaAttribution();
  w.fbq('init', pixelId, {
    ...(fbp ? {fbp} : {}),
    ...(fbc ? {fbc} : {}),
  });
}

export function trackPageView(url?: string) {
  if (typeof window === 'undefined') return;
  captureMetaAttribution();
  const eventId = generateEventId('pv');

  if (typeof (window as any).fbq === 'function') {
    (window as any).fbq('track', 'PageView', {}, {eventID: eventId});
  }
  if (typeof (window as any).gtag === 'function' && url) {
    (window as any).gtag('event', 'page_view', {page_location: url});
  }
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
  const catalogId = extractShopifyNumericId(product.id);
  const eventId = generateEventId('vc', catalogId);
  const variantTitle =
    product.variantTitle && !product.variantTitle.toLowerCase().includes('default')
      ? product.variantTitle
      : undefined;

  const payload = {
    event_id: eventId,
    currency,
    value: product.price,
    items: [
      {
        item_id: catalogId,
        item_name: product.title,
        item_variant: variantTitle,
        item_brand: product.vendor || 'Reven Leather',
        price: product.price,
        quantity: 1,
      },
    ],
  };

  window.dispatchEvent(
    new CustomEvent('shopify:product_viewed', {detail: payload}),
  );

  if (typeof (window as any).gtag === 'function') {
    (window as any).gtag('event', 'view_item', payload);
  }

  if (typeof (window as any).fbq === 'function') {
    (window as any).fbq(
      'track',
      'ViewContent',
      {
        content_name: product.title,
        content_ids: [catalogId],
        content_type: 'product',
        contents: [{id: catalogId, quantity: 1, item_price: product.price}],
        value: product.price,
        currency,
      },
      {eventID: eventId},
    );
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
  const catalogId = extractShopifyNumericId(line.id);
  const totalValue = line.price * line.quantity;
  const eventId = generateEventId('atc', catalogId);
  const variantTitle =
    line.variantTitle && !line.variantTitle.toLowerCase().includes('default')
      ? line.variantTitle
      : undefined;

  const payload = {
    event_id: eventId,
    currency,
    value: totalValue,
    items: [
      {
        item_id: catalogId,
        item_name: line.title,
        item_variant: variantTitle,
        item_brand: 'Reven Leather',
        price: line.price,
        quantity: line.quantity,
      },
    ],
  };

  window.dispatchEvent(
    new CustomEvent('shopify:cart_updated', {detail: payload}),
  );

  if (typeof (window as any).gtag === 'function') {
    (window as any).gtag('event', 'add_to_cart', payload);
  }

  if (typeof (window as any).fbq === 'function') {
    (window as any).fbq(
      'track',
      'AddToCart',
      {
        content_name: line.title,
        content_ids: [catalogId],
        content_type: 'product',
        contents: [{id: catalogId, quantity: line.quantity, item_price: line.price}],
        value: totalValue,
        currency,
      },
      {eventID: eventId},
    );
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
  const value = cart.totalAmount || 0;
  const contentIds = (cart.itemIds || []).map(extractShopifyNumericId).filter(Boolean);
  const eventId = generateEventId('ic');

  if (typeof (window as any).fbq === 'function') {
    (window as any).fbq(
      'track',
      'InitiateCheckout',
      {
        content_ids: contentIds,
        content_type: 'product',
        num_items: cart.numItems || contentIds.length || 1,
        value,
        currency,
      },
      {eventID: eventId},
    );
  }
}
