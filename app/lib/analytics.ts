/**
 * Ad-platform signal layer for the Hydrogen storefront.
 *
 * Responsibility split (Shopify headless):
 * - Storefront (this file, via <Analytics.Provider> subscribe): PageView, ViewContent,
 *   Search, AddToCart. These happen only on Hydrogen pages, so only Hydrogen can send them.
 * - Shopify checkout (checkout.revenleather.com): InitiateCheckout, AddPaymentInfo and
 *   Purchase come from the Facebook & Instagram app and the Google & YouTube app
 *   (Web Pixels + server-side CAPI / enhanced conversions). Never fire them here,
 *   or they double count.
 * - Click IDs and UTMs ride along as hidden cart attributes, so every order keeps its
 *   ad source for offline conversion uploads and reporting.
 */

/** Hidden (underscore) cart attribute keys captured from the landing URL. */
const CLICK_PARAMS = [
  'fbclid',
  'gclid',
  'gbraid',
  'wbraid',
  'ttclid',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
] as const;

const ATTRIBUTION_COOKIE = '_rl_attr';
const ATTRIBUTION_KEYS = new Set<string>([...CLICK_PARAMS, 'landing_page', 'landed_at']);
const ATTRIBUTION_DAYS = 90;
const MAX_VALUE_LENGTH = 255;

/** Marketing consent from Shopify's Customer Privacy API (region aware). */
export function marketingAllowed(): boolean {
  try {
    return Boolean((window as any).Shopify?.customerPrivacy?.marketingAllowed?.());
  } catch {
    return false;
  }
}

function rootCookieDomain(hostname: string): string {
  const match = hostname.match(/(?:^|\.)(revenleather\.(?:com|id))$/);
  return match ? `; domain=.${match[1]}` : '';
}

/**
 * Persists the landing click IDs / UTMs (last click wins) in a first-party cookie on
 * the root domain. Runs only after marketing consent.
 */
export function captureAttribution(): void {
  if (typeof window === 'undefined' || !marketingAllowed()) return;
  const params = new URLSearchParams(window.location.search);
  const found: Record<string, string> = {};
  for (const key of CLICK_PARAMS) {
    const value = params.get(key)?.trim();
    if (value) found[key] = value.slice(0, MAX_VALUE_LENGTH);
  }
  if (!Object.keys(found).length) return;

  found.landing_page = `${window.location.origin}${window.location.pathname}`.slice(0, MAX_VALUE_LENGTH);
  found.landed_at = new Date().toISOString();
  document.cookie =
    `${ATTRIBUTION_COOKIE}=${encodeURIComponent(JSON.stringify(found))}; path=/; ` +
    `max-age=${ATTRIBUTION_DAYS * 86400}; samesite=lax; secure${rootCookieDomain(window.location.hostname)}`;
}

function readCookie(cookieHeader: string, name: string): string | null {
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return null;
  }
}

/**
 * Server side: cart attributes built from attribution cookies (_fbp/_fbc are set by
 * the Meta pixel, _rl_attr by captureAttribution). Keys are underscore-prefixed so
 * Shopify hides them from the buyer at checkout but keeps them on the order.
 *
 * lazy: cartAttributesUpdate replaces the whole attribute list; this storefront writes
 * no other cart-level attributes, so sending the full set is safe. Merge with
 * cart.attributes first if another cart-level attribute is ever added.
 */
export function getAttributionAttributes(request: Request): Array<{key: string; value: string}> {
  const cookieHeader = request.headers.get('cookie') || '';
  const attrs: Array<{key: string; value: string}> = [];

  for (const name of ['_fbp', '_fbc', '_gcl_aw', '_ttp']) {
    const value = readCookie(cookieHeader, name);
    if (value) attrs.push({key: name, value: value.slice(0, MAX_VALUE_LENGTH)});
  }

  const raw = readCookie(cookieHeader, ATTRIBUTION_COOKIE);
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      for (const [key, value] of Object.entries(parsed)) {
        if (typeof value === 'string' && ATTRIBUTION_KEYS.has(key) && value) {
          attrs.push({key: `_${key}`, value: value.slice(0, MAX_VALUE_LENGTH)});
        }
      }
    } catch {
      // ignore malformed cookie
    }
  }
  return attrs;
}

/** Numeric ID from a Shopify GID (gid://shopify/ProductVariant/123 -> 123). */
export function numericId(gid?: string | null): string {
  // CartLine GIDs carry `?cart=<token>`; never leak it into event IDs.
  return String(gid || '').split('?')[0].split('/').pop() || '';
}

/**
 * Item IDs must equal the catalog IDs the Shopify sales-channel apps sync:
 * Meta catalog uses the variant ID, Google Merchant Center uses
 * shopify_{COUNTRY}_{productId}_{variantId}.
 */
export function metaContentId(variantGid: string): string {
  return numericId(variantGid);
}

export function googleItemId(country: string, productGid: string, variantGid: string): string {
  return `shopify_${country}_${numericId(productGid)}_${numericId(variantGid)}`;
}

let metaLoaded = false;
let googleLoaded = false;

/** Loads the Meta pixel (same pixel/dataset as the Facebook & Instagram app). */
export function ensureMetaPixel(pixelId: string): boolean {
  if (!pixelId || typeof window === 'undefined') return false;
  if (metaLoaded) return true;
  const w = window as any;
  if (!w.fbq) {
    const fbq: any = function (...args: unknown[]) {
      fbq.callMethod ? fbq.callMethod(...args) : fbq.queue.push(args);
    };
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.queue = [];
    w.fbq = fbq;
    w._fbq = fbq;
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);
  }
  // Events are sent explicitly from the Hydrogen analytics bus; skip Meta's automatic
  // button/microdata scanning, which only adds main-thread work.
  w.fbq('set', 'autoConfig', false, pixelId);
  w.fbq('init', pixelId);
  metaLoaded = true;
  return true;
}

/** Loads gtag.js once with Consent Mode v2 granted (called only after consent). */
export function ensureGoogleTag(tagIds: string[]): boolean {
  const [tagId] = tagIds;
  if (!tagId || typeof window === 'undefined') return false;
  if (googleLoaded) return true;
  const w = window as any;
  w.dataLayer = w.dataLayer || [];
  w.gtag =
    w.gtag ||
    function gtag() {
      // gtag requires the arguments object, not an array
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer.push(arguments);
    };
  w.gtag('consent', 'default', {
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'granted',
    analytics_storage: 'granted',
  });
  w.gtag('js', new Date());
  // send_page_view false: page views are sent from the Hydrogen page_viewed event.
  for (const id of tagIds) w.gtag('config', id, {send_page_view: false});
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(tagId)}`;
  document.head.appendChild(script);
  googleLoaded = true;
  return true;
}

export function fbq(...args: unknown[]) {
  (window as any).fbq?.(...args);
}

export function gtag(...args: unknown[]) {
  (window as any).gtag?.(...args);
}
