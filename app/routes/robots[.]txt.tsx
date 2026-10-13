import type {LoaderFunctionArgs} from 'react-router';
import {getBaseUrl} from '~/lib/domain';

export function loader({request}: LoaderFunctionArgs) {
  const baseUrl = getBaseUrl(request);

  const robots = `
User-agent: *
Disallow: /admin
Disallow: /cart
Disallow: /orders
Disallow: /account
Disallow: /checkout
Disallow: /*?*filter=*
Disallow: /search?*
Disallow: /blogs
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`.trim();

  return new Response(robots, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'max-age=86400, s-maxage=86400',
    },
  });
}
