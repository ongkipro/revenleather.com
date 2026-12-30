import * as serverBuild from 'virtual:react-router/server-build';
import {createRequestHandler, storefrontRedirect} from '@shopify/hydrogen';
import {createHydrogenRouterContext} from '~/lib/context';
import {currentPath} from '~/lib/redirects';
import {getMarketRedirect, isDevHost, isIndonesiaHost} from '~/lib/i18n';

/**
 * Export a fetch handler in module format for Oxygen edge runtime.
 */
export default {
  async fetch(
    request: Request,
    env: Env,
    executionContext: ExecutionContext,
  ): Promise<Response> {
    try {
      // Shopify Markets emits /id/... and /en/... subfolders; on this storefront the
      // domain carries those languages, so normalize them. /ar is a real route segment.
      const url = new URL(request.url);
      // /ar is the Arabic subfolder of revenleather.com only; revenleather.id has no /ar.
      const prefix =
        url.pathname.match(/^\/(id|en)(?=\/|$)/i) ||
        (isIndonesiaHost(url.hostname) ? url.pathname.match(/^\/(ar)(?=\/|$)/i) : null);
      const requested = url.href;
      if (prefix) {
        // Collapse leading slashes so "/en//evil.com" can never become "//evil.com".
        url.pathname = (url.pathname.slice(prefix[0].length) || '/').replace(/^\/+/, '/');
        if (prefix[1].toLowerCase() === 'id' && !isDevHost(url.hostname)) {
          url.hostname = 'revenleather.id';
        }
      }
      // Shopify already redirects www.revenleather.com; www.revenleather.id reaches us.
      url.hostname = url.hostname.replace(/^www\./, '');
      // Moved addresses and trailing slashes, so an old link takes one hop.
      if (/^(GET|HEAD)$/.test(request.method)) url.pathname = currentPath(url.pathname);
      if (url.href !== requested) return Response.redirect(url.href, 301);

      const hydrogenContext = await createHydrogenRouterContext(
        request,
        env,
        executionContext,
      );

      // Country lock: buyers always land on their Shopify market domain.
      const marketRedirect = getMarketRedirect(request, hydrogenContext.session);
      if (marketRedirect) {
        // Leaving a country preview clears it on the way out.
        if (hydrogenContext.session.isPending) {
          marketRedirect.headers.set('Set-Cookie', await hydrogenContext.session.commit());
        }
        return marketRedirect;
      }

      /**
       * Create a Hydrogen request handler that internally
       * delegates to React Router for routing and rendering.
       */
      const handleRequest = createRequestHandler({
        build: serverBuild,
        mode: process.env.NODE_ENV,
        getLoadContext: () => hydrogenContext,
      });

      const response = await handleRequest(request);
      // HTML and loader data depend on the buyer's country (market, currency, redirect).
      response.headers.append('Vary', 'oxygen-buyer-country');
      if (response.status === 503) {
        // Set here because React Router drops the headers of a thrown Response.
        response.headers.set('Retry-After', '60');
        response.headers.set('Cache-Control', 'no-store');
      }

      if (hydrogenContext.session.isPending) {
        response.headers.set(
          'Set-Cookie',
          await hydrogenContext.session.commit(),
        );
      }

      if (response.status === 404) {
        /**
         * Check for redirects only when there's a 404 from the app.
         * If the redirect doesn't exist, then `storefrontRedirect`
         * will pass through the 404 response.
         */
        return storefrontRedirect({
          request,
          response,
          storefront: hydrogenContext.storefront,
        });
      }

      return response;
    } catch (error) {
      console.error(error);
      return new Response('An unexpected error occurred', {status: 500});
    }
  },
};
