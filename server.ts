import * as serverBuild from 'virtual:react-router/server-build';
import {createRequestHandler, storefrontRedirect} from '@shopify/hydrogen';
import {createHydrogenRouterContext} from '~/lib/context';
import {getMarketRedirect} from '~/lib/market-redirect.server';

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
      const prefix = url.pathname.match(/^\/(id|en)(?=\/|$)/i);
      if (prefix) {
        url.pathname = url.pathname.slice(prefix[0].length) || '/';
        url.searchParams.set('lang', prefix[1].toLowerCase());
        return Response.redirect(url.toString(), 301);
      }
      const hydrogenContext = await createHydrogenRouterContext(
        request,
        env,
        executionContext,
      );

      // Send first-time human visitors to their Shopify Markets domain (ID -> .id).
      const marketUrl = getMarketRedirect(request, {
        country: hydrogenContext.session.get('country'),
        cartId: hydrogenContext.cart.getCartId(),
      });
      if (marketUrl) {
        return new Response(null, {
          status: 302,
          headers: {Location: marketUrl, 'Cache-Control': 'no-store'},
        });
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
