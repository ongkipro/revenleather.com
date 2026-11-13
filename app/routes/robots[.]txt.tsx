import type {LoaderFunctionArgs} from 'react-router';
import {ID_URL, PRIMARY_URL} from '~/lib/domain';

export function loader({request, context}: LoaderFunctionArgs) {
  const isID =
    context.storefront.i18n.language === 'ID' ||
    new URL(request.url).hostname.endsWith('.id');
  const baseUrl = isID ? ID_URL : PRIMARY_URL;

  const arRules = isID
    ? []
    : [
        'Disallow: /ar/cart',
        'Disallow: /ar/orders',
        'Disallow: /ar/account',
        'Disallow: /ar/checkout',
        'Disallow: /ar/search?*',
      ];

  const robots = [
    'User-agent: *',
    'Disallow: /admin',
    'Disallow: /cart',
    'Disallow: /orders',
    'Disallow: /account',
    'Disallow: /checkout',
    'Disallow: /search?*',
    ...arRules,
    'Allow: /',
    '',
    `Sitemap: ${baseUrl}/sitemap.xml`,
  ].join('\n');

  return new Response(robots, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'max-age=86400, s-maxage=86400',
    },
  });
}
