import type {LoaderFunctionArgs} from 'react-router';
import {getHreflangLinks, ID_URL, PRIMARY_URL} from '~/lib/domain';

const SITEMAP_QUERY = `#graphql
  query SitemapData($country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    products(first: 250) {
      nodes {
        handle
        updatedAt
        featuredImage {
          url
        }
      }
    }
    collections(first: 50) {
      nodes {
        handle
        updatedAt
        products(first: 1) {
          nodes {
            id
          }
        }
      }
    }
    pages(first: 50) {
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
  image?: string;
}

const xmlEscape = (v: string) =>
  v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function loader({request, context}: LoaderFunctionArgs) {
  const {storefront} = context;
  const isID =
    storefront.i18n.language === 'ID' ||
    new URL(request.url).hostname.endsWith('.id');
  const baseUrl = isID ? ID_URL : PRIMARY_URL;

  const staticPages: SitemapEntry[] = [
    {path: ''},
    {path: '/collections'},
    {path: '/collections/all'},
    {path: '/policies/privacy-policy'},
    {path: '/policies/terms-of-service'},
    {path: '/policies/refund-policy'},
    {path: '/policies/shipping-policy'},
  ];

  let collectionUrls: SitemapEntry[] = [];
  let pageUrls: SitemapEntry[] = [];
  let productUrls: SitemapEntry[] = [];

  try {
    const data = await storefront.query(SITEMAP_QUERY, {
      variables: {
        country: storefront.i18n.country,
        language: storefront.i18n.language,
      },
      cache: storefront.CacheLong(),
    });

    if (data?.errors) throw new Error(JSON.stringify(data.errors));

    if (data?.collections?.nodes) {
      collectionUrls = data.collections.nodes
        // Empty collections are thin pages; keep them out of the index.
        .filter((c: any) => c.handle && c.handle !== 'frontpage' && c.products?.nodes?.length)
        .map((c: any) => ({
          path: `/collections/${c.handle}`,
          lastmod: c.updatedAt ? c.updatedAt.split('T')[0] : undefined,
        }));
    }

    if (data?.pages?.nodes) {
      pageUrls = data.pages.nodes
        .filter((p: any) => p.handle && p.handle !== 'data-sharing-opt-out')
        .map((p: any) => ({
          path: `/pages/${p.handle}`,
          lastmod: p.updatedAt ? p.updatedAt.split('T')[0] : undefined,
        }));
    }

    if (data?.products?.nodes) {
      productUrls = data.products.nodes.map((p: any) => ({
        path: `/products/${p.handle}`,
        lastmod: p.updatedAt ? p.updatedAt.split('T')[0] : undefined,
        image: p.featuredImage?.url,
      }));
    }
  } catch (e) {
    console.error('Error fetching dynamic sitemap entries:', e);
    // A partial sitemap would be cached for an hour and drop every product; crawlers retry a 503.
    return new Response('Sitemap temporarily unavailable', {
      status: 503,
      headers: {'Retry-After': '300', 'Cache-Control': 'no-store'},
    });
  }

  const allEntries = [
    ...staticPages,
    ...pageUrls,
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
        entry.image
          ? `    <image:image><image:loc>${xmlEscape(entry.image)}</image:loc></image:image>`
          : null,
      ].filter(Boolean);
      return `  <url>\n${lines.join('\n')}\n  </url>`;
    }),
  );

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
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
