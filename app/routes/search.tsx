import React from 'react';
import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {useLoaderData, Form} from 'react-router';
import {Analytics} from '@shopify/hydrogen';
import {Search} from 'lucide-react';
import {Breadcrumb} from '~/components/ui/Breadcrumb';
import {ProductGrid} from '~/components/collection/ProductGrid';
import {ZeroSearchResult} from '~/components/search/ZeroSearchResult';
import {PRODUCT_CARD_FRAGMENT} from '~/lib/fragments';
import {expandSearchQuery} from '~/lib/search-terms';
import {useUi} from '~/lib/ui-strings';
import {localizePath} from '~/components/ui/LocaleLink';
import {fill} from '~/lib/translations';
import {getBaseUrl} from '~/lib/domain';
import type {ProductCardFragment} from 'storefrontapi.generated';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  const searchTerm = data?.searchTerm || '';
  const isID = data?.locale?.language === 'ID';
  const isAR = data?.locale?.language === 'AR';

  const title = searchTerm
    ? isID
      ? `Pencarian: "${searchTerm}" - Reven Leather`
      : isAR
        ? `البحث: "${searchTerm}" - ريفين ليزر`
        : `Search: "${searchTerm}" - Reven Leather`
    : isID
      ? 'Cari Produk Kulit Asli - Reven Leather'
      : isAR
        ? 'البحث في المنتجات الجلدية الفاخرة - ريفين ليزر'
        : 'Search Handcrafted Leather Goods - Reven Leather';

  const description = isID
    ? 'Cari dan temukan koleksi pilihan tas, dompet, dan aksesoris kulit sapi asli 100% full-grain dari Reven Leather.'
    : isAR
      ? 'ابحث واستكشف تشكيلتنا المختارة من الحقائب والمحافظ والإكسسوارات المصنوعة يدوياً من الجلد الطبيعي الأصلي 100% لدى ريفين ليزر.'
      : 'Search and discover our curated collection of handcrafted full-grain leather bags, wallets, and accessories from Reven Leather.';

  const baseUrl = getBaseUrl(undefined, data?.locale?.country, data?.locale?.language);
  const canonicalUrl = `${baseUrl}/search`;

  return [
    {title},
    {name: 'description', content: description},
    {tagName: 'link', rel: 'canonical', href: canonicalUrl},
    {name: 'robots', content: 'noindex, follow'},
    {property: 'og:title', content: title},
    {property: 'og:description', content: description},
    {property: 'og:type', content: 'website'},
    {property: 'og:url', content: canonicalUrl},
    {property: 'og:locale', content: isID ? 'id_ID' : isAR ? 'ar_AR' : 'en_US'},
    {name: 'twitter:card', content: 'summary'},
    {name: 'twitter:title', content: title},
    {name: 'twitter:description', content: description},
    {name: 'author', content: 'Reven Leather'},
    {name: 'publisher', content: 'Reven Leather'},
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
          query: expandSearchQuery(q),
          country: storefront.i18n.country,
          language: storefront.i18n.language,
        },
      });
      products = (data?.products?.nodes || []) as ProductCardFragment[];

      // Fallback to EN if non-EN search (e.g. Arabic market) returned 0 results
      if (products.length === 0 && storefront.i18n.language !== 'EN') {
        try {
          const fallbackData = await storefront.query(SEARCH_QUERY, {
            variables: {
              query: expandSearchQuery(q),
              country: storefront.i18n.country,
              language: 'EN',
            },
          });
          if (fallbackData?.products?.nodes?.length) {
            products = fallbackData.products.nodes as ProductCardFragment[];
          }
        } catch {
          // keep empty
        }
      }
    } catch (e) {
      console.error(e);
    }
  }

  return {
    searchTerm: q,
    products: products,
    locale: storefront.i18n,
  };
}

export default function SearchRoute() {
  const {searchTerm, products} = useLoaderData<typeof loader>();
  const ui = useUi();

  const PAGE_SIZE = 12;
  const [visibleCount, setVisibleCount] = React.useState(PAGE_SIZE);

  React.useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [searchTerm]);

  const visibleProducts = React.useMemo(() => {
    return products.slice(0, visibleCount);
  }, [products, visibleCount]);

  const hasMore = visibleCount < products.length;

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, products.length));
  };

  return (
    <div className="min-h-screen bg-canvas py-8 md:py-14">
      <Analytics.SearchView data={{searchTerm, searchResults: products}} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <Breadcrumb
          className="mb-6 sm:mb-8"
          items={
            searchTerm
              ? [{label: ui.searchButton, to: '/search'}, {label: `"${searchTerm}"`}]
              : [{label: ui.searchButton}]
          }
        />

        {/* Search Header Form */}
        <div className="max-w-2xl mx-auto text-center mb-10">
          <h1 className="font-serif text-3xl sm:text-4xl text-text-primary font-normal mb-4">
            {ui.searchTitle}
          </h1>

          <Form method="get" className="relative flex items-center">
            <Search className="w-5 h-5 text-accent-cognac absolute start-4 pointer-events-none" />
            <input
              type="text"
              name="q"
              defaultValue={searchTerm}
              placeholder={ui.searchPlaceholder}
              aria-label={ui.searchLabel}
              className="w-full bg-[#FAF8F5] border border-[#DCD5C8] rounded-none ps-12 pe-28 py-3.5 text-xs font-mono text-[#1A1614] focus:outline-none focus:border-[#8F4820] shadow-2xs transition-colors"
            />
            <button
              type="submit"
              className="absolute end-2 px-5 py-2 rounded-none bg-[#1A1614] text-[#FAF8F5] hover:bg-[#8F4820] font-mono uppercase tracking-[0.2em] text-xs transition-colors duration-300 cursor-pointer active:scale-[0.98]"
            >
              {ui.searchButton}
            </button>
          </Form>
        </div>

        {/* Results */}
        {searchTerm && products.length > 0 && (
          <div>
            <div className="flex items-center justify-between pb-4 mb-8 border-b border-[#DCD5C8] text-xs font-mono uppercase tracking-[0.2em]">
              <span className="text-[#1A1614]">
                {fill(ui.foundFor, {count: String(products.length), query: searchTerm})}
              </span>
            </div>

            <ProductGrid
              products={visibleProducts}
              totalCount={products.length}
              hasMore={hasMore}
              onLoadMore={handleLoadMore}
            />
          </div>
        )}

        {searchTerm && products.length === 0 && (
          <ZeroSearchResult
            query={searchTerm}
            onSelectSuggestion={(kw) => {
              window.location.href = localizePath(`/search?q=${encodeURIComponent(kw)}`, window.location.pathname);
            }}
          />
        )}
      </div>
    </div>
  );
}
