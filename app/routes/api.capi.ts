import type {ActionFunctionArgs} from 'react-router';

/**
 * Pinned Meta Graph API version (verified 2026-10-02 changelog: v26.0).
 * Single constant so future version upgrades are a one-line change.
 */
export const META_GRAPH_API_VERSION = 'v26.0';

const ALLOWED_BROWSER_EVENTS = new Set([
  'PageView',
  'ViewContent',
  'AddToCart',
  'InitiateCheckout',
  'Search',
]);

async function sha256Hex(input: string): Promise<string> {
  const normalized = input.trim().toLowerCase();
  const data = new TextEncoder().encode(normalized);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function normalizePhoneE164Digits(rawPhone?: string | null, countryCode = 'ID'): string | null {
  if (!rawPhone) return null;
  let digits = rawPhone.replace(/\D+/g, '');
  if (!digits || digits.length < 7) return null;
  if (digits.startsWith('00')) {
    digits = digits.slice(2);
  } else if (digits.startsWith('0')) {
    const prefix = countryCode.toUpperCase() === 'ID' ? '62' : '1';
    digits = prefix + digits.slice(1);
  }
  return digits;
}

function parseCookies(cookieHeader: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      try {
        out[k] = decodeURIComponent(v);
      } catch {
        out[k] = v;
      }
    }
  }
  return out;
}

function getClientIp(request: Request): string | undefined {
  const ip =
    request.headers.get('oxygen-buyer-ip') ||
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    undefined;
  return ip || undefined;
}

async function verifyShopifyWebhookHmac(
  rawBody: string,
  hmacHeader: string | null,
  secret?: string,
): Promise<boolean> {
  if (!secret) return true;
  if (!hmacHeader) return false;
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    {name: 'HMAC', hash: 'SHA-256'},
    false,
    ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(rawBody));
  const base64 = btoa(String.fromCharCode(...new Uint8Array(sig)));
  return base64 === hmacHeader;
}

async function dispatchToMetaCapi(params: {
  pixelId: string;
  accessToken: string;
  testEventCode?: string;
  event: Record<string, any>;
}) {
  const {pixelId, accessToken, testEventCode, event} = params;
  const endpoint = `https://graph.facebook.com/${META_GRAPH_API_VERSION}/${pixelId}/events`;
  const payload = {
    data: [event],
    ...(testEventCode ? {test_event_code: testEventCode} : {}),
  };

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(payload),
      });
      if (res.ok) return;
      const errBody = await res.json().catch(() => ({}));
      const code = (errBody as any)?.error?.code;
      // Do not retry invalid token or malformed parameter errors
      if (code === 190 || code === 100) {
        console.error('[META-CAPI-PERMANENT-ERROR]', JSON.stringify(errBody));
        return;
      }
    } catch (err) {
      if (attempt === 2) {
        console.error('[META-CAPI-NETWORK-ERROR]', err);
      }
    }
    await new Promise((r) => setTimeout(r, 400 * Math.pow(2, attempt)));
  }
}

export async function action({request, context}: ActionFunctionArgs) {
  if (request.method !== 'POST') {
    return Response.json({ok: false, error: 'Method not allowed'}, {status: 405});
  }

  const {env} = context;
  const pixelId = env.PUBLIC_META_PIXEL_ID;
  const accessToken = env.META_CAPI_ACCESS_TOKEN;

  // Gracefully succeed as a no-op until PUBLIC_META_PIXEL_ID & META_CAPI_ACCESS_TOKEN are set
  if (!pixelId || !accessToken) {
    return Response.json({ok: true, status: 'unconfigured_noop'});
  }

  const clientIp = getClientIp(request);
  const clientUa = request.headers.get('user-agent') || undefined;
  const shopifyTopic = request.headers.get('x-shopify-topic');

  // 1. Server-Authoritative Purchase via Shopify Order Webhook (orders/paid)
  if (shopifyTopic) {
    const rawBody = await request.text();
    const hmacValid = await verifyShopifyWebhookHmac(
      rawBody,
      request.headers.get('x-shopify-hmac-sha256'),
      env.SHOPIFY_WEBHOOK_SECRET,
    );
    if (!hmacValid) {
      return Response.json({ok: false, error: 'Invalid webhook HMAC'}, {status: 401});
    }

    const order = JSON.parse(rawBody);
    const orderId = String(order.id || order.order_number || '');
    if (!orderId) {
      return Response.json({ok: false, error: 'Missing order ID'}, {status: 400});
    }

    const noteAttrs: Record<string, string> = {};
    for (const attr of order.note_attributes || []) {
      if (attr?.name && attr?.value) {
        noteAttrs[String(attr.name)] = String(attr.value);
      }
    }

    const userData: Record<string, any> = {};
    if (noteAttrs._fbp) userData.fbp = noteAttrs._fbp;
    if (noteAttrs._fbc) userData.fbc = noteAttrs._fbc;
    if (noteAttrs._rvn_vid) {
      userData.external_id = [await sha256Hex(noteAttrs._rvn_vid)];
    } else if (order.customer?.id) {
      userData.external_id = [await sha256Hex(String(order.customer.id))];
    }

    const email = order.email || order.customer?.email;
    if (email && typeof email === 'string' && email.includes('@')) {
      userData.em = [await sha256Hex(email)];
    }

    const billingOrShipping = order.shipping_address || order.billing_address || {};
    const countryCode = String(billingOrShipping.country_code || 'ID');
    const rawPhone =
      order.phone || billingOrShipping.phone || order.customer?.phone;
    const e164Phone = normalizePhoneE164Digits(rawPhone, countryCode);
    if (e164Phone) {
      userData.ph = [await sha256Hex(e164Phone)];
    }
    if (billingOrShipping.first_name) {
      userData.fn = [await sha256Hex(String(billingOrShipping.first_name))];
    }
    if (billingOrShipping.last_name) {
      userData.ln = [await sha256Hex(String(billingOrShipping.last_name))];
    }
    if (billingOrShipping.city) {
      userData.ct = [await sha256Hex(String(billingOrShipping.city))];
    }
    if (billingOrShipping.zip) {
      userData.zp = [await sha256Hex(String(billingOrShipping.zip))];
    }
    if (countryCode) {
      userData.country = [await sha256Hex(countryCode)];
    }
    if (order.browser_ip) {
      userData.client_ip_address = String(order.browser_ip);
    }
    if (order.client_details?.user_agent) {
      userData.client_user_agent = String(order.client_details.user_agent);
    }

    const lineItems = Array.isArray(order.line_items) ? order.line_items : [];
    const contentIds = lineItems
      .map((li: any) => String(li.product_id || li.variant_id || ''))
      .filter(Boolean);
    const contents = lineItems.map((li: any) => ({
      id: String(li.product_id || li.variant_id || ''),
      quantity: Number(li.quantity || 1),
      item_price: Number(li.price || 0),
    }));

    const capiEvent = {
      event_name: 'Purchase',
      event_time: Math.floor(Date.now() / 1000),
      event_id: `purchase:${orderId}`,
      action_source: 'website',
      event_source_url: order.landing_site || 'https://revenleather.com',
      user_data: userData,
      custom_data: {
        currency: String(order.currency || 'USD'),
        value: Number(order.total_price || 0),
        order_id: String(order.name || orderId),
        content_type: 'product',
        content_ids: contentIds,
        contents,
      },
    };

    const p = dispatchToMetaCapi({
      pixelId,
      accessToken,
      testEventCode: env.META_TEST_EVENT_CODE,
      event: capiEvent,
    });
    if (context.waitUntil) {
      context.waitUntil(p);
    } else {
      await p;
    }

    return Response.json({ok: true, event_id: capiEvent.event_id});
  }

  // 2. Paired Browser + Server CAPI Event (PageView, ViewContent, AddToCart, InitiateCheckout)
  let body: any;
  try {
    body = await request.json();
  } catch {
    return Response.json({ok: false, error: 'Invalid JSON'}, {status: 400});
  }

  const eventName = String(body?.event_name || '');
  const eventId = String(body?.event_id || '');
  if (!ALLOWED_BROWSER_EVENTS.has(eventName) || !eventId) {
    return Response.json({ok: false, error: 'Invalid event'}, {status: 400});
  }

  const cookies = parseCookies(request.headers.get('cookie') || '');
  const fbp = cookies._fbp || body?.fbp || undefined;
  const fbc = cookies._fbc || body?.fbc || undefined;
  const externalVid = cookies._rvn_vid || body?.external_id || undefined;

  const userData: Record<string, any> = {
    ...(clientIp ? {client_ip_address: clientIp} : {}),
    ...(clientUa ? {client_user_agent: clientUa} : {}),
    ...(fbp ? {fbp} : {}),
    ...(fbc ? {fbc} : {}),
  };

  if (externalVid) {
    userData.external_id = [await sha256Hex(String(externalVid))];
  }

  const capiEvent = {
    event_name: eventName,
    event_time: Math.floor(Date.now() / 1000),
    event_id: eventId,
    action_source: 'website',
    event_source_url: String(body?.event_source_url || request.headers.get('referer') || 'https://revenleather.com'),
    user_data: userData,
    ...(body?.custom_data ? {custom_data: body.custom_data} : {}),
  };

  const p = dispatchToMetaCapi({
    pixelId,
    accessToken,
    testEventCode: env.META_TEST_EVENT_CODE,
    event: capiEvent,
  });
  if (context.waitUntil) {
    context.waitUntil(p);
  } else {
    await p;
  }

  return Response.json({ok: true, event_id: eventId});
}
