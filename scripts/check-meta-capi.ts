// Run: node scripts/check-meta-capi.ts
// Locks the storefront Conversions API contract (app/lib/meta-capi.ts) and the
// checkout click-ID handoff (app/lib/analytics.ts).
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {buildCapiEvents, shouldRetry} from '../app/lib/meta-capi.ts';
import {fbclidFromFbc, sha256Hex, withCheckoutClickId} from '../app/lib/analytics.ts';

const VID = '3f2b8c1e-9d4a-4b6f-8e2a-1c5d7e9f0a3b';
const VID_HASH = createHash('sha256').update(VID).digest('hex');
const COOKIE = `_fbp=fb.1.1700000000000.123; _fbc=fb.1.1700000000001.IwAR_x.y-z; _rl_vid=${VID}; other=1`;
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/141.0 Safari/537.36';
function req(origin: string | null, extra: Record<string, string> = {}) {
  const headers: Record<string, string> = {
    cookie: COOKIE,
    'user-agent': UA,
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

const [atc] = await buildCapiEvents(req('https://revenleather.id'), {events: [event()]}, 1_796_000_000_000);
assert.equal(atc.event_name, 'AddToCart');
assert.equal(atc.event_id, 'atc_1_2026', 'event_id must match the Pixel eventID');
assert.equal(atc.event_time, 1_796_000_000);
assert.equal(atc.action_source, 'website');
assert.deepEqual(atc.user_data, {
  client_ip_address: '203.0.113.7',
  client_user_agent: UA,
  fbp: 'fb.1.1700000000000.123',
  fbc: 'fb.1.1700000000001.IwAR_x.y-z',
  external_id: [VID_HASH],
});
assert.equal(await sha256Hex(VID), VID_HASH, 'Web Crypto hash = Node hash: Pixel and CAPI legs match');
assert.equal((atc.custom_data as any).em, undefined, 'unknown custom_data keys are dropped');
assert.equal((atc.custom_data as any).value, 2820200);

// Trust boundary: no Origin / foreign Origin / foreign URL / checkout events are rejected.
assert.deepEqual(await buildCapiEvents(req(null), {events: [event()]}), []);
assert.deepEqual(await buildCapiEvents(req('https://evil.example'), {events: [event()]}), []);
assert.deepEqual(await buildCapiEvents(req('https://revenleather.com.evil.example'), {events: [event()]}), []);
assert.deepEqual(
  await buildCapiEvents(req('https://revenleather.com'), {events: [event({event_source_url: 'https://evil.example/x'})]}),
  [],
);
assert.deepEqual(await buildCapiEvents(req('https://revenleather.com'), {events: [event({event_name: 'Purchase'})]}), []);
assert.deepEqual(await buildCapiEvents(req('https://revenleather.com'), {events: [event({event_id: ''})]}), []);
assert.deepEqual(await buildCapiEvents(req('https://revenleather.com'), 'nope'), []);
assert.equal((await buildCapiEvents(req('https://revenleather.com'), {events: Array(9).fill(event())})).length, 5);
// Identity never comes from the body.
const [spoof] = await buildCapiEvents(req('https://revenleather.com'), {
  events: [{...event(), user_data: {client_ip_address: '1.1.1.1', em: 'x'}}],
});
assert.equal(spoof.user_data.client_ip_address, '203.0.113.7');
assert.equal((spoof.user_data as any).em, undefined);
// Bad money is dropped as a pair.
const [noValue] = await buildCapiEvents(req('https://revenleather.com'), {
  events: [event({custom_data: {value: 'abc', currency: 'idr'}})],
});
assert.equal(noValue.custom_data, undefined);

// Bots and missing user agents never reach Meta.
const GOOGLEBOT = 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)';
assert.deepEqual(await buildCapiEvents(req('https://revenleather.id', {'user-agent': GOOGLEBOT}), {events: [event()]}), []);
assert.deepEqual(await buildCapiEvents(req('https://revenleather.id', {'user-agent': ''}), {events: [event()]}), []);
// external_id only from a well-formed visitor cookie.
const [badEscape] = await buildCapiEvents(req('https://revenleather.id', {cookie: '_fbc=%E0%A4%A; _fbp=fb.1.1.2'}), {events: [event()]});
assert.equal(badEscape.user_data.fbc, undefined, 'malformed cookie is skipped');
assert.equal(badEscape.user_data.fbp, 'fb.1.1.2', 'and the event still goes out');
const [badVid] = await buildCapiEvents(req('https://revenleather.id', {cookie: '_rl_vid=../../etc'}), {events: [event()]});
assert.equal(badVid.user_data.external_id, undefined);
// Country header is hashed as lowercase ISO-2 when valid, omitted otherwise.
const [withCountry] = await buildCapiEvents(req('https://revenleather.com', {'oxygen-buyer-country': 'MY'}), {events: [event()]});
assert.deepEqual(withCountry.user_data.country, [createHash('sha256').update('my').digest('hex')]);
const [badCountry] = await buildCapiEvents(req('https://revenleather.com', {'oxygen-buyer-country': 'INVALID'}), {events: [event()]});
assert.equal(badCountry.user_data.country, undefined);
// Contact is a storefront event.
assert.equal((await buildCapiEvents(req('https://revenleather.id'), {events: [event({event_name: 'Contact', custom_data: undefined})]})).length, 1);
// Retry policy.
assert.equal(shouldRetry(null), true);
assert.equal(shouldRetry(429), true);
assert.equal(shouldRetry(503), true);
assert.equal(shouldRetry(400), false);
assert.equal(shouldRetry(190), false);

// Checkout click ID handoff.
assert.equal(fbclidFromFbc('fb.1.1700000000001.IwAR_x.y-z'), 'IwAR_x.y-z');
assert.equal(fbclidFromFbc('garbage'), null);
const checkout = 'https://checkout.revenleather.com/cart/c/abc?key=k';
assert.equal(withCheckoutClickId(checkout, COOKIE), `${checkout}&fbclid=IwAR_x.y-z`);
assert.equal(withCheckoutClickId(checkout, 'other=1'), checkout, 'no _fbc, no fbclid');
assert.equal(withCheckoutClickId(`${checkout}&fbclid=keep`, COOKIE), `${checkout}&fbclid=keep`);
assert.equal(withCheckoutClickId('', COOKIE), '');

console.log('meta-capi: all checks passed');
