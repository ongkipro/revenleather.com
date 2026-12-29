// Run: node scripts/check-storefront-rules.ts
// Expired carts, search terms, Arabic CMS links and the ad-sharing gate.
import assert from 'node:assert/strict';
import {acceptReplacementCart, hasCartError} from '../app/lib/cart-result.ts';
import {translateSearchQuery} from '../app/lib/search-terms.ts';
import {normalizeCmsHtml} from '../app/lib/cms-html.ts';
import {formatCheckoutUrl} from '../app/lib/checkout-url.ts';
import {matchesCanonicalColor} from '../app/lib/colors.ts';
import {throwMissing} from '../app/lib/storefront-errors.ts';
import {clearAdCookies, marketingAllowed} from '../app/lib/analytics.ts';

// Cart: response shapes recorded from cartLinesAdd with an expired cart ID.
const gone = {message: 'The specified cart does not exist.', field: ['cartId']};
const badItem = {message: 'The merchandise does not exist.', field: ['lines', '0', 'merchandiseId']};
const cart = {id: 'gid://shopify/Cart/new?key=1'};
assert.equal(hasCartError(acceptReplacementCart({cart, userErrors: [gone]})), false, 'replacement cart holds the item');
assert.deepEqual(acceptReplacementCart({cart, userErrors: [gone, badItem]}).userErrors, [badItem], 'item errors survive');
assert.equal(hasCartError(acceptReplacementCart({cart: null, userErrors: [badItem, gone]})), true, 'no cart is a failure');
assert.equal(hasCartError(acceptReplacementCart({cart, userErrors: []})), false);
assert.equal(hasCartError(undefined), false);
assert.equal(hasCartError({error: 'Invalid lines payload'}), true);

// Search: Indonesian terms become the catalog's English ones, specific terms first.
assert.equal(translateSearchQuery('Tas Ransel'), 'backpack');
assert.equal(translateSearchQuery('Ikat Pinggang'), 'belt');
assert.equal(translateSearchQuery('tas pinggang'), 'waist');
assert.equal(translateSearchQuery('dompet kulit'), 'wallet leather');
assert.equal(translateSearchQuery('محفظة'), 'محفظة');
assert.equal(translateSearchQuery('Bifold Wallet'), 'Bifold Wallet');

// CMS links: only in-app paths are localized.
const html = '<a class="x" href="/pages/contact-us">a</a><a href="https://wa.me/1">b</a><a href=\'#top\'>c</a><a href="//cdn.shopify.com/a.pdf">d</a>';
assert.equal(normalizeCmsHtml(html, (p) => `/ar${p}`), html.replace('"/pages', '"/ar/pages'));
assert.equal(normalizeCmsHtml(html), html);

// Ads: marketing consent AND no sale-of-data opt-out (GPC or the opt-out page).
const allowed = (privacy?: object) => {
  (globalThis as any).window = {Shopify: {customerPrivacy: privacy}};
  return marketingAllowed();
};
assert.equal(allowed({marketingAllowed: () => true, saleOfDataAllowed: () => true}), true);
assert.equal(allowed({marketingAllowed: () => true, saleOfDataAllowed: () => false}), false);
assert.equal(allowed({marketingAllowed: () => false, saleOfDataAllowed: () => true}), false);
assert.equal(allowed(undefined), false);

// Opt-out clears every ad cookie, including Google's variants, and nothing else.
const cleared = new Set<string>();
(globalThis as any).window = {location: {hostname: 'www.revenleather.com'}};
(globalThis as any).document = {
  get cookie() {
    return 'cart=x; _fbp=1; _fbc=2; _gcl_au=3; _gcl_gb=4; _rl_vid=5; _shopify_y=6';
  },
  set cookie(value: string) {
    cleared.add(value.split('=')[0]);
  },
};
clearAdCookies();
assert.deepEqual([...cleared], ['_fbp', '_fbc', '_gcl_au', '_gcl_gb', '_rl_vid']);

// Checkout: only the checkout subdomain reaches Shopify; path and cart key must survive.
for (const host of ['revenleather.com', 'revenleather.id', 'checkout.revenleather.com']) {
  assert.equal(
    formatCheckoutUrl(`https://${host}/id/cart/c/abc?key=k1`),
    'https://checkout.revenleather.com/id/cart/c/abc?key=k1',
  );
}
assert.equal(formatCheckoutUrl(null), '');

// Outage is 503, a missing resource is 404.
const statusOf = (data: {errors?: unknown} | null) => {
  try {
    throwMissing(data, 'missing');
  } catch (e) {
    return (e as Response).status;
  }
};
const {error} = console;
console.error = () => {};
assert.equal(statusOf({errors: [{message: 'boom'}]}), 503);
console.error = error;
assert.equal(statusOf({}), 404);
assert.equal(statusOf(null), 404);

// Colour filter: "natural" is a leather finish, not a tan.
assert.equal(matchesCanonicalColor('Natural Javanese Cowhide', 'Tan'), false);
assert.equal(matchesCanonicalColor('Tan Natural', 'Tan'), true);

console.log('storefront rules: all checks passed');
