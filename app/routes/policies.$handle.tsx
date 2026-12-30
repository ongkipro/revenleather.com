import type {LoaderFunctionArgs} from 'react-router';
import {redirect} from 'react-router';
import {movedTo} from '~/lib/redirects';

/** Checkout and Shopify's generated texts still link to /policies/*; the pages live under /pages. */
export function loader({request}: LoaderFunctionArgs) {
  const moved = movedTo(request.url);
  if (!moved) throw new Response('Policy not found', {status: 404});
  return redirect(moved, 301);
}
