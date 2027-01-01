/**
 * Ad-platform signal layer for the Hydrogen storefront.
 *
 * Responsibility split (Shopify headless):
 * - Storefront (this file, via <Analytics.Provider> subscribe): PageView, ViewContent,
 *   Search, AddToCart. These happen only on Hydrogen pages, so only Hydrogen can send them.
 * - Each storefront Meta event is sent twice with one eventID: Pixel in the browser and
 *   Conversions API from the Oxygen worker (/api/meta-events, ~/lib/meta-capi).
 * - Shopify checkout (checkout.revenleather.com): InitiateCheckout, AddPaymentInfo and
 *   Purchase come from the Facebook & Instagram app and the Google & YouTube app
 *   (Web Pixels + server-side CAPI / enhanced conversions). Never fire them here,
 *   or they double count.
 * - Click IDs and UTMs ride along as hidden cart attributes, so every order keeps its
 *   ad source for offline conversion uploads and reporting.
 */

/**
 * Dataset "Reven Global" under BM CV Teknologi Memakmurkan Negeri (CV Teman),
 * replacing Numa Skin's 981684074759670 (updated 2027-01-02). Storefront and
 * Shopify checkout must share it, or Meta sees two half funnels.
 *
 * Associated catalogs (CV Teman):
 * - Global (Shopify sync): 1566493355290296
 * - Reven Leather Malaysia (MYR scheduled feed /feeds/meta-my.csv): 2220988508528245
 */
export const META_PIXEL_ID = '29650993914561503';

/** Contact links in CMS pages and buttons: WhatsApp and phone. */
export const CONTACT_LINK_SELECTOR =
  'a[href^="https://wa.me/"], a[href^="https://api.whatsapp.com/"], a[href^="whatsapp:"], a[href^="tel:"]';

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

/** Shopify's Customer Privacy API, or null until it knows this visitor's region and choices. */
export function loadedPrivacyApi(): any {
  const privacy = (window as any).Shopify?.customerPrivacy;
  // Until then its methods answer "allowed" for everyone.
  return privacy?.consentStatus === 'loaded' ? privacy : null;
}

/**
 * "Do not sell or share": chosen on the opt-out page, or sent by the browser as Global Privacy
 * Control. Shopify reads that signal once at start-up, when Hydrogen does not know the region
 * yet, so it goes unrecorded and has to be read here.
 */
export function dataSaleOptedOut(privacy: any): boolean {
  const signal = Boolean((navigator as any).globalPrivacyControl);
  return !privacy.saleOfDataAllowed() || (signal && privacy.saleOfDataRegion());
}

/** May this visit be shared with ad platforms? Needs marketing consent and no opt-out. */
export function marketingAllowed(): boolean {
  try {
    const privacy = loadedPrivacyApi();
    return Boolean(privacy?.marketingAllowed()) && !dataSaleOptedOut(privacy);
  } catch {
    return false;
  }
}

/** localStorage key that tells the other open tabs about an opt-out made in this one. */
export const OPT_OUT_KEY = 'rl_opt_out';

function rootCookieDomain(hostname: string): string {
  const match = hostname.match(/(?:^|\.)(revenleather\.(?:com|id))$/);
  return match ? `; domain=.${match[1]}` : '';
}

/** Where this page load started. In memory only: nothing may be stored before consent. */
let landing: {url: URL; at: Date} | null = null;

/** Call once per page load; the shopper may have moved on by the time consent is known. */
export function rememberLanding(): void {
  landing = {url: new URL(window.location.href), at: new Date()};
}

/**
 * Persists the landing click IDs / UTMs (last click wins) in a first-party cookie on
 * the root domain. Runs only after marketing consent.
 */
export function captureAttribution(): void {
  if (!landing || !marketingAllowed()) return;
  const {url, at} = landing;
  landing = null;
  const found: Record<string, string> = {};
  for (const key of CLICK_PARAMS) {
    const value = url.searchParams.get(key)?.trim();
    if (value) found[key] = value.slice(0, MAX_VALUE_LENGTH);
  }
  if (!Object.keys(found).length) return;

  found.landing_page = `${url.origin}${url.pathname}`.slice(0, MAX_VALUE_LENGTH);
  found.landed_at = at.toISOString();
  const options = `; path=/; max-age=${ATTRIBUTION_DAYS * 86400}; samesite=lax; secure${rootCookieDomain(url.hostname)}`;
  document.cookie = `${ATTRIBUTION_COOKIE}=${encodeURIComponent(JSON.stringify(found))}${options}`;

  // The Meta pixel builds _fbc from the current URL, which may have lost the click ID by now.
  // Written as is, because Meta needs it unchanged; anything but a plain token could alter the cookie.
  const fbclid = url.searchParams.get('fbclid')?.trim() || '';
  if (/^[\w.-]+$/.test(fbclid) && fbclidFromFbc(readCookie(document.cookie, '_fbc')) !== fbclid) {
    document.cookie = `_fbc=fb.1.${at.getTime()}.${fbclid}${options}`;
  }
}

/** Tells already loaded ad tags about a consent change (no-op before they load). */
export function updateAdConsent(granted: boolean): void {
  const value = granted ? 'granted' : 'denied';
  gtag('consent', 'update', {ad_storage: value, ad_user_data: value, ad_personalization: value});
  fbq('consent', granted ? 'grant' : 'revoke');
}

const AD_COOKIES = /^(_fbp|_fbc|_ttp|_gcl_\w+)$/;

/**
 * Drops the ad cookies of a visitor who opted out; they would otherwise still reach new
 * cart attributes and the checkout URL. marketingAllowed() already stops new events.
 */
export function clearAdCookies(): void {
  const domain = rootCookieDomain(window.location.hostname);
  for (const pair of document.cookie.split(';')) {
    const name = pair.split('=')[0].trim();
    if (!AD_COOKIES.test(name) && name !== ATTRIBUTION_COOKIE && name !== VISITOR_COOKIE) continue;
    document.cookie = `${name}=; path=/; max-age=0`;
    if (domain) document.cookie = `${name}=; path=/; max-age=0${domain}`;
  }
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

/** fbclid inside an _fbc cookie value (fb.<subdomain>.<ms>.<fbclid>). */
export function fbclidFromFbc(fbc?: string | null): string | null {
  const parts = String(fbc || '').split('.');
  return parts.length >= 4 && parts[0] === 'fb' ? parts.slice(3).join('.') || null : null;
}

/**
 * Carries the Meta click ID to Shopify checkout. revenleather.id cookies never reach
 * checkout.revenleather.com, so the app's checkout pixel only sees the click when
 * fbclid is in the checkout URL (verified 2026-12-05: _fbc set on checkout with it,
 * empty without). _fbc exists only after marketing consent, so no consent check here.
 */
export function withCheckoutClickId(checkoutUrl: string, cookieHeader?: string | null): string {
  if (!checkoutUrl || !cookieHeader) return checkoutUrl;
  const fbclid = fbclidFromFbc(readCookie(cookieHeader, '_fbc'));
  if (!fbclid) return checkoutUrl;
  try {
    const url = new URL(checkoutUrl);
    if (!url.searchParams.has('fbclid')) url.searchParams.set('fbclid', fbclid);
    return url.toString();
  } catch {
    return checkoutUrl;
  }
}

/**
 * Pixel event plus its Conversions API copy, sharing one eventID so Meta keeps one.
 * Call only after marketingAllowed() and once ensureMetaPixel() resolved true.
 */
export function metaTrack(eventName: string, customData?: Record<string, unknown>, eventId?: string) {
  const id = eventId || `${eventName.toLowerCase()}_${crypto.randomUUID()}`;
  fbq('track', eventName, customData || {}, {eventID: id});
  const body = JSON.stringify({
    events: [{event_name: eventName, event_id: id, event_source_url: window.location.href, custom_data: customData}],
  });
  try {
    if (!navigator.sendBeacon?.('/api/meta-events', new Blob([body], {type: 'application/json'}))) {
      void fetch('/api/meta-events', {method: 'POST', body, keepalive: true, headers: {'content-type': 'application/json'}});
    }
  } catch {
    // the Pixel copy already went out
  }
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

let calm: Promise<void> | null = null;

/**
 * The ad tags block a phone for seconds, so their files wait: until just after the first touch, or
 * 4 seconds after the page has loaded. Nothing else waits: events queue up here in order, and the
 * Conversions API copy of a Meta event leaves at once.
 */
function whenCalm(): Promise<void> {
  return (calm ??= new Promise((resolve) => {
    const wait = (ms: number) => () => void setTimeout(resolve, ms);
    for (const type of ['pointerdown', 'keydown', 'scroll']) {
      window.addEventListener(type, wait(1000), {once: true, passive: true, capture: true});
    }
    if (document.readyState === 'complete') wait(4000)();
    else window.addEventListener('load', wait(4000), {once: true});
  }));
}

function loadScript(src: string) {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

/** Ad-click visits load Meta Pixel immediately so _fbp and browser events are not lost on fast taps. */
export function shouldLoadMetaImmediately(search: string): boolean {
  return /[?&]fbclid=/.test(search);
}

let metaReady: Promise<boolean> | null = null;
let googleLoaded = false;

/** First-party visitor ID behind Meta external_id (no account on most visits). */
export const VISITOR_COOKIE = '_rl_vid';
const VISITOR_DAYS = 365;
export const VISITOR_ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

/** Lowercase hex SHA-256 (Web Crypto: browser, Oxygen worker and Node alike). */
export async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Returns the visitor ID, minting it on first consented visit. Root-domain cookie so
 * revenleather.com and its subdomains share it; the server reads the same cookie, so
 * Pixel and CAPI hash the same value. Never taken from the URL.
 */
function ensureVisitorId(): string | null {
  const existing = readCookie(document.cookie, VISITOR_COOKIE);
  if (existing && VISITOR_ID_PATTERN.test(existing)) return existing;
  const id = crypto.randomUUID();
  document.cookie =
    `${VISITOR_COOKIE}=${id}; path=/; max-age=${VISITOR_DAYS * 86400}; samesite=lax; secure` +
    rootCookieDomain(window.location.hostname);
  return id;
}

/**
 * Loads the Meta pixel (same dataset as the Facebook & Instagram app) once, initialised
 * with the hashed external_id. Resolves in call order, so queued events keep their order.
 * Call only after marketingAllowed().
 */
export function ensureMetaPixel(pixelId: string): Promise<boolean> {
  if (!pixelId || typeof window === 'undefined') return Promise.resolve(false);
  return (metaReady ??= initMetaPixel(pixelId));
}

async function initMetaPixel(pixelId: string): Promise<boolean> {
  const w = window as any;
  if (!w.fbq) {
    const fbq: any = function (...args: unknown[]) {
      fbq.callMethod ? fbq.callMethod(...args) : fbq.queue.push(args);
    };
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    // Otherwise fbevents sends its own PageView on every URL change (even a colour pick),
    // without our eventID, so it never dedupes with the server copy.
    fbq.disablePushState = true;
    // ...and it drops every PageView after the first, which would lose ours on client navigation.
    fbq.allowDuplicatePageViews = true;
    fbq.queue = [];
    w.fbq = fbq;
    w._fbq = fbq;
    const pixelSrc = 'https://connect.facebook.net/en_US/fbevents.js';
    if (shouldLoadMetaImmediately(window.location.search)) loadScript(pixelSrc);
    else void whenCalm().then(() => loadScript(pixelSrc));
  }
  // Events are sent explicitly from the Hydrogen analytics bus; skip Meta's automatic
  // button/microdata scanning, which only adds main-thread work.
  w.fbq('set', 'autoConfig', false, pixelId);
  // fbevents passes 64-hex values through unhashed, so both legs carry this exact string.
  const visitorId = ensureVisitorId();
  const externalId = visitorId ? await sha256Hex(visitorId).catch(() => null) : null;
  w.fbq('init', pixelId, externalId ? {external_id: externalId} : {});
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
  const src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(tagId)}`;
  // gtag reads the Google click ID from the address. A landing page keeps its address until
  // checkout; elsewhere the shopper may move on within seconds, so the tag cannot wait.
  const {pathname, search} = window.location;
  if (/[?&](gclid|gbraid|wbraid)=/.test(search) && !pathname.startsWith('/lp/')) loadScript(src);
  else void whenCalm().then(() => loadScript(src));
  googleLoaded = true;
  return true;
}

export function fbq(...args: unknown[]) {
  (window as any).fbq?.(...args);
}

export function gtag(...args: unknown[]) {
  (window as any).gtag?.(...args);
}
