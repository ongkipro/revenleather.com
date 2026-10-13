import type {LoaderFunctionArgs} from 'react-router';
import {COLLECTIONS_NAV} from '~/lib/navigation';
import {getBaseUrl, getHreflangLinks, ID_URL} from '~/lib/domain';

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
  priority: string;
  changefreq: string;
  lastmod?: string;
}

export async function loader({request, context}: LoaderFunctionArgs) {
  const baseUrl = getBaseUrl(request);

  const {storefront} = context;

  const staticPages: SitemapEntry[] = [
    {path: '', priority: '1.0', changefreq: 'daily'},
    {path: '/collections', priority: '0.9', changefreq: 'daily'},
    {path: '/collections/all', priority: '0.9', changefreq: 'daily'},
    {path: '/pages/about-us', priority: '0.7', changefreq: 'monthly'},
    {path: '/pages/our-heritage', priority: '0.7', changefreq: 'monthly'},
    {path: '/pages/materials-craftsmanship', priority: '0.7', changefreq: 'monthly'},
    {path: '/pages/warranty', priority: '0.8', changefreq: 'monthly'},
    {path: '/pages/contact-us', priority: '0.7', changefreq: 'monthly'},
    {path: '/pages/leather-care', priority: '0.7', changefreq: 'monthly'},
    {path: '/pages/faq', priority: '0.7', changefreq: 'monthly'},
    {path: '/pages/bespoke-corporate', priority: '0.7', changefreq: 'monthly'},
    {path: '/pages/shipping', priority: '0.7', changefreq: 'monthly'},
    {path: '/policies/privacy-policy', priority: '0.5', changefreq: 'yearly'},
    {path: '/policies/terms-of-service', priority: '0.5', changefreq: 'yearly'},
    {path: '/policies/refund-policy', priority: '0.5', changefreq: 'yearly'},
    {path: '/policies/shipping-policy', priority: '0.5', changefreq: 'yearly'},
  ];

  const collectionUrls: SitemapEntry[] = COLLECTIONS_NAV.map((c) => ({
    path: `/collections/${c.handle}`,
    priority: '0.8',
    changefreq: 'weekly',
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
        priority: '0.9',
        changefreq: 'weekly',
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
      const lines = [
        `    <loc>${baseUrl}${prefix}${entry.path}</loc>`,
        ...alternates,
        entry.lastmod ? `    <lastmod>${entry.lastmod}</lastmod>` : null,
        `    <changefreq>${entry.changefreq}</changefreq>`,
        `    <priority>${entry.priority}</priority>`,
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
