import type {LoaderFunctionArgs} from 'react-router';

export function loader({request}: LoaderFunctionArgs) {
  const url = new URL(request.url);

  const robots = `
User-agent: *
Disallow: /admin
Disallow: /cart
Disallow: /orders
Disallow: /account
Disallow: /checkout
Disallow: /*?*filter=*
Allow: /

Sitemap: ${url.origin}/sitemap.xml
`.trim();

  return new Response(robots, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'max-age=86400, s-maxage=86400',
    },
  });
}
