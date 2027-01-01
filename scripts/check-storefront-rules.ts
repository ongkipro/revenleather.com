// Run: node scripts/check-storefront-rules.ts
// Expired carts, search terms, Arabic CMS links and the ad-sharing gate.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {acceptReplacementCart, cartClientAction, hasCartError, lastCartChange} from '../app/lib/cart-result.ts';
import {translateSearchQuery} from '../app/lib/search-terms.ts';
import {currentLink, currentPath, movedTo} from '../app/lib/redirects.ts';
import {normalizeCmsHtml, splitCmsIntro, structureLegalHtml} from '../app/lib/cms-html.ts';
import {formatCheckoutUrl} from '../app/lib/checkout-url.ts';
import {leatherSwatchStyle, matchesCanonicalColor, resolveLeatherColorHex, variantHasColor, variantLabel} from '../app/lib/colors.ts';
import {throwMissing} from '../app/lib/storefront-errors.ts';
import {countPieces, engravingFor, isCatalogProduct, withEngravingQuantities} from '../app/lib/engraving.ts';
import {META_PIXEL_ID, clearAdCookies, marketingAllowed, shouldLoadMetaImmediately} from '../app/lib/analytics.ts';
import {getOgImageUrl, lacksOwnPhoto, leadWithVariantPhoto} from '../app/lib/images.ts';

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

// Cart changes go out one at a time, and a failed one neither blocks the next nor throws.
const sent: string[] = [];
const change = (name: string, answer: () => unknown) => () =>
  cartClientAction({
    serverAction: async () => {
      sent.push(`${name} sent`);
      await new Promise((resolve) => setTimeout(resolve, 5));
      sent.push(`${name} answered`);
      return answer();
    },
  });
const offline = () => {
  throw new TypeError('Failed to fetch');
};
const redirect = new Response(null, {status: 302});
const [note, failed, quantity, moved] = await Promise.all([
  change('note', () => 'saved')(),
  change('offline', offline)(),
  change('quantity', () => 'two')(),
  change('moved', () => Promise.reject(redirect))().catch((error) => error),
]);
assert.deepEqual([note, quantity, moved], ['saved', 'two', redirect]);
assert.equal(hasCartError((failed as {data: object}).data), true, 'a dropped connection shows the notice');
assert.equal((failed as {init: ResponseInit}).init.status, 503);
assert.deepEqual(
  sent,
  ['note', 'offline', 'quantity', 'moved'].flatMap((name) => [`${name} sent`, `${name} answered`]),
);
await change('offline', offline)();
assert.equal(hasCartError((await lastCartChange()) as object), true, 'checkout sees that a note was not saved');
await change('note', () => ({success: true}))();
assert.equal(hasCartError((await lastCartChange()) as object), false);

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

// CMS phone numbers: one line, left to right, first one linked when the page has no contact link.
const phone = '<span dir="ltr" class="whitespace-nowrap">+62 851-0000-1111</span>';
assert.equal(normalizeCmsHtml('<p>+62 851-0000-1111, +62 851-0000-1111</p>'), `<p><a href="https://wa.me/6285100001111">${phone}</a>, ${phone}</p>`);
const twoLinks = '<a href="https://wa.me/1">a</a><a href="https://wa.me/2">b</a>';
assert.equal(normalizeCmsHtml(twoLinks).match(/<a /g)?.length, 1);
assert.equal(normalizeCmsHtml(twoLinks, undefined, {keepContactLinks: true}), twoLinks);

// Moved addresses: one hop to the final page, /ar kept, current pages untouched.
for (const [from, to] of [
  ['/policies/refund-policy', '/pages/returns'],
  ['/ar/policies/kebijakan-privasi/', '/ar/pages/privacy'],
  ['/pages/hubungi-kami', '/pages/contact-us'],
  ['/privacy', '/pages/privacy'],
  ['/ar/contact-us', '/ar/pages/contact-us'],
  ['/collections/semua-produk', '/collections/all'],
  ['/collections/dompet-wallet/products/gavin', '/products/gavin'],
  ['/ar/products/', '/ar/collections/all'],
  ['/pages/faq/', '/pages/faq'],
  ['/ar/', '/ar'],
]) {
  assert.equal(currentPath(from), to);
  assert.equal(currentPath(to), to, `${to} must not redirect again`);
}
for (const same of ['/', '/ar', '/arcen', '/cart', '/pages/faq', '/pages/constructor', '/policies/unknown', '/collections/sling-bag', '/products/gavin', '/policies/refund-policy.data']) {
  assert.equal(currentPath(same), same);
}
assert.equal(currentLink('/policies/privacy-policy#x'), '/pages/privacy#x');
assert.equal(movedTo('https://x.test/ar/policies/refund-policy.data?a=1&_routes=r'), '/ar/pages/returns?a=1');
assert.equal(movedTo('https://x.test/pages/faq.data'), null);

// CMS intro moves to the page header; pages without one stay as they are.
assert.deepEqual(splitCmsIntro('<div class="text-center max-w-2xl mx-auto"><span>K</span><h2>H</h2><p>L</p></div><p>x</p>'), {intro: {kicker: 'K', heading: 'H', lead: 'L'}, html: '<p>x</p>'});
assert.deepEqual(splitCmsIntro('<p>x</p>'), {intro: null, html: '<p>x</p>'});

// Legal text: bold titles become headings, long lines paragraphs, an address stays together.
const longLine = 'word '.repeat(20).trim();
assert.deepEqual(structureLegalHtml(`<p><strong>SECTION 9 - RELATIONSHIP WITH SHOPIFY</strong> <br>${longLine}<br>${longLine}<br><br><strong>Return address</strong><br>Street 1<br>City</p>`), {
  html: `<h2 id="section-1">Section 9 - Relationship with Shopify</h2><p>${longLine}</p><p>${longLine}</p><h2 id="section-2">Return address</h2><p>Street 1<br>City</p>`,
  headings: [{id: 'section-1', label: 'Section 9 - Relationship with Shopify'}, {id: 'section-2', label: 'Return address'}],
});

// Ads: marketing consent AND no sale-of-data opt-out (GPC or the opt-out page).
const allowed = (state: object = {}, gpc = false) => {
  const privacy = {status: 'loaded', marketing: true, sale: true, optOutRegion: false, ...state};
  Object.defineProperty(navigator, 'globalPrivacyControl', {value: gpc, configurable: true});
  (globalThis as any).window = {
    Shopify: {
      customerPrivacy: {
        consentStatus: privacy.status,
        marketingAllowed: () => privacy.marketing,
        saleOfDataAllowed: () => privacy.sale,
        saleOfDataRegion: () => privacy.optOutRegion,
      },
    },
  };
  return marketingAllowed();
};
assert.equal(allowed(), true);
assert.equal(allowed({sale: false}), false);
assert.equal(allowed({marketing: false}), false);
assert.equal(allowed({status: 'loading'}), false, 'unknown consent is not consent');
assert.equal(allowed({optOutRegion: true}), true);
assert.equal(allowed({optOutRegion: true}, true), false, 'Global Privacy Control is an opt-out in US states');
assert.equal(allowed({}, true), true, 'and has no meaning elsewhere');
(globalThis as any).window = {};
assert.equal(marketingAllowed(), false);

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

assert.equal(META_PIXEL_ID, '29650993914561503');
assert.equal(shouldLoadMetaImmediately('?fbclid=IwAR123'), true);
assert.equal(shouldLoadMetaImmediately('?utm_source=meta&fbclid=abc'), true);
assert.equal(shouldLoadMetaImmediately('?utm_source=meta'), false);

// Checkout: only the checkout subdomain reaches Shopify; path and cart key must survive.
for (const host of ['revenleather.com', 'revenleather.id', 'checkout.revenleather.com']) {
  assert.equal(
    formatCheckoutUrl(`https://${host}/id/cart/c/abc?key=k1`),
    'https://checkout.revenleather.com/id/cart/c/abc?key=k1',
  );
}
assert.equal(formatCheckoutUrl(null), '');

// A card opens on the filtered colour, and a quick-add row names the colour it adds.
assert.equal(variantHasColor({title: 'Tan'}, ['Black', 'Tan']), true);
assert.equal(variantHasColor({title: 'M', selectedOptions: [{value: 'M'}, {value: 'Black'}]}, ['Black']), true);
assert.equal(variantHasColor({title: 'Dark Brown'}, ['Brown']), false);
assert.equal(variantHasColor({title: 'Tan'}, []), false);
assert.equal(variantLabel('Default Title'), '');
assert.equal(variantLabel('Black'), 'Black');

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

// REQ-16: the chosen colour's photo comes first, nothing is lost, unknown photos change nothing.
const photos = [{id: 'a'}, {id: 'b'}, {id: 'c'}];
const order = (id?: string | null) => leadWithVariantPhoto(photos, id).map((p) => p.id).join('');
assert.deepEqual([order('c'), order('a'), order('gone'), order(null)], ['cab', 'abc', 'abc', 'abc']);

// A variant without its own photo is marked until it gets one; every other variant never is.
const woven = {id: 'gid://shopify/ProductVariant/47810894823478', image: {id: 'first'}};
assert.equal(lacksOwnPhoto(woven, 'first'), true);
assert.equal(lacksOwnPhoto({...woven, image: null}, 'first'), true);
assert.equal(lacksOwnPhoto({...woven, image: {id: 'own'}}, 'first'), false);
assert.equal(lacksOwnPhoto({id: 'gid://shopify/ProductVariant/1', image: {id: 'first'}}, 'first'), false);
assert.equal(lacksOwnPhoto(null, 'first'), false);

// Colour chips: siblings differ, and a colour looks the same in all three languages.
const chip = (title: string) => JSON.stringify(leatherSwatchStyle(title));
for (const names of [
  ['Brown', 'Cokelat', 'بني'],
  ['Brown Woven', 'Cokelat Anyam', 'بني منسوج'],
  ['Black Croco', 'Hitam Motif Buaya', 'أسود بنقشة التمساح'],
  ['Tan', 'Tan', 'تان'],
  ['Dark Tan / 13 Inch', 'Tan Tua / 13 Inci', 'تان داكن / 13 بوصة'],
  ['Tan Crazy Horse', 'Tan Crazy Horse', 'تان كريزي هورس'],
  ['Walnut Brown', 'Cokelat Walnut', 'بني جوزي'],
  ['Woxy Walnut', 'Walnut Woxy', 'جوزي ووكسي'],
  ['Woxy Brown', 'Cokelat Woxy', 'بني ووكسي'],
  ['Dark Brown', 'Cokelat Tua', 'بني داكن'],
  ['Light Brown', 'Cokelat Muda', 'بني فاتح'],
  ['Grey', 'Abu-abu', 'رمادي'],
]) {
  assert.equal(new Set(names.map(chip)).size, 1, names[0]);
}
const tones = ['Brown', 'Brown Woven', 'Tan', 'Dark Tan', 'Tan Crazy Horse', 'Walnut Brown', 'Woxy Walnut', 'Woxy Brown', 'Dark Brown', 'Grey', 'Black', 'Black Croco'];
assert.equal(new Set(tones.map(chip)).size, tones.length);
assert.notEqual(resolveLeatherColorHex('Grey'), resolveLeatherColorHex('no such colour'));

// Paid engraving: follows its own piece, is not a piece itself, and cannot be changed alone.
const bagLine = (id: string, quantity: number) => ({id, quantity, merchandise: {product: {handle: 'oslo-multibag'}}});
const feeLine = (id: string, quantity: number, parent: string) => ({id, quantity, merchandise: {product: {handle: 'grafir-nama'}}, parentRelationship: {parent: {id: parent}}});
const bag = [bagLine('a', 2), feeLine('a-fee', 2, 'a'), bagLine('b', 1), feeLine('b-fee', 1, 'b'), bagLine('c', 1)];
assert.equal(countPieces({lines: {nodes: bag}}), 4);
assert.equal(engravingFor(bag, 'b')?.id, 'b-fee');
assert.equal(engravingFor(bag, 'c'), undefined);
assert.deepEqual(withEngravingQuantities(bag, [{id: 'a', quantity: 3}]), [{id: 'a', quantity: 3}, {id: 'a-fee', quantity: 3}]);
assert.deepEqual(withEngravingQuantities(bag, [{id: 'c', quantity: 5}]), [{id: 'c', quantity: 5}]);
assert.deepEqual(withEngravingQuantities(bag, [{id: 'a-fee', quantity: 1}]), []);
assert.equal(isCatalogProduct({handle: 'grafir-nama'}), false);
assert.equal(currentPath('/products/grafir-nama'), '/collections/name-engraving');
assert.equal(currentPath('/ar/collections/gratis-grafir'), '/ar/collections/name-engraving');

// OG image: Shopify CDN URLs (s/files and oxygen-v2) get 1200x630 center-cropped JPEG; others stay untouched.
assert.equal(
  getOgImageUrl('https://cdn.shopify.com/s/files/1/0779/4281/6822/files/sample.jpg?v=123'),
  'https://cdn.shopify.com/s/files/1/0779/4281/6822/files/sample.jpg?v=123&width=1200&height=630&crop=center&format=jpg',
);
assert.equal(
  getOgImageUrl('https://cdn.shopify.com/oxygen-v2/61285/178768/365309/5585598/assets/hero.webp'),
  'https://cdn.shopify.com/oxygen-v2/61285/178768/365309/5585598/assets/hero.webp?width=1200&height=630&crop=center&format=jpg',
);
assert.equal(getOgImageUrl('https://example.com/photo.png'), 'https://example.com/photo.png');
assert.equal(getOgImageUrl(''), '');

// Landing page SEO: check every entry in landing-bags.server.ts and landing-content.server.ts (EN + ID).
// app/lib/landing-pages.ts imports ~/lib/domain (which imports logo.webp?url); register a test-only hook in Node.
const {registerHooks} = await import('node:module');
const domainStub = registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === '~/lib/domain') {
      return {url: 'data:text/javascript,export const PHONE_DISPLAY="+62 851-8857-7674";', shortCircuit: true};
    }
    return nextResolve(specifier, context);
  },
});
const {buildLandingDescription, buildLandingTitle} = await import('../app/lib/landing-pages.ts');
domainStub.deregister();

const checkLpSeo = (
  label: string,
  title: string,
  desc: string,
) => {
  assert.ok(title.length >= 55 && title.length <= 70, `${label} title len=${title.length}: "${title}"`);
  assert.ok(title.endsWith(' - Reven Leather'), `${label} title suffix: "${title}"`);
  assert.ok(!/[|—]/.test(title), `${label} title forbidden separator: "${title}"`);
  assert.ok(!/\b(buy now|shop now)\b/i.test(title), `${label} title CTA: "${title}"`);
  assert.ok(desc.length >= 120 && desc.length <= 155, `${label} desc len=${desc.length}: "${desc}"`);
  assert.ok(desc.endsWith('.'), `${label} desc must end with period: "${desc}"`);
  assert.ok(!/\b(buy now|shop now)\b/i.test(desc), `${label} desc CTA: "${desc}"`);
};
const unescapeJs = (s: string) => s.replace(/\\'/g, "'");
{
  const bagsSrc = readFileSync(new URL('../app/lib/landing-bags.server.ts', import.meta.url), 'utf8');
  const bagBlocks = bagsSrc.split(/^  '?[a-z0-9-]+'?:\s*\{/m).slice(1);
  assert.equal(bagBlocks.length, 26, 'expected 26 bag landing pages');
  const bagHandles = [...bagsSrc.matchAll(/^  '?([a-z0-9-]+)'?:\s*\{/gm)].map((m) => m[1]);
  bagBlocks.forEach((block, i) => {
    const handle = bagHandles[i];
    const name = unescapeJs(block.match(/name:\s*'((?:\\'|[^'])+)'/)![1]);
    const warranty = !/noWarranty:\s*true/.test(block);
    const isLamb = /leather:\s*'lambskin'/.test(block);
    const leads = [...block.matchAll(/lead:\s*'((?:\\'|[^'])+)'/g)].map((m) => unescapeJs(m[1]));
    assert.equal(leads.length, 2, `${handle} must have EN and ID leads`);
    (['EN', 'ID'] as const).forEach((language, idx) => {
      const leather =
        language === 'ID'
          ? isLamb ? 'Kulit domba asli' : 'Kulit sapi asli'
          : isLamb ? 'Genuine lambskin' : 'Genuine cowhide';
      for (const engraving of [false, true]) {
        for (const freeShipping of [false, true]) {
          checkLpSeo(
            `${handle}/${language}/eng=${engraving}/fs=${freeShipping}`,
            buildLandingTitle({productTitle: name, leather, warranty, language}),
            buildLandingDescription({lead: leads[idx], engraving, warranty, freeShipping, language}),
          );
        }
      }
    });
  });

  const contentSrc = readFileSync(new URL('../app/lib/landing-content.server.ts', import.meta.url), 'utf8');
  const directHandles = [...contentSrc.matchAll(/^  '([a-z0-9-]+)':\s*\{/gm)].map((m) => m[1]);
  assert.equal(directHandles.length, 8, 'expected 8 direct landing pages');
  const directTitles: Record<string, string> = {
    'bilfold-wallet': 'Reven Bifold Wallet',
    'ardana-multibag': 'Reven Ardana Multibag',
    'ironhide-pouch': 'Reven Ironhide Pouch',
    'jayatra-handbag': 'Reven Jayatra Handbag',
    'lisbon-handbag': 'Reven Lisbon Handbag',
    'nakula-pouch-bag': 'Reven Nakula Pouch Bag',
    'oslo-multibag': 'Reven Oslo Multibag',
    'sadewa-multibag': 'Reven Sadewa Multibag',
  };
  directHandles.forEach((handle, i) => {
    const start = contentSrc.indexOf(`  '${handle}': {`);
    const end = i + 1 < directHandles.length ? contentSrc.indexOf(`  '${directHandles[i + 1]}': {`) : contentSrc.length;
    const block = contentSrc.slice(start, end);
    const leads = [...block.matchAll(/lead:\s*'((?:\\'|[^'])+)'/g)].map((m) => unescapeJs(m[1]));
    const points = [...block.matchAll(/points:\s*\['((?:\\'|[^'])+)'/g)].map((m) => unescapeJs(m[1]));
    assert.equal(leads.length, 2, `${handle} must have EN and ID leads`);
    assert.equal(points.length, 2, `${handle} must have EN and ID points`);
    (['EN', 'ID'] as const).forEach((language, idx) => {
      for (const engraving of [false, true]) {
        for (const freeShipping of [false, true]) {
          checkLpSeo(
            `${handle}/${language}/eng=${engraving}/fs=${freeShipping}`,
            buildLandingTitle({productTitle: directTitles[handle], leather: points[idx], warranty: true, language}),
            buildLandingDescription({lead: leads[idx], engraving, warranty: true, freeShipping, language}),
          );
        }
      }
    });
  });
}

console.log('storefront rules: all checks passed');
