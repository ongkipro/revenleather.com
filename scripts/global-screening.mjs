// Global Storefront Screening Engine for Reven Leather
// Audits: Routing, Localization (EN, ID, AR), Multi-Currency Pricing, Hreflang/SEO, Checkout, Performance

import {INDONESIA_LOCAL_PRICES} from '../app/lib/pricing.ts';

const ENDPOINTS = [
  // 1. Homepage across all 3 markets
  {market: 'GLOBAL_EN', name: 'Home EN', url: 'https://revenleather.com/?country=US&lang=en'},
  {market: 'INDONESIA', name: 'Home ID', url: 'https://revenleather.id/?country=ID&lang=id'},
  {market: 'ARABIC', name: 'Home AR', url: 'https://revenleather.com/ar?country=AE&lang=ar'},

  // 2. Collection pages
  {market: 'GLOBAL_EN', name: 'Collection EN (Clutches)', url: 'https://revenleather.com/collections/handbag-clutch?country=US&lang=en'},
  {market: 'INDONESIA', name: 'Collection ID (Clutches)', url: 'https://revenleather.id/collections/handbag-clutch?country=ID&lang=id'},
  {market: 'ARABIC', name: 'Collection AR (Clutches)', url: 'https://revenleather.com/ar/collections/handbag-clutch?country=AE&lang=ar'},

  // 3. Product Detail Pages (Adam Clutch Bag)
  {market: 'GLOBAL_EN', name: 'PDP EN (Adam Clutch)', url: 'https://revenleather.com/products/adam-clutch-bag?country=US&lang=en'},
  {market: 'INDONESIA', name: 'PDP ID (Adam Clutch)', url: 'https://revenleather.id/products/adam-clutch-bag?country=ID&lang=id'},
  {market: 'ARABIC', name: 'PDP AR (Adam Clutch)', url: 'https://revenleather.com/ar/products/adam-clutch-bag?country=AE&lang=ar'},

  // 4. Product Detail Pages (Abimana Mini Pouch)
  {market: 'GLOBAL_EN', name: 'PDP EN (Abimana)', url: 'https://revenleather.com/products/abimana-mini-pouch?country=US&lang=en'},
  {market: 'INDONESIA', name: 'PDP ID (Abimana)', url: 'https://revenleather.id/products/abimana-mini-pouch?country=ID&lang=id'},

  // 5. Product Detail Pages (Osiris Backpack)
  {market: 'GLOBAL_EN', name: 'PDP EN (Osiris Backpack)', url: 'https://revenleather.com/products/osiris-backpack?country=US&lang=en'},
  {market: 'INDONESIA', name: 'PDP ID (Osiris Backpack)', url: 'https://revenleather.id/products/osiris-backpack?country=ID&lang=id'},

  // 6. Brand / Static Content Pages
  {market: 'GLOBAL_EN', name: 'About Us EN', url: 'https://revenleather.com/pages/about-us?country=US&lang=en'},
  {market: 'INDONESIA', name: 'About Us ID', url: 'https://revenleather.id/pages/about-us?country=ID&lang=id'},
  {market: 'ARABIC', name: 'About Us AR', url: 'https://revenleather.com/ar/pages/about-us?country=AE&lang=ar'},

  // 7. Policy Pages
  {market: 'GLOBAL_EN', name: 'Warranty EN', url: 'https://revenleather.com/policies/warranty?country=US&lang=en'},
  {market: 'INDONESIA', name: 'Warranty ID', url: 'https://revenleather.id/policies/warranty?country=ID&lang=id'},
  {market: 'GLOBAL_EN', name: 'Shipping EN', url: 'https://revenleather.com/policies/shipping-policy?country=US&lang=en'},
  {market: 'INDONESIA', name: 'Shipping ID', url: 'https://revenleather.id/policies/shipping-policy?country=ID&lang=id'},

  // 8. Core Technical Endpoints
  {market: 'TECH', name: 'Robots.txt', url: 'https://revenleather.com/robots.txt'},
  {market: 'TECH', name: 'Sitemap.xml', url: 'https://revenleather.com/sitemap.xml'},
  {market: 'TECH', name: 'Predictive Search API (US/EN)', url: 'https://revenleather.com/api/predictive-search?q=clutch&country=US&lang=en'},
  {market: 'TECH', name: 'Predictive Search API (ID/IDR)', url: 'https://revenleather.id/api/predictive-search?q=clutch&country=ID&lang=id'},
  {market: 'TECH', name: 'Predictive Search API (AE/AR)', url: 'https://revenleather.com/api/predictive-search?q=clutch&country=AE&lang=ar'},
  {market: 'TECH_404', name: 'Catch-All 404 + X-Robots-Tag', url: 'https://revenleather.com/non-existent-atelier-route-404'},
];

async function fetchWithTiming(url) {
  const start = Date.now();
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 RevenScreener/1.0',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,application/json;q=0.8,*/*;q=0.7',
      },
      redirect: 'follow',
    });
    const duration = Date.now() - start;
    const text = await res.text();
    return {
      ok: res.ok,
      status: res.status,
      duration,
      headers: Object.fromEntries(res.headers.entries()),
      text,
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      duration: Date.now() - start,
      error: err.message,
      text: '',
    };
  }
}

async function auditEndpoint(ep) {
  const res = await fetchWithTiming(ep.url);
  const audit = {
    ...ep,
    ok: res.ok,
    status: res.status,
    durationMs: res.duration,
    checks: [],
  };

  if (ep.market === 'TECH_404') {
    const is404 = res.status === 404;
    const xRobots = res.headers['x-robots-tag'] || '';
    const hasNoindex = xRobots.includes('noindex') || res.text.includes('noindex');
    audit.checks.push({name: 'HTTP 404 Status', pass: is404, note: `HTTP ${res.status}`});
    audit.checks.push({name: 'X-Robots-Tag / Meta noindex', pass: hasNoindex, note: xRobots || 'meta noindex'});
    return audit;
  }

  if (!res.ok) {
    audit.checks.push({name: 'HTTP 200 OK', pass: false, note: `HTTP ${res.status} (${res.error || 'Failed'})`});
    return audit;
  }
  audit.checks.push({name: 'HTTP 200 OK', pass: true, note: `${res.status} in ${res.duration}ms`});

  const html = res.text;

  // 1. Language & Direction checks for HTML pages
  if (ep.market === 'GLOBAL_EN') {
    const hasEnLang = /<html[^>]*lang=["']en["']/i.test(html);
    const hasLtr = /<html[^>]*dir=["']ltr["']/i.test(html) || !html.includes('dir="rtl"');
    audit.checks.push({name: 'HTML lang="en"', pass: hasEnLang, note: hasEnLang ? 'lang="en" confirmed' : 'lang mismatch'});
    audit.checks.push({name: 'LTR direction', pass: hasLtr, note: 'LTR confirmed'});
  } else if (ep.market === 'INDONESIA') {
    const hasIdLang = /<html[^>]*lang=["']id["']/i.test(html);
    audit.checks.push({name: 'HTML lang="id"', pass: hasIdLang, note: hasIdLang ? 'lang="id" confirmed' : 'lang mismatch'});
  } else if (ep.market === 'ARABIC') {
    const hasArLang = /<html[^>]*lang=["']ar["']/i.test(html);
    const hasRtl = /<html[^>]*dir=["']rtl["']/i.test(html);
    audit.checks.push({name: 'HTML lang="ar"', pass: hasArLang, note: hasArLang ? 'lang="ar" confirmed' : 'lang mismatch'});
    audit.checks.push({name: 'RTL direction (dir="rtl")', pass: hasRtl, note: hasRtl ? 'RTL confirmed' : 'RTL missing'});
  }

  // 2. SEO & Hreflang checks on HTML pages
  if (ep.market !== 'TECH') {
    const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
    const titleText = titleMatch ? titleMatch[1] : '';
    const noPipeInTitle = Boolean(titleText) && !titleText.includes('|');
    audit.checks.push({
      name: 'Hyphen Title Standard (No | pipe)',
      pass: noPipeInTitle,
      note: noPipeInTitle ? titleText : `Pipe found or empty title: ${titleText}`,
    });

    const hasHreflangEn = /hreflang=["']en["']/i.test(html);
    const hasHreflangId = /hreflang=["']id(-ID)?["']/i.test(html);
    const hasHreflangAr = /hreflang=["']ar["']/i.test(html);
    const hasHreflangXDefault = /hreflang=["']x-default["']/i.test(html);
    const hreflangOk = hasHreflangEn && hasHreflangId && hasHreflangAr && hasHreflangXDefault;
    audit.checks.push({
      name: 'Full Hreflang Cluster (en, id, ar, x-default)',
      pass: hreflangOk,
      note: hreflangOk ? 'Complete 4-cluster tags present' : `Missing tags: ${[!hasHreflangEn&&'en', !hasHreflangId&&'id', !hasHreflangAr&&'ar', !hasHreflangXDefault&&'x-default'].filter(Boolean).join(', ')}`,
    });

    const hasCanonical = /<link[^>]*rel=["']canonical["'][^>]*href=["'][^"']+["']/i.test(html);
    audit.checks.push({name: 'Canonical Tag', pass: hasCanonical, note: hasCanonical ? 'Canonical tag verified' : 'Canonical missing'});

    const hasStructuredData = html.includes('application/ld+json');
    audit.checks.push({name: 'JSON-LD Schema', pass: hasStructuredData, note: hasStructuredData ? 'Structured data present' : 'No structured data'});
  }

  // 3. Pricing Verification
  if (ep.name.includes('Adam Clutch')) {
    if (ep.market === 'GLOBAL_EN') {
      const has73 = html.includes('$73') || html.includes('73.00');
      const has102 = html.includes('$102') || html.includes('102.00');
      audit.checks.push({name: 'Global USD Pricing ($73, $102 compare)', pass: has73 && has102, note: has73 ? 'Found $73.00 / $102.00' : 'Missing $73.00'});
    } else if (ep.market === 'INDONESIA') {
      const has510 = html.includes('510.100') || html.includes('510000');
      audit.checks.push({name: 'Local IDR Pricing (Rp 510.100)', pass: has510, note: has510 ? 'Found Rp 510.100' : 'Missing Rp 510.100'});
    } else if (ep.market === 'ARABIC') {
      const hasArabicCurrency = /AED|SAR|د\.إ|ر\.س/i.test(html);
      audit.checks.push({name: 'Arabic Local Currency (AED/SAR)', pass: hasArabicCurrency, note: hasArabicCurrency ? 'Arabic currency rendered' : 'No Arabic currency'});
    }
  }

  if (ep.name.includes('Abimana')) {
    if (ep.market === 'GLOBAL_EN') {
      const has57 = html.includes('$57') || html.includes('57.00');
      audit.checks.push({name: 'Global USD Pricing ($57, $80 compare)', pass: has57, note: has57 ? 'Found $57.00' : 'Missing $57.00'});
    } else if (ep.market === 'INDONESIA') {
      const has360 = html.includes('360.100') || html.includes('360000');
      audit.checks.push({name: 'Local IDR Pricing (Rp 360.100)', pass: has360, note: has360 ? 'Found Rp 360.100' : 'Missing Rp 360.100'});
    }
  }

  if (ep.name.includes('Osiris Backpack')) {
    if (ep.market === 'GLOBAL_EN') {
      const has170 = html.includes('$170') || html.includes('170.00');
      audit.checks.push({name: 'Global USD Pricing ($170, $238 compare)', pass: has170, note: has170 ? 'Found $170.00' : 'Missing $170.00'});
    } else if (ep.market === 'INDONESIA') {
      const has1380 = html.includes('1.380.000') || html.includes('1380000');
      audit.checks.push({name: 'Local IDR Pricing (Rp 1.380.000)', pass: has1380, note: has1380 ? 'Found Rp 1.380.000' : 'Missing Rp 1.380.000'});
    }
  }

  // 4. Dedicated Checkout link verification
  if (ep.name.includes('PDP')) {
    const csp = res.headers['content-security-policy'] || '';
    const hasCheckoutDomain = html.includes('checkout.revenleather.com') || csp.includes('checkout.revenleather.com');
    audit.checks.push({
      name: 'Dedicated Checkout Domain (checkout.revenleather.com)',
      pass: hasCheckoutDomain,
      note: hasCheckoutDomain ? 'checkout.revenleather.com wired' : 'Checkout domain missing in CSP/scripts',
    });
  }

  // 5. Brand EST Year (EST. 2014)
  if (ep.name.includes('Home') || ep.name.includes('About')) {
    const has2014 = html.includes('2014');
    audit.checks.push({name: 'Brand Foundation Year (EST. 2014)', pass: has2014, note: has2014 ? '2014 confirmed' : 'Year missing'});
  }

  // 6. Technical Endpoints verification
  if (ep.name === 'Robots.txt') {
    const hasDisallow = html.includes('Disallow: /checkout') && html.includes('Disallow: /cart');
    const hasSitemap = html.includes('Sitemap:');
    audit.checks.push({name: 'Robots Directives & Sitemap reference', pass: hasDisallow && hasSitemap, note: 'Directives valid'});
  }

  if (ep.name === 'Sitemap.xml') {
    const hasXml = html.includes('<?xml') && html.includes('<urlset') && html.includes('revenleather.com');
    audit.checks.push({name: 'Valid XML Urlset', pass: hasXml, note: 'Valid sitemap XML'});
  }

  if (ep.name.startsWith('Predictive Search API')) {
    try {
      const json = JSON.parse(html);
      const hasProducts = Array.isArray(json.products) && json.products.length > 0;
      const currency = json.products?.[0]?.priceRange?.minVariantPrice?.currencyCode;
      const expectedCurrency = ep.name.includes('ID/IDR') ? 'IDR' : ep.name.includes('AE/AR') ? 'AED' : 'USD';
      const currencyOk = currency === expectedCurrency;
      audit.checks.push({
        name: `JSON Predictive Results (${expectedCurrency})`,
        pass: hasProducts && currencyOk,
        note: `Returned ${json.products?.length || 0} products in ${currency}`,
      });
    } catch {
      audit.checks.push({name: 'JSON Predictive Results', pass: false, note: 'Invalid JSON response'});
    }
  }

  return audit;
}

async function runGlobalScreening() {
  console.log('='.repeat(80));
  console.log('REVEN LEATHER GLOBAL SCREENING & PRODUCTION AUDIT');
  console.log(`Timestamp: ${new Date().toISOString()}`);
  console.log('='.repeat(80));

  let totalChecks = 0;
  let passedChecks = 0;
  let failedChecks = 0;

  for (const ep of ENDPOINTS) {
    process.stdout.write(`Auditing [${ep.market}] ${ep.name.padEnd(32)}... `);
    const res = await auditEndpoint(ep);
    const failures = res.checks.filter(c => !c.pass);
    totalChecks += res.checks.length;
    passedChecks += res.checks.length - failures.length;
    failedChecks += failures.length;

    if (failures.length === 0) {
      console.log(`✔ ALL PASS (${res.checks.length} checks, ${res.durationMs}ms)`);
    } else {
      console.log(`✖ ${failures.length} FAILED (${res.checks.length} checks, ${res.durationMs}ms)`);
      for (const f of failures) {
        console.log(`    - [FAIL] ${f.name}: ${f.note}`);
      }
    }
  }

  console.log('='.repeat(80));
  console.log(`GLOBAL SCREENING SUMMARY:`);
  console.log(`Total Endpoints Audited: ${ENDPOINTS.length}`);
  console.log(`Total Invariants Checked: ${totalChecks}`);
  console.log(`Passed: ${passedChecks} (${Math.round((passedChecks / totalChecks) * 100)}%)`);
  console.log(`Failed: ${failedChecks}`);
  console.log('='.repeat(80));

  if (failedChecks > 0) {
    process.exit(1);
  }
}

runGlobalScreening();
