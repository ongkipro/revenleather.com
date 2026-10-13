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

    const rawProducts = (data?.predictiveSearch?.products || []) as any[];
    return Response.json({
      products: localizeProducts(rawProducts, storefront.i18n.country),
      collections: data?.predictiveSearch?.collections || [],
    });
  } catch (error) {
    console.error('Predictive search error:', error);
    return Response.json({products: [], collections: []});
  }
}
