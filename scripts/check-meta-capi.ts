// Run: node scripts/check-meta-capi.ts
// Locks the storefront Conversions API contract (app/lib/meta-capi.ts) and the
// checkout click-ID handoff (app/lib/analytics.ts).
import assert from 'node:assert/strict';
import {buildCapiEvents} from '../app/lib/meta-capi.ts';
import {fbclidFromFbc, withCheckoutClickId} from '../app/lib/analytics.ts';

const COOKIE = '_fbp=fb.1.1700000000000.123; _fbc=fb.1.1700000000001.IwAR_x.y-z; other=1';
function req(origin: string | null, extra: Record<string, string> = {}) {
  const headers: Record<string, string> = {
    cookie: COOKIE,
    'user-agent': 'Mozilla/5.0 Test',
    'oxygen-buyer-ip': '203.0.113.7',
    ...extra,
  };
  if (origin) headers.origin = origin;
  return new Request('https://revenleather.id/api/meta-events', {method: 'POST', headers});
}
const event = (over: Record<string, unknown> = {}) => ({
  event_name: 'AddToCart',
  event_id: 'atc_1_2026',
  event_source_url: 'https://revenleather.id/products/osiris-backpack',
  custom_data: {
    content_ids: ['47810908356662'],
    contents: [{id: '47810908356662', quantity: 2}],
    content_type: 'product',
    value: 2820200,
    currency: 'IDR',
    em: 'leak@example.com',
  },
  ...over,
});

const [atc] = buildCapiEvents(req('https://revenleather.id'), {events: [event()]}, 1_796_000_000_000);
assert.equal(atc.event_name, 'AddToCart');
assert.equal(atc.event_id, 'atc_1_2026', 'event_id must match the Pixel eventID');
assert.equal(atc.event_time, 1_796_000_000);
assert.equal(atc.action_source, 'website');
assert.deepEqual(atc.user_data, {
  client_ip_address: '203.0.113.7',
  client_user_agent: 'Mozilla/5.0 Test',
  fbp: 'fb.1.1700000000000.123',
  fbc: 'fb.1.1700000000001.IwAR_x.y-z',
});
assert.equal((atc.custom_data as any).em, undefined, 'unknown custom_data keys are dropped');
assert.equal((atc.custom_data as any).value, 2820200);

// Trust boundary: no Origin / foreign Origin / foreign URL / checkout events are rejected.
assert.deepEqual(buildCapiEvents(req(null), {events: [event()]}), []);
assert.deepEqual(buildCapiEvents(req('https://evil.example'), {events: [event()]}), []);
assert.deepEqual(buildCapiEvents(req('https://revenleather.com.evil.example'), {events: [event()]}), []);
assert.deepEqual(
  buildCapiEvents(req('https://revenleather.com'), {events: [event({event_source_url: 'https://evil.example/x'})]}),
  [],
);
assert.deepEqual(buildCapiEvents(req('https://revenleather.com'), {events: [event({event_name: 'Purchase'})]}), []);
assert.deepEqual(buildCapiEvents(req('https://revenleather.com'), {events: [event({event_id: ''})]}), []);
assert.deepEqual(buildCapiEvents(req('https://revenleather.com'), 'nope'), []);
assert.equal(buildCapiEvents(req('https://revenleather.com'), {events: Array(9).fill(event())}).length, 5);
// Identity never comes from the body.
const [spoof] = buildCapiEvents(req('https://revenleather.com'), {
  events: [{...event(), user_data: {client_ip_address: '1.1.1.1', em: 'x'}}],
});
assert.equal(spoof.user_data.client_ip_address, '203.0.113.7');
assert.equal((spoof.user_data as any).em, undefined);
// Bad money is dropped as a pair.
const [noValue] = buildCapiEvents(req('https://revenleather.com'), {
  events: [event({custom_data: {value: 'abc', currency: 'idr'}})],
});
assert.equal(noValue.custom_data, undefined);

// Checkout click ID handoff.
assert.equal(fbclidFromFbc('fb.1.1700000000001.IwAR_x.y-z'), 'IwAR_x.y-z');
assert.equal(fbclidFromFbc('garbage'), null);
const checkout = 'https://checkout.revenleather.com/cart/c/abc?key=k';
assert.equal(withCheckoutClickId(checkout, COOKIE), `${checkout}&fbclid=IwAR_x.y-z`);
assert.equal(withCheckoutClickId(checkout, 'other=1'), checkout, 'no _fbc, no fbclid');
assert.equal(withCheckoutClickId(`${checkout}&fbclid=keep`, COOKIE), `${checkout}&fbclid=keep`);
assert.equal(withCheckoutClickId('', COOKIE), '');

console.log('meta-capi: all checks passed');
