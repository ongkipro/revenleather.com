// Runnable check: npx jiti scripts/check-market-redirect.mjs
import assert from 'node:assert/strict';
import {getMarketRedirect} from '../app/lib/market-redirect.server.ts';

const UA = 'Mozilla/5.0 (Macintosh) Chrome/130 Safari/537.36';
const req = (url, h = {}) =>
  new Request(url, {headers: {accept: 'text/html', 'user-agent': UA, ...h}});
const none = {};

assert.equal(getMarketRedirect(req('https://revenleather.com/products/x?a=1', {'oxygen-buyer-country': 'ID'}), none), 'https://revenleather.id/products/x?a=1');
assert.equal(getMarketRedirect(req('https://www.revenleather.com/', {'oxygen-buyer-country': 'ID'}), none), 'https://revenleather.id/');
assert.equal(getMarketRedirect(req('https://revenleather.id/', {'oxygen-buyer-country': 'US'}), none), 'https://revenleather.com/');
assert.equal(getMarketRedirect(req('https://revenleather.com/', {'oxygen-buyer-country': 'US'}), none), null);
assert.equal(getMarketRedirect(req('https://revenleather.id/', {'oxygen-buyer-country': 'ID'}), none), null);
assert.equal(getMarketRedirect(req('https://revenleather.com/?country=us', {'oxygen-buyer-country': 'ID'}), none), null);
assert.equal(getMarketRedirect(req('https://revenleather.com/', {'oxygen-buyer-country': 'ID'}), {country: 'US'}), null);
assert.equal(getMarketRedirect(req('https://revenleather.com/', {'oxygen-buyer-country': 'ID'}), {cartId: 'gid://shopify/Cart/1'}), null);
assert.equal(getMarketRedirect(req('https://revenleather.com/', {'oxygen-buyer-country': 'ID', 'user-agent': 'Mozilla/5.0 (compatible; Googlebot/2.1)'}), none), null);
assert.equal(getMarketRedirect(req('https://revenleather.com/api/2026-04/graphql.json', {'oxygen-buyer-country': 'ID', accept: 'application/json'}), none), null);
assert.equal(getMarketRedirect(req('http://localhost:3000/', {'oxygen-buyer-country': 'ID'}), none), null);
assert.equal(getMarketRedirect(req('https://revenleather.com/products/x', {'oxygen-buyer-country': 'SA'}), none), 'https://revenleather.com/ar/products/x');
assert.equal(getMarketRedirect(req('https://revenleather.com/', {'oxygen-buyer-country': 'AE'}), none), 'https://revenleather.com/ar');
assert.equal(getMarketRedirect(req('https://revenleather.com/ar/products/x', {'oxygen-buyer-country': 'SA'}), none), null);
assert.equal(getMarketRedirect(req('https://revenleather.com/ar/products/x', {'oxygen-buyer-country': 'ID'}), none), 'https://revenleather.id/products/x');
assert.equal(getMarketRedirect(req('https://revenleather.id/', {'oxygen-buyer-country': 'SA'}), none), 'https://revenleather.com/ar');
assert.equal(getMarketRedirect(req('https://revenleather.com/ar', {'oxygen-buyer-country': 'US'}), none), null);
console.log('market redirect: all 17 cases pass');
