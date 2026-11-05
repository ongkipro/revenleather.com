import type {LoaderFunctionArgs} from 'react-router';
import {COLLECTIONS_NAV} from '~/lib/navigation';
import {getHreflangLinks, ID_URL, PRIMARY_URL} from '~/lib/domain';

const SITEMAP_QUERY = `#graphql
  query SitemapData($country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    products(first: 250) {
      nodes {
        handle
        updatedAt
      }
    }
  }
` as const;

interface SitemapEntry {
  path: string;
  lastmod?: string;
}

export async function loader({request, context}: LoaderFunctionArgs) {
  const {storefront} = context;
  const isID =
    storefront.i18n.country === 'ID' ||
    new URL(request.url).hostname.endsWith('.id');
  const baseUrl = isID ? ID_URL : PRIMARY_URL;

  const staticPages: SitemapEntry[] = [
    {path: ''},
    {path: '/collections'},
    {path: '/collections/all'},
    {path: '/pages/about-us'},
    {path: '/pages/our-heritage'},
    {path: '/pages/materials-craftsmanship'},
    {path: '/pages/warranty'},
    {path: '/pages/contact-us'},
    {path: '/pages/leather-care'},
    {path: '/pages/faq'},
    {path: '/pages/bespoke-corporate'},
    {path: '/pages/shipping'},
    {path: '/policies/privacy-policy'},
    {path: '/policies/terms-of-service'},
    {path: '/policies/refund-policy'},
    {path: '/policies/shipping-policy'},
  ];

  const collectionUrls: SitemapEntry[] = COLLECTIONS_NAV.map((c) => ({
    path: `/collections/${c.handle}`,
  }));

  let productUrls: SitemapEntry[] = [];

  try {
    const data = await storefront.query(SITEMAP_QUERY, {
      variables: {
        country: storefront.i18n.country,
        language: storefront.i18n.language,
      },
    });

    if (data?.products?.nodes) {
      productUrls = data.products.nodes.map((p: any) => ({
        path: `/products/${p.handle}`,
        lastmod: p.updatedAt ? p.updatedAt.split('T')[0] : undefined,
      }));
    }
  } catch (e) {
    console.error('Error fetching dynamic sitemap entries:', e);
  }

  const allEntries = [
    ...staticPages,
    ...collectionUrls,
    ...productUrls,
  ];

  // revenleather.com lists English + /ar URLs; revenleather.id lists Indonesian URLs.
  // Every <url> carries the full hreflang cluster (Google sitemap hreflang format).
  const prefixes = baseUrl === ID_URL ? [''] : ['', '/ar'];
  const urls = allEntries.flatMap((entry) =>
    prefixes.map((prefix) => {
      const alternates = getHreflangLinks(entry.path || '/').map(
        (l) => `    <xhtml:link rel="alternate" hreflang="${l.hrefLang}" href="${l.href}"/>`,
      );
      const locPath = `${prefix}${entry.path}` || '/';
      const fullLoc = locPath === '/' ? baseUrl : `${baseUrl}${locPath}`;
      const lines = [
        `    <loc>${fullLoc}</loc>`,
        ...alternates,
        entry.lastmod ? `    <lastmod>${entry.lastmod}</lastmod>` : null,
      ].filter(Boolean);
      return `  <url>\n${lines.join('\n')}\n  </url>`;
    }),
  );

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control':
        'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
