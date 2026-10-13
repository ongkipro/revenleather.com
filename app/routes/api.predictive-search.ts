import type {LoaderFunctionArgs} from 'react-router';
import {localizeProducts} from '~/lib/pricing';

const PREDICTIVE_SEARCH_QUERY = `#graphql
  query PredictiveSearch(
    $query: String!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    predictiveSearch(query: $query, limit: 6, types: [PRODUCT, COLLECTION]) {
      products {
        id
        title
        handle
        featuredImage {
          url
          altText
        }
        priceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }
      }
      collections {
        id
        title
        handle
      }
    }
  }
` as const;

export async function loader({request, context}: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const q = url.searchParams.get('q') || '';

  if (!q.trim()) {
    return Response.json({products: [], collections: []});
  }

  const {storefront} = context;

  try {
    const data = await storefront.query(PREDICTIVE_SEARCH_QUERY, {
      variables: {
        query: q,
        country: storefront.i18n.country,
        language: storefront.i18n.language,
      },
    });

    let rawProducts = (data?.predictiveSearch?.products || []) as any[];
    let collections = data?.predictiveSearch?.collections || [];

    // Fallback to EN catalog index if non-EN language returned 0 products (e.g. Arabic market)
    if (rawProducts.length === 0 && storefront.i18n.language !== 'EN') {
      try {
        const fallbackData = await storefront.query(PREDICTIVE_SEARCH_QUERY, {
          variables: {
            query: q,
            country: storefront.i18n.country,
            language: 'EN',
          },
        });
        if (fallbackData?.predictiveSearch?.products?.length) {
          rawProducts = fallbackData.predictiveSearch.products;
          collections = fallbackData.predictiveSearch.collections || [];
        }
      } catch {
        // keep empty
      }
    }

    return Response.json({
      products: localizeProducts(rawProducts, storefront.i18n.country),
      collections,
    });
  } catch (error) {
    console.error('Predictive search error:', error);
    return Response.json({products: [], collections: []});
  }
}
