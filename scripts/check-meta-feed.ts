// Run: node scripts/check-meta-feed.ts
// Locks the Meta Commerce Malaysia (MYR) CSV catalog feed contract (app/lib/meta-catalog-feed.ts).
import assert from 'node:assert/strict';
import {
  META_CATALOG_HEADERS,
  buildMetaCatalogCsv,
  cleanFeedText,
  csvCell,
  formatMetaPrice,
  numericShopifyId,
  type MetaFeedProduct,
} from '../app/lib/meta-catalog-feed.ts';

assert.equal(numericShopifyId('gid://shopify/ProductVariant/47810893217846'), '47810893217846');
assert.equal(numericShopifyId('gid://shopify/Product/9379530801206'), '9379530801206');
assert.equal(numericShopifyId('invalid'), '');

assert.equal(formatMetaPrice('175.0', 'MYR'), '175.00 MYR');
assert.equal(formatMetaPrice(269, 'myr'), '269.00 MYR');
assert.equal(formatMetaPrice('0', 'MYR'), null);
assert.equal(formatMetaPrice('-10', 'MYR'), null);
assert.equal(formatMetaPrice('100', 'INVALID'), null);

assert.equal(cleanFeedText('<p>Full-grain&nbsp;<b>leather</b> &amp; brass</p>'), 'Full-grain leather & brass');
assert.equal(csvCell('Plain'), 'Plain');
assert.equal(csvCell('Black, "Matte"'), '"Black, ""Matte"""');
assert.equal(csvCell('=SUM(A1:A2)'), "'=SUM(A1:A2)");

const sampleProducts: MetaFeedProduct[] = [
  {
    id: 'gid://shopify/Product/9379530801206',
    handle: 'abimana-mini-pouch',
    title: 'Abimana Mini Pouch',
    description: 'Handcrafted full-grain leather pouch, built for daily carry.',
    vendor: 'Reven Leather',
    productType: 'Clutch',
    tags: ['engraving-included'],
    featuredImage: {url: 'https://cdn.shopify.com/abimana-main.jpg'},
    images: {
      nodes: [
        {url: 'https://cdn.shopify.com/abimana-main.jpg'},
        {url: 'https://cdn.shopify.com/abimana-tan.jpg'},
        {url: 'https://cdn.shopify.com/abimana-side.jpg'},
      ],
    },
    collections: {
      nodes: [
        {handle: 'frontpage', title: 'Home page'},
        {handle: 'handbag-clutch', title: 'Clutches & Daily Pouches'},
      ],
    },
    variants: {
      nodes: [
        {
          id: 'gid://shopify/ProductVariant/47810893217846',
          title: 'Tan',
          availableForSale: true,
          price: {amount: '175.0', currencyCode: 'MYR'},
          compareAtPrice: {amount: '286.0', currencyCode: 'MYR'},
          image: {url: 'https://cdn.shopify.com/abimana-tan.jpg'},
          selectedOptions: [{name: 'Color', value: 'Tan'}],
        },
        {
          id: 'gid://shopify/ProductVariant/47810893250614',
          title: 'Brown',
          availableForSale: false,
          price: {amount: '175.0', currencyCode: 'MYR'},
          compareAtPrice: {amount: '175.0', currencyCode: 'MYR'},
          image: null,
          selectedOptions: [{name: 'Color', value: 'Brown'}],
        },
      ],
    },
  },
  // Add-on product must be excluded even if returned.
  {
    id: 'gid://shopify/Product/999999',
    handle: 'grafir-nama',
    title: 'Name Engraving',
    tags: ['addon'],
    featuredImage: {url: 'https://cdn.shopify.com/engraving.jpg'},
    variants: {
      nodes: [
        {
          id: 'gid://shopify/ProductVariant/888888',
          title: 'Default Title',
          availableForSale: true,
          price: {amount: '25.0', currencyCode: 'MYR'},
        },
      ],
    },
  },
  // Non-MYR variant must never leak into the Malaysia feed.
  {
    id: 'gid://shopify/Product/777777',
    handle: 'usd-leak-check',
    title: 'USD Leak Check',
    featuredImage: {url: 'https://cdn.shopify.com/usd.jpg'},
    variants: {
      nodes: [
        {
          id: 'gid://shopify/ProductVariant/666666',
          title: 'Default Title',
          availableForSale: true,
          price: {amount: '60.99', currencyCode: 'USD'},
        },
      ],
    },
  },
  // Variant with no image must be skipped cleanly.
  {
    id: 'gid://shopify/Product/555555',
    handle: 'no-image-product',
    title: 'No Image Product',
    variants: {
      nodes: [
        {
          id: 'gid://shopify/ProductVariant/444444',
          title: 'Default Title',
          availableForSale: true,
          price: {amount: '99.0', currencyCode: 'MYR'},
        },
      ],
    },
  },
  // Single-variant valid MYR product keeps a clean URL without ?variant=.
  {
    id: 'gid://shopify/Product/111111',
    handle: 'single-variant-bag',
    title: 'Single Variant Bag',
    featuredImage: {url: 'https://cdn.shopify.com/single.jpg'},
    variants: {
      nodes: [
        {
          id: 'gid://shopify/ProductVariant/222222',
          title: 'Default Title',
          availableForSale: true,
          price: {amount: '210.0', currencyCode: 'MYR'},
        },
      ],
    },
  },
];

const result = buildMetaCatalogCsv(sampleProducts, {
  baseUrl: 'https://revenleather.com/',
  expectedCurrency: 'MYR',
});

assert.equal(result.rowCount, 3, 'only valid MYR non-addon variants with images are emitted');
assert.equal(result.skippedCount, 3, 'addon, USD, and no-image variants are skipped');

const lines = result.csv.trim().split('\n');
assert.equal(lines.length, 4, 'header + 3 variant rows');
assert.equal(lines[0], META_CATALOG_HEADERS.join(','));

// Row 1: compareAtPrice > price -> regular price = 286.00 MYR, sale_price = 175.00 MYR, variant deep link
assert.ok(lines[1].startsWith('47810893217846,9379530801206,Abimana Mini Pouch,'));
assert.ok(lines[1].includes(',in stock,new,286.00 MYR,175.00 MYR,https://revenleather.com/products/abimana-mini-pouch?variant=47810893217846,https://cdn.shopify.com/abimana-tan.jpg,'));
assert.ok(lines[1].includes(',Reven Leather,Tan,,Clutch,Clutches & Daily Pouches'));
assert.ok(!lines[1].includes('https://cdn.shopify.com/abimana-tan.jpg,https://cdn.shopify.com/abimana-tan.jpg'), 'primary image excluded from additional_image_link');

// Row 2: compareAtPrice === price -> no sale_price; out of stock; falls back to featuredImage; variant deep link
assert.ok(lines[2].startsWith('47810893250614,9379530801206,Abimana Mini Pouch,'));
assert.ok(lines[2].includes(',out of stock,new,175.00 MYR,,https://revenleather.com/products/abimana-mini-pouch?variant=47810893250614,https://cdn.shopify.com/abimana-main.jpg,'));

// Row 3: single-variant product keeps clean URL without ?variant=
assert.ok(lines[3].startsWith('222222,111111,Single Variant Bag,'));
assert.ok(lines[3].includes(',in stock,new,210.00 MYR,,https://revenleather.com/products/single-variant-bag,https://cdn.shopify.com/single.jpg,'));

// Zero-leak guard: USD and addon must not appear anywhere in CSV
assert.ok(!result.csv.includes('USD'));
assert.ok(!result.csv.includes('grafir-nama'));

console.log('check-meta-feed: PASS');
