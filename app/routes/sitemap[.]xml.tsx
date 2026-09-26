import type {LoaderFunctionArgs} from 'react-router';
import {COLLECTIONS_NAV} from '~/lib/navigation';

const SITEMAP_QUERY = `#graphql
  query SitemapData($country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    products(first: 250) {
      nodes {
        handle
        updatedAt
      }
    }
    blog(handle: "jurnal") {
      articles(first: 250) {
        nodes {
          handle
          publishedAt
        }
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
  const url = new URL(request.url);
  const host = url.host;
  const baseUrl =
    host.includes('localhost') || host.includes('127.0.0.1')
      ? url.origin
      : 'https://revenleather.com';

  const {storefront} = context;

  const staticPages: SitemapEntry[] = [
    {path: '', priority: '1.0', changefreq: 'daily'},
    {path: '/collections', priority: '0.9', changefreq: 'daily'},
    {path: '/collections/all', priority: '0.9', changefreq: 'daily'},
    {path: '/blogs/jurnal', priority: '0.8', changefreq: 'weekly'},
    {path: '/pages/tentang-kami', priority: '0.7', changefreq: 'monthly'},
    {path: '/pages/kisah-kami', priority: '0.7', changefreq: 'monthly'},
    {path: '/pages/keahlian-dan-material', priority: '0.7', changefreq: 'monthly'},
    {path: '/pages/garansi-resmi', priority: '0.8', changefreq: 'monthly'},
    {path: '/pages/hubungi-kami', priority: '0.7', changefreq: 'monthly'},
    {path: '/pages/perawatan-kulit', priority: '0.7', changefreq: 'monthly'},
    {path: '/pages/faq', priority: '0.7', changefreq: 'monthly'},
    {path: '/pages/layanan-kustom', priority: '0.7', changefreq: 'monthly'},
    {path: '/pages/pengiriman', priority: '0.7', changefreq: 'monthly'},
    {path: '/policies/privacy-policy', priority: '0.5', changefreq: 'yearly'},
    {path: '/policies/terms-of-service', priority: '0.5', changefreq: 'yearly'},
    {path: '/policies/refund-policy', priority: '0.5', changefreq: 'yearly'},
    {path: '/policies/shipping-policy', priority: '0.5', changefreq: 'yearly'},
    {path: '/policies/kebijakan-privasi', priority: '0.5', changefreq: 'yearly'},
    {path: '/policies/syarat-ketentuan', priority: '0.5', changefreq: 'yearly'},
    {path: '/policies/kebijakan-pengembalian', priority: '0.5', changefreq: 'yearly'},
    {path: '/policies/kebijakan-pengiriman', priority: '0.5', changefreq: 'yearly'},
  ];

  const collectionUrls: SitemapEntry[] = COLLECTIONS_NAV.map((c) => ({
    path: `/collections/${c.handle}`,
    priority: '0.8',
    changefreq: 'weekly',
  }));

  let productUrls: SitemapEntry[] = [];
  let articleUrls: SitemapEntry[] = [];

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

    if (data?.blog?.articles?.nodes) {
      articleUrls = data.blog.articles.nodes.map((a: any) => ({
        path: `/blogs/jurnal/${a.handle}`,
        priority: '0.8',
        changefreq: 'monthly',
        lastmod: a.publishedAt ? a.publishedAt.split('T')[0] : undefined,
      }));
    }
  } catch (e) {
    console.error('Error fetching dynamic sitemap entries:', e);
  }

  const allEntries = [
    ...staticPages,
    ...collectionUrls,
    ...productUrls,
    ...articleUrls,
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allEntries
  .map((entry) => {
    const lines = [
      `    <loc>${baseUrl}${entry.path}</loc>`,
      entry.lastmod ? `    <lastmod>${entry.lastmod}</lastmod>` : null,
      `    <changefreq>${entry.changefreq}</changefreq>`,
      `    <priority>${entry.priority}</priority>`,
    ].filter(Boolean);
    return `  <url>\n${lines.join('\n')}\n  </url>`;
  })
  .join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control':
        'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
