import type {LoaderFunctionArgs} from 'react-router';

export function loader({request}: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const host = url.host;
  const baseUrl =
    host.includes('localhost') || host.includes('127.0.0.1')
      ? url.origin
      : 'https://revenleather.com';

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
