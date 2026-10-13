// Runnable check: npx jiti scripts/check-market-suggestion.mjs
import assert from 'node:assert/strict';
import {getMarketSuggestion} from '../app/lib/market-suggestion.server.ts';

const UA = 'Mozilla/5.0 (Macintosh) Chrome/130 Safari/537.36';
const req = (url, h = {}) =>
  new Request(url, {headers: {accept: 'text/html', 'user-agent': UA, ...h}});
const s = (url, h, session = {}) => getMarketSuggestion(req(url, h), session)?.url ?? null;
const geo = (c) => ({'oxygen-buyer-country': c});

assert.equal(s('https://revenleather.com/products/x?a=1', geo('ID')), 'https://revenleather.id/products/x?a=1&country=id');
assert.equal(getMarketSuggestion(req('https://revenleather.com/', geo('ID')), {}).market, 'ID');
assert.equal(s('https://www.revenleather.com/', geo('ID')), 'https://revenleather.id/?country=id');
assert.equal(s('https://revenleather.id/', geo('US')), 'https://revenleather.com/?country=us');
assert.equal(s('https://revenleather.com/', geo('US')), null);
assert.equal(s('https://revenleather.id/', geo('ID')), null);
assert.equal(s('https://revenleather.com/?country=us', geo('ID')), null);
assert.equal(s('https://revenleather.com/', geo('ID'), {country: 'US'}), null);
assert.equal(s('https://revenleather.com/', {...geo('ID'), cookie: 'a=1; market_banner=dismissed'}), null);
assert.equal(s('https://revenleather.com/', {...geo('ID'), 'user-agent': 'Mozilla/5.0 (compatible; Googlebot/2.1)'}), null);
assert.equal(s('https://revenleather.com/api/2026-04/graphql.json', {...geo('ID'), accept: 'application/json'}), null);
assert.equal(s('http://localhost:3000/', geo('ID')), null);
assert.equal(s('https://revenleather.com/products/x', geo('SA')), 'https://revenleather.com/ar/products/x?country=sa');
assert.equal(getMarketSuggestion(req('https://revenleather.com/', geo('AE')), {}).market, 'AR');
assert.equal(s('https://revenleather.com/ar/products/x', geo('SA')), null);
assert.equal(s('https://revenleather.com/ar/products/x', geo('ID')), 'https://revenleather.id/products/x?country=id');
assert.equal(s('https://revenleather.id/', geo('SA')), 'https://revenleather.com/ar?country=sa');
assert.equal(s('https://revenleather.com/ar', geo('US')), null);
console.log('market suggestion: all 18 cases pass');
