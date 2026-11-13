import {ServerRouter} from 'react-router';
import {isbot} from 'isbot';
import {renderToReadableStream} from 'react-dom/server';
import {
  createContentSecurityPolicy,
  type HydrogenRouterContextProvider,
} from '@shopify/hydrogen';
import type {EntryContext} from 'react-router';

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
      'https://www.google.com',
      'https://www.google.co.id',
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
      'https://www.google.com',
      'https://www.google.co.id',
      'https://ad.doubleclick.net',
      'https://www.merchant-center-analytics.goog',
      // Meta pixel "OpenBridge" gateways from connect.facebook.net/signals/config/<pixel>
      // (verified 2026-11-10). Pinned hosts, not *.on.aws / *.cloud.run, so CSP still
      // blocks arbitrary multi-tenant endpoints. If Meta rotates them, events stop until
      // these are updated (check the pixel config URL).
      'https://fh-118116076e9a4c2a96a99fbb70bea2a0.ecs.us-west-2.on.aws',
      'https://snofje0za8n8.cloud.run',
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
