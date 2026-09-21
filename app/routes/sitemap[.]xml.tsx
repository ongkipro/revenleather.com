import type {LoaderFunctionArgs} from 'react-router';
import {COLLECTIONS_NAV} from '~/lib/navigation';

export async function loader({request, context}: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const baseUrl = url.origin;

  const collections = COLLECTIONS_NAV.map((c) => `/collections/${c.handle}`);
  const staticRoutes = [
    '',
    '/collections/all',
    '/pages/tentang-kami',
    '/pages/garansi-resmi',
    '/policies/kebijakan-privasi',
    '/policies/syarat-ketentuan',
  ];

  const allUrls = [...staticRoutes, ...collections];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (path) => `  <url>
    <loc>${baseUrl}${path}</loc>
    <changefreq>daily</changefreq>
    <priority>${path === '' ? '1.0' : '0.8'}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'max-age=86400, s-maxage=86400',
    },
  });
}
