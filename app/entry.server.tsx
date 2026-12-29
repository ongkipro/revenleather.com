import {ServerRouter} from 'react-router';
import {isbot} from 'isbot';
import {renderToReadableStream} from 'react-dom/server';
import {
  createContentSecurityPolicy,
  type HydrogenRouterContextProvider,
} from '@shopify/hydrogen';
import type {EntryContext} from 'react-router';

// Google Ads beacons go to the visitor's country domain, and CSP cannot wildcard a TLD.
// One per country in SHOPIFY_MARKETS that has one (google.com/supported_domains, 2026-12-30).
const GOOGLE_ADS_HOSTS = [
  'https://pagead2.googlesyndication.com',
  ...[
    'com', 'com.my', 'com.sg', 'at', 'com.au', 'ca', 'co.uk', 'co.nz', 'ae',
    'com.bh', 'com.eg', 'iq', 'com.kw', 'com.lb', 'co.ma', 'com.om', 'com.pk', 'ps',
    'com.qa', 'com.sa', 'sr', 'com.tj', 'tn', 'co.tz', 'co.id',
  ].map((tld) => `https://www.google.${tld}`),
];

export default async function handleRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  reactRouterContext: EntryContext,
  context: HydrogenRouterContextProvider,
) {
  const {nonce, header, NonceProvider} = createContentSecurityPolicy({
    shop: {
      checkoutDomain: context.env.PUBLIC_CHECKOUT_DOMAIN || 'checkout.revenleather.com',
      storeDomain: context.env.PUBLIC_STORE_DOMAIN || 'revenleather.com',
    },
    scriptSrc: [
      "'self'",
      'https://cdn.shopify.com',
      'https://connect.facebook.net',
      'https://www.googletagmanager.com',
      'https://www.googleadservices.com',
      'https://www.google.com',
      'https://googleads.g.doubleclick.net',
    ],
    styleSrc: [
      "'self'",
      "'unsafe-inline'",
      'https://cdn.shopify.com',
    ],
    fontSrc: [
      "'self'",
      'https://cdn.shopify.com',
      'data:',
    ],
    mediaSrc: [
      "'self'",
      'https://cdn.shopify.com',
      'blob:',
    ],
    imgSrc: [
      "'self'",
      'https://cdn.shopify.com',
      'https://shopify.com',
      'https://img.berdu.my.id',
      'https://images.unsplash.com',
      'https://www.facebook.com',
      'https://connect.facebook.net',
      'https://www.googletagmanager.com',
      'https://*.google-analytics.com',
      'https://*.g.doubleclick.net',
      'https://googleads.g.doubleclick.net',
      'https://www.googleadservices.com',
      ...GOOGLE_ADS_HOSTS,
      'https://ad.doubleclick.net',
      'data:',
      'blob:',
    ],
    connectSrc: [
      "'self'",
      'https://euzdfv-ur.myshopify.com',
      'https://revenleather.com',
      'https://*.revenleather.com',
      'https://revenleather.id',
      'https://*.revenleather.id',
      'https://checkout.revenleather.com',
      'https://account.revenleather.com',
      // Shopify's own storefront performance metrics (perf-kit, loaded by Hydrogen
      // analytics). Blocked before 2026-11-10, which only produced CSP console errors.
      'https://otlp-http-production.shopifysvc.com',
      'https://www.facebook.com',
      'https://connect.facebook.net',
      'https://www.googletagmanager.com',
      'https://*.google-analytics.com',
      'https://*.analytics.google.com',
      'https://*.g.doubleclick.net',
      'https://googleads.g.doubleclick.net',
      'https://www.googleadservices.com',
      ...GOOGLE_ADS_HOSTS,
      'https://ad.doubleclick.net',
      'https://www.merchant-center-analytics.goog',
    ],
    // Meta pixel posts /tr through a hidden iframe on www.facebook.com.
    frameSrc: [
      'https://www.googletagmanager.com',
      'https://td.doubleclick.net',
      'https://www.facebook.com',
    ],
  });

  const body = await renderToReadableStream(
    <NonceProvider>
      <ServerRouter
        context={reactRouterContext}
        url={request.url}
        nonce={nonce}
      />
    </NonceProvider>,
    {
      nonce,
      signal: request.signal,
      onError(error) {
        console.error(error);
        responseStatusCode = 500;
      },
    },
  );

  if (isbot(request.headers.get('user-agent'))) {
    await body.allReady;
  }

  responseHeaders.set('Content-Type', 'text/html');
  responseHeaders.set('Content-Security-Policy', header);
  if (responseStatusCode === 404) {
    responseHeaders.set('X-Robots-Tag', 'noindex, nofollow');
  }

  return new Response(body, {
    headers: responseHeaders,
    status: responseStatusCode,
  });
}
