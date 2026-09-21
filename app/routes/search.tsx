import React from 'react';
import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {useLoaderData, Form} from 'react-router';
import {Search, Sparkles} from 'lucide-react';
import {ProductCard} from '~/components/product/ProductCard';
import {ZeroSearchResult} from '~/components/search/ZeroSearchResult';
import {PRODUCT_CARD_FRAGMENT} from '~/lib/fragments';
import type {ProductCardFragment} from 'storefrontapi.generated';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  return [
    {title: `Pencarian "${data?.searchTerm || ''}" - Reven Leather`},
    {name: 'description', content: 'Hasil pencarian produk 100% kulit sapi asli Reven Leather.'},
  ];
};

const SEARCH_QUERY = `#graphql
  query SearchProducts(
    $query: String!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    products(first: 24, query: $query) {
      nodes {
        ...ProductCard
      }
    }
  }
  ${PRODUCT_CARD_FRAGMENT}
` as const;

export async function loader({request, context}: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const q = url.searchParams.get('q') || '';
  const {storefront} = context;

  let products: ProductCardFragment[] = [];

  if (q.trim()) {
    try {
      const data = await storefront.query(SEARCH_QUERY, {
        variables: {
          query: q,
          country: storefront.i18n.country,
          language: storefront.i18n.language,
        },
      });
      products = (data?.products?.nodes || []) as ProductCardFragment[];
    } catch (e) {
      console.error(e);
    }
  }

  return {searchTerm: q, products};
}

export default function SearchRoute() {
  const {searchTerm, products} = useLoaderData<typeof loader>();

  return (
    <div className="min-h-screen bg-canvas py-8 md:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Header Form */}
        <div className="max-w-2xl mx-auto text-center mb-10">
          <h1 className="font-serif text-3xl sm:text-4xl text-text-primary font-normal mb-4">
            Pencarian Produk
          </h1>

          <Form method="get" className="relative flex items-center">
            <Search className="w-5 h-5 text-accent-cognac absolute left-4 pointer-events-none" />
            <input
              type="text"
              name="q"
              defaultValue={searchTerm}
              placeholder="Cari clutch, sling bag, dompet, jenis kulit..."
              className="w-full bg-surface border border-border-strong rounded-full pl-12 pr-28 py-3.5 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-cognac focus:border-accent-cognac shadow-sm"
            />
            <button
              type="submit"
              className="absolute right-2 px-5 py-2 rounded-full bg-accent-cognac text-white text-xs font-semibold hover:bg-accent-cognac/90 transition-colors cursor-pointer"
            >
              Cari
            </button>
          </Form>
        </div>

        {/* Results */}
        {searchTerm && products.length > 0 && (
          <div>
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-border-subtle text-sm">
              <span className="font-medium text-text-primary">
                Menemukan {products.length} produk untuk &ldquo;{searchTerm}&rdquo;
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}

        {searchTerm && products.length === 0 && (
          <ZeroSearchResult
            query={searchTerm}
            onSelectSuggestion={(kw) => {
              window.location.href = `/search?q=${encodeURIComponent(kw)}`;
            }}
          />
        )}
      </div>
    </div>
  );
}
