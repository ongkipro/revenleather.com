// Runnable check: npx jiti scripts/check-pricing-localization.mjs
import assert from 'node:assert/strict';
import {INDONESIA_LOCAL_PRICES, localizeProduct, localizeProducts} from '../app/lib/pricing.ts';

console.log('Testing pricing localization invariants...');

// 1. Verify 80 products in dictionary
const handles = Object.keys(INDONESIA_LOCAL_PRICES);
assert.equal(handles.length, 80, `Expected 80 products in pricing dictionary, got ${handles.length}`);

// 2. Verify key representative products
const adam = INDONESIA_LOCAL_PRICES['adam-clutch-bag'];
assert.equal(adam.price, 510100);
assert.equal(adam.usdPrice, 73);
assert.equal(adam.usdCompareAtPrice, 102);

const abimana = INDONESIA_LOCAL_PRICES['abimana-mini-pouch'];
assert.equal(abimana.price, 360100);
assert.equal(abimana.usdPrice, 57);
assert.equal(abimana.usdCompareAtPrice, 80);

const apollo = INDONESIA_LOCAL_PRICES['alw'];
assert.equal(apollo.price, 220100);
assert.equal(apollo.usdPrice, 41);

const harier = INDONESIA_LOCAL_PRICES['harier-backpack'];
assert.equal(harier.price, 2370100);
assert.equal(harier.usdPrice, 280);

// 3. Verify formula consistency across all 80 products: round(((local * 2) + 300000) / 18000)
for (const [h, data] of Object.entries(INDONESIA_LOCAL_PRICES)) {
  const expectedUsd = Math.round(((data.price * 2) + 300000) / 18000);
  assert.equal(
    data.usdPrice,
    expectedUsd,
    `Product ${h} USD price ${data.usdPrice} does not match formula ${expectedUsd}`
  );
}

// 4. Test localizeProduct behavior
const mockProduct = {
  id: 'test-1',
  handle: 'adam-clutch-bag',
  title: 'Adam Clutch Bag',
  priceRange: {
    minVariantPrice: {amount: '73.00', currencyCode: 'USD'},
    maxVariantPrice: {amount: '73.00', currencyCode: 'USD'},
  },
  variants: {
    nodes: [
      {id: 'v-1', price: {amount: '73.00', currencyCode: 'USD'}},
      {id: 'v-2', price: {amount: '73.00', currencyCode: 'USD'}},
    ],
  },
};

// When market is US: should stay USD untouched
const usResult = localizeProduct(mockProduct, 'US');
assert.equal(usResult.priceRange.minVariantPrice.amount, '73.00');
assert.equal(usResult.priceRange.minVariantPrice.currencyCode, 'USD');

// When market is ID: should become IDR 510100
const idResult = localizeProduct(mockProduct, 'ID');
assert.equal(idResult.priceRange.minVariantPrice.amount, '510100');
assert.equal(idResult.priceRange.minVariantPrice.currencyCode, 'IDR');
assert.equal(idResult.variants.nodes[0].price.amount, '510100');
assert.equal(idResult.variants.nodes[0].price.currencyCode, 'IDR');

// 5. Test localizeProducts array
const arrayResult = localizeProducts([mockProduct], 'ID');
assert.equal(arrayResult[0].priceRange.minVariantPrice.amount, '510100');

console.log('✔ All pricing localization checks passed (80/80 products verified)!');
