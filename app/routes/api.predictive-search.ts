import {isCatalogProduct} from '~/lib/engraving';
import {expandSearchQuery} from '~/lib/search-terms';
import type {LoaderFunctionArgs} from 'react-router';

const PREDICTIVE_SEARCH_QUERY = `#graphql
  query PredictiveSearch(
    $query: String!
    $limit: Int!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    predictiveSearch(query: $query, limit: $limit, types: [PRODUCT, COLLECTION]) {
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
  const rawLimit = Number(url.searchParams.get('limit') || '6');
  const limit = Math.min(10, Math.max(1, Number.isFinite(rawLimit) ? rawLimit : 6));

  if (!q.trim()) {
    return Response.json({products: [], collections: []});
  }

  const {storefront} = context;
  const paramCountry = url.searchParams.get('country')?.toUpperCase();
  const paramLang = url.searchParams.get('lang')?.toUpperCase();
  const country = (paramCountry || storefront.i18n.country) as any;
  const language = (
    paramLang === 'ID' || paramLang === 'AR' || paramLang === 'EN'
      ? paramLang
      : storefront.i18n.language
  ) as any;

  try {
    const data = await storefront.query(PREDICTIVE_SEARCH_QUERY, {
      variables: {
        query: q,
        limit,
        country,
        language,
      },
    });

    if (!data?.predictiveSearch) throw new Error(JSON.stringify(data?.errors));
    let rawProducts = ((data.predictiveSearch.products || []) as any[]).filter(isCatalogProduct);
    let collections = data.predictiveSearch.collections || [];

    // Fallback to EN catalog index if non-EN language returned 0 products (e.g. Arabic market)
    if (rawProducts.length === 0 && (language !== 'EN' || expandSearchQuery(q) !== q)) {
      try {
        const fallbackData = await storefront.query(PREDICTIVE_SEARCH_QUERY, {
          variables: {
            // Indonesian terms ("dompet") also try the catalog's English vocabulary.
            query: expandSearchQuery(q),
            limit,
            country,
            language: 'EN',
          },
        });
        if (fallbackData?.predictiveSearch?.products?.length) {
          rawProducts = fallbackData.predictiveSearch.products.filter(isCatalogProduct);
          collections = fallbackData.predictiveSearch.collections || [];
        }
      } catch {
        // keep empty
      }
    }

    return Response.json({
      products: rawProducts,
      collections,
    });
  } catch (error) {
    console.error('Predictive search error:', error);
    // An outage must not read as "no results".
    return Response.json({products: [], collections: []}, {status: 503});
  }
}
