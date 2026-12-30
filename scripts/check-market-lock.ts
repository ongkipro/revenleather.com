// Run: node scripts/check-market-lock.ts
// Locks the market-routing contract in app/lib/i18n.ts against Shopify Markets.
import assert from 'node:assert/strict';
import {getLocaleFromRequest, getMarketRedirect} from '../app/lib/i18n.ts';
import {getMilestoneThresholds, HALF_MARKUP_COUNTRIES, seaUsdPrice} from '../app/lib/shipping.ts';

const BROWSER = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 Chrome/130 Safari/537.36';
const GOOGLEBOT = 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)';

function req(url: string, geo?: string, ua = BROWSER, accept = 'text/html') {
  const headers: Record<string, string> = {'user-agent': ua, accept};
  if (geo) headers['oxygen-buyer-country'] = geo;
  return new Request(url, {headers});
}
const locale = (url: string, geo?: string, ua?: string) => {
  const {country, language} = getLocaleFromRequest(req(url, geo, ua));
  return `${country}/${language}`;
};
const redirect = (url: string, geo?: string, ua?: string, accept?: string) =>
  getMarketRedirect(req(url, geo, ua, accept))?.headers.get('location') ?? null;

// Locale: market follows the buyer's country, language follows domain/path.
assert.equal(locale('https://revenleather.id/', 'ID'), 'ID/ID');
assert.equal(locale('https://revenleather.com/', 'MY'), 'MY/EN');
assert.equal(locale('https://revenleather.com/', 'SA'), 'SA/EN');
assert.equal(locale('https://revenleather.com/ar', 'SA'), 'SA/AR');
assert.equal(locale('https://revenleather.com/ar/products/x', 'GB'), 'GB/AR');
assert.equal(locale('https://revenleather.com/', 'DE'), 'US/EN', 'unsupported country browses International');
assert.equal(locale('https://revenleather.com/ar', 'JP'), 'AE/AR', 'unsupported country on /ar browses Arabic market');
assert.equal(locale('https://revenleather.com/?country=ID', 'US'), 'US/EN', 'Indonesia is not previewed on .com');
assert.equal(locale('https://revenleather.com/', 'ID'), 'US/EN', 'ID on .com only before the redirect runs');
assert.equal(locale('https://revenleather.id/', 'US'), 'ID/ID', '.id is always the Indonesia market');
assert.equal(locale('https://revenleather.com/', 'SA', GOOGLEBOT), 'US/EN', 'crawlers get the default market');
assert.equal(locale('https://revenleather.com/ar', undefined, GOOGLEBOT), 'AE/AR');
assert.equal(locale('http://localhost:3000/?country=ID'), 'ID/ID', 'dev hosts accept ?country');

// React Router asks for the Arabic home data at /ar.data; it must stay Arabic.
assert.equal(locale('https://revenleather.com/ar.data', 'SA'), 'SA/AR');
assert.equal(locale('https://revenleather.com/ar.data', 'JP'), 'AE/AR');
assert.equal(locale('https://revenleather.com/ar/_.data', 'SA'), 'SA/AR');
assert.equal(locale('https://revenleather.com/articles', 'SA'), 'SA/EN', 'only the /ar segment is Arabic');

// Redirect: humans land on their market domain; crawlers and non-HTML never redirect.
assert.equal(redirect('https://revenleather.com/products/a?x=1', 'ID'), 'https://revenleather.id/products/a?x=1');
assert.equal(redirect('https://revenleather.com/ar/products/a', 'ID'), 'https://revenleather.id/products/a');
assert.equal(redirect('https://revenleather.id/collections/b', 'MY'), 'https://revenleather.com/collections/b');
assert.equal(redirect('https://revenleather.com/', 'MY'), null);
assert.equal(redirect('https://revenleather.id/', 'ID'), null);
assert.equal(redirect('https://revenleather.com/', 'ID', GOOGLEBOT), null);
assert.equal(redirect('https://revenleather.com/', 'ID', BROWSER, 'application/json'), null);
assert.equal(redirect('https://revenleather.com/'), null, 'no geo header -> no redirect');
assert.equal(redirect('http://localhost:3000/', 'ID'), null);

// ?country=XX on revenleather.com previews another market and is remembered in the session.
{
  const store = new Map<string, unknown>();
  const session = {
    get: (key: string) => store.get(key),
    set: (key: string, value: unknown) => void store.set(key, value),
    unset: (key: string) => void store.delete(key),
  } as any;
  const see = (url: string, geo?: string, ua?: string, accept?: string) => {
    const {country, language} = getLocaleFromRequest(req(url, geo, ua, accept), session);
    return `${country}/${language}`;
  };
  const go = (url: string, geo?: string) =>
    getMarketRedirect(req(url, geo), session)?.headers.get('location') ?? null;

  assert.equal(go('https://revenleather.com/?country=My', 'ID'), null, 'a preview stays on .com');
  assert.equal(see('https://revenleather.com/?country=My', 'ID'), 'MY/EN');
  assert.equal(see('https://revenleather.com/cart', 'ID'), 'MY/EN', 'remembered');
  assert.equal(go('https://revenleather.com/cart', 'ID'), null);
  assert.equal(see('https://revenleather.com/ar?country=AE', 'ID'), 'AE/AR');
  assert.equal(see('https://revenleather.com/', 'ID', GOOGLEBOT), 'US/EN', 'crawlers are never previewed');
  assert.equal(see('https://revenleather.com/api/x?country=GB', 'ID', BROWSER, '*/*'), 'AE/EN', 'API query ignored');
  assert.equal(go('https://revenleather.com/a?country=ID', 'ID'), 'https://revenleather.id/a', 'leaves the preview');
  assert.equal(store.size, 0);
  assert.equal(see('https://revenleather.com/?country=GB', 'MY'), 'GB/EN');
  assert.equal(see('https://revenleather.com/?country=off', 'MY'), 'MY/EN');
  assert.equal(see('https://revenleather.com/?country=DE', 'MY'), 'MY/EN', 'no market, no preview');
  assert.equal(see('https://revenleather.com/?country=US&currency=USD', 'MY'), 'MY/EN', 'ad feed links keep the lock');
  assert.equal(see('https://revenleather.com/?country=MY', 'MY'), 'MY/EN');
  assert.equal(store.size, 0, 'own country is not a preview');
  assert.equal(go('https://revenleather.id/lp/x?country=MY', 'ID'), 'https://revenleather.com/lp/x?country=MY');
  assert.equal(go('https://revenleather.id/?country=ID', 'ID'), null);
}

// Thresholds mirror Shopify freeDeliveryMinimumValue (Rp 1.300.000 / USD 85), rounded up.
assert.deepEqual(getMilestoneThresholds('IDR', 1), {tier2Shipping: 1300000});
assert.deepEqual(getMilestoneThresholds('USD', 1), {tier2Shipping: 85});
assert.equal(getMilestoneThresholds('MYR', 4.14).tier2Shipping, 352);
// MY/SG: USD fixed price = floor(IDR x 2 / 18000) + 0.99, same as the Admin price list.
assert.equal(seaUsdPrice(1410100), 156.99); // osiris-backpack, the FX reference product
assert.equal(seaUsdPrice(490100), 54.99);
assert.equal(seaUsdPrice(140100), 15.99);
assert.ok(HALF_MARKUP_COUNTRIES.has('MY') && HALF_MARKUP_COUNTRIES.has('SG') && !HALF_MARKUP_COUNTRIES.has('GB'));
// Real presentment: MYR 650 for USD 156.99 -> rate 4.1404 -> USD 85 = MYR 352.
assert.equal(getMilestoneThresholds('MYR', 650 / seaUsdPrice(1410100)).tier2Shipping, 352);
assert.equal(locale('https://revenleather.com/', 'SG'), 'SG/EN');

console.log('market lock: all checks passed');
