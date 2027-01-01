/**
 * Server leg of the Meta storefront events (Conversions API).
 *
 * The browser sends each Pixel event with an eventID and posts the same event to
 * /api/meta-events; this module validates it and adds what only the server can
 * vouch for (IP, user agent, first-party _fbp/_fbc cookies). Meta deduplicates the
 * pair by event_name + event_id. Checkout and Purchase stay with the Facebook &
 * Instagram app, which sends its own browser + server events from Shopify checkout.
 */

import {isbot} from 'isbot';
import {sha256Hex, VISITOR_COOKIE, VISITOR_ID_PATTERN} from './analytics.ts';

// Verified against graph.facebook.com on 2026-12-05 (v27.0 live, v28.0 unknown).
export const META_GRAPH_API_VERSION = 'v27.0';

/** Storefront-only events; checkout events belong to the Shopify app. */
const STOREFRONT_EVENTS = new Set(['PageView', 'ViewContent', 'Search', 'AddToCart', 'Contact']);
const MAX_EVENTS = 5;
const MAX_TEXT = 500;
const SITE_HOST = /(?:^|\.)revenleather\.(?:com|id)$/;

export interface CapiEvent {
  event_name: string;
  event_id: string;
  event_time: number;
  event_source_url: string;
  action_source: 'website';
  user_data: Record<string, string | string[]>;
  custom_data?: Record<string, unknown>;
}

function text(value: unknown, max = MAX_TEXT): string | undefined {
  return typeof value === 'string' && value.trim() ? value.trim().slice(0, max) : undefined;
}

function readCookie(cookieHeader: string, name: string): string | undefined {
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  try {
    return match ? text(decodeURIComponent(match[1])) : undefined;
  } catch {
    return undefined; // malformed escape: skip this cookie, keep the event
  }
}

/** Only the fields the storefront sends; anything else in the body is dropped. */
function customData(input: unknown): Record<string, unknown> | undefined {
  if (!input || typeof input !== 'object') return undefined;
  const raw = input as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  const ids = Array.isArray(raw.content_ids)
    ? raw.content_ids.map((id) => text(id, 64)).filter(Boolean).slice(0, 20)
    : [];
  if (ids.length) out.content_ids = ids;
  if (Array.isArray(raw.contents)) {
    const contents = raw.contents
      .map((c: any) => ({id: text(c?.id, 64), quantity: Number(c?.quantity)}))
      .filter((c) => c.id && Number.isInteger(c.quantity) && c.quantity > 0 && c.quantity < 1000)
      .slice(0, 20);
    if (contents.length) out.contents = contents;
  }
  for (const key of ['content_type', 'content_name', 'search_string'] as const) {
    const value = text(raw[key]);
    if (value) out[key] = value;
  }
  const value = Number(raw.value);
  const currency = text(raw.currency, 3);
  if (Number.isFinite(value) && value >= 0 && currency && /^[A-Z]{3}$/.test(currency)) {
    out.value = value;
    out.currency = currency;
  }
  return Object.keys(out).length ? out : undefined;
}

/**
 * Turns the browser's request into CAPI events, or [] when it is not a same-site
 * storefront request. Identity comes from the request, never from the JSON body.
 *
 * lazy: the endpoint is public, so a scripted client can still post fake
 * storefront events; same-site Origin, the event allowlist and per-request caps
 * bound it. Add a signed per-page token if the dataset ever shows abuse.
 */
export async function buildCapiEvents(
  request: Request,
  body: unknown,
  now = Date.now(),
): Promise<CapiEvent[]> {
  const origin = request.headers.get('origin');
  try {
    if (!origin || !SITE_HOST.test(new URL(origin).hostname)) return [];
  } catch {
    return [];
  }
  const events = (body as {events?: unknown})?.events;
  if (!Array.isArray(events)) return [];

  const ua = request.headers.get('user-agent');
  // Bots that run JS still reach this endpoint; the Pixel's own bot filter never sees it.
  if (!text(ua) || isbot(ua)) return [];

  const cookieHeader = request.headers.get('cookie') || '';
  const userData: Record<string, string | string[]> = {};
  const ip =
    request.headers.get('oxygen-buyer-ip') ||
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0];
  const fbp = readCookie(cookieHeader, '_fbp');
  const fbc = readCookie(cookieHeader, '_fbc');
  const country = text(request.headers.get('oxygen-buyer-country'), 16);
  if (text(ip)) userData.client_ip_address = text(ip)!;
  if (text(ua)) userData.client_user_agent = text(ua)!;
  if (fbp) userData.fbp = fbp;
  if (fbc) userData.fbc = fbc;
  // Meta asks for lowercase ISO 3166-1 alpha-2, SHA-256 hashed, on every server event.
  if (country && /^[A-Za-z]{2}$/.test(country)) userData.country = [await sha256Hex(country.toLowerCase())];
  // Same cookie the Pixel hashed at init (~/lib/analytics ensureMetaPixel).
  const visitorId = readCookie(cookieHeader, VISITOR_COOKIE);
  if (visitorId && VISITOR_ID_PATTERN.test(visitorId)) userData.external_id = [await sha256Hex(visitorId)];

  const out: CapiEvent[] = [];
  for (const raw of events.slice(0, MAX_EVENTS) as any[]) {
    const name = text(raw?.event_name, 40);
    const id = text(raw?.event_id, 100);
    const url = text(raw?.event_source_url, 1000);
    if (!name || !STOREFRONT_EVENTS.has(name) || !id || !url) continue;
    try {
      if (!SITE_HOST.test(new URL(url).hostname)) continue;
    } catch {
      continue;
    }
    const data = customData(raw.custom_data);
    out.push({
      event_name: name,
      event_id: id,
      event_time: Math.floor(now / 1000),
      event_source_url: url,
      action_source: 'website',
      user_data: userData,
      ...(data ? {custom_data: data} : {}),
    });
  }
  return out;
}

/** 429, 5xx and network errors are worth one more try; 4xx means the payload is wrong. */
export function shouldRetry(status: number | null): boolean {
  return status === null || status === 429 || status >= 500;
}

/**
 * Posts events to the dataset; failures are logged, never surfaced to the buyer.
 *
 * lazy: one retry inside the same waitUntil, no outbox. These are storefront signals
 * (Purchase is the app's); Oxygen has no storage binding here. Add a queue + outbox
 * before this endpoint ever carries a conversion that must not be lost.
 */
export async function sendCapiEvents(
  events: CapiEvent[],
  {pixelId, token, testCode}: {pixelId: string; token: string; testCode?: string},
): Promise<void> {
  if (!events.length || !pixelId || !token) return;
  for (let attempt = 1; attempt <= 2; attempt++) {
    const status = await postOnce(events, pixelId, token, testCode);
    if (status !== null && status < 300) return;
    if (attempt === 2 || !shouldRetry(status)) return;
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
}

async function postOnce(
  events: CapiEvent[],
  pixelId: string,
  token: string,
  testCode?: string,
): Promise<number | null> {
  let response: Response;
  try {
    response = await fetch(`https://graph.facebook.com/${META_GRAPH_API_VERSION}/${pixelId}/events`, {
      method: 'POST',
      headers: {'content-type': 'application/json'},
      // Token in the body, not the URL, so it never lands in request logs.
      body: JSON.stringify({
        data: events,
        access_token: token,
        ...(testCode ? {test_event_code: testCode} : {}),
      }),
    });
  } catch (error) {
    console.error('Meta CAPI network error:', error);
    return null;
  }
  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    console.error(`Meta CAPI ${response.status}: ${detail.slice(0, 300)}`);
  }
  return response.status;
}
