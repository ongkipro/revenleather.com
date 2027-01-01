import type {LoaderFunctionArgs} from 'react-router';
import {PRIMARY_URL} from '~/lib/domain';
import {buildMetaCatalogCsv, type MetaFeedProduct} from '~/lib/meta-catalog-feed';

const META_MY_FEED_QUERY = `#graphql
  query MetaMalaysiaFeed($cursor: String)
  @inContext(country: MY, language: EN) {
    products(first: 250, after: $cursor, query: "tag_not:addon") {
      pageInfo {
        hasNextPage
        endCursor
      }
      nodes {
        id
        handle
        title
        description
        vendor
        productType
        tags
        seo {
          description
        }
        featuredImage {
          url
        }
        images(first: 10) {
          nodes {
            url
          }
        }
        collections(first: 5) {
          nodes {
            handle
            title
          }
        }
        variants(first: 50) {
          nodes {
            id
            title
            availableForSale
            price {
              amount
              currencyCode
            }
            compareAtPrice {
              amount
              currencyCode
            }
            image {
              url
            }
            selectedOptions {
              name
              value
            }
          }
        }
      }
    }
  }
` as const;

// lazy: caps at 4 pages (1,000 products); switch to Shopify Bulk API if catalog grows past 1,000.
const MAX_PAGES = 4;

export async function loader({context}: LoaderFunctionArgs) {
  const {storefront} = context;
  const products: MetaFeedProduct[] = [];

  try {
    let cursor: string | null = null;
    for (let page = 0; page < MAX_PAGES; page++) {
      const data: any = await storefront.query(META_MY_FEED_QUERY, {
        variables: {cursor},
        cache: storefront.CacheCustom({
          mode: 'public',
          maxAge: 900,
          staleWhileRevalidate: 3600,
        }),
      });

      if (data?.errors) throw new Error(JSON.stringify(data.errors));

      const connection = data?.products;
      if (Array.isArray(connection?.nodes)) {
        products.push(...connection.nodes);
      }

      if (!connection?.pageInfo?.hasNextPage || !connection?.pageInfo?.endCursor) {
        break;
      }
      cursor = connection.pageInfo.endCursor;
    }
  } catch (error) {
    console.error('Error building Meta Malaysia catalog feed:', error);
    // Return 503 instead of a partial/empty CSV so Meta retries instead of wiping the catalog.
    return new Response('Feed temporarily unavailable', {
      status: 503,
      headers: {
        'Cache-Control': 'no-store',
        'Retry-After': '60',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  }

  const {csv, rowCount} = buildMetaCatalogCsv(products, {
    baseUrl: PRIMARY_URL,
    expectedCurrency: 'MYR',
    defaultBrand: 'Reven Leather',
  });

  if (rowCount === 0) {
    return new Response('Malaysia MYR feed produced no eligible rows', {
      status: 503,
      headers: {
        'Cache-Control': 'no-store',
        'Retry-After': '60',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  }

  return new Response(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'inline; filename="reven-leather-malaysia-meta-catalog.csv"',
      'Cache-Control': 'public, max-age=900, stale-while-revalidate=3600',
      'X-Robots-Tag': 'noindex, nofollow',
      'X-Feed-Rows': String(rowCount),
    },
  });
}
