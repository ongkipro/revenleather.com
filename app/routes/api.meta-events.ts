import type {ActionFunctionArgs} from 'react-router';
import {META_PIXEL_ID} from '~/lib/analytics';
import {buildCapiEvents, sendCapiEvents} from '~/lib/meta-capi';

const MAX_BODY_BYTES = 16_000;

/** Server leg of the storefront Pixel events (see ~/lib/meta-capi). Always 204. */
export async function action({request, context}: ActionFunctionArgs) {
  const {env, waitUntil} = context as any;
  const token = env.META_CAPI_ACCESS_TOKEN;
  const raw = await request.text();
  if (token && raw.length <= MAX_BODY_BYTES) {
    let body: unknown = null;
    try {
      body = JSON.parse(raw);
    } catch {
      // ignore malformed body
    }
    const send = buildCapiEvents(request, body)
      .then((events) =>
        sendCapiEvents(events, {
          pixelId: env.PUBLIC_META_PIXEL_ID || META_PIXEL_ID,
          token,
          testCode: env.META_CAPI_TEST_EVENT_CODE,
        }),
      )
      .catch((error) => console.error('Meta CAPI send failed:', error));
    if (waitUntil) waitUntil(send);
    else await send;
  }
  return new Response(null, {status: 204, headers: {'Cache-Control': 'no-store'}});
}

export async function loader() {
  return new Response(null, {status: 405, headers: {Allow: 'POST'}});
}
