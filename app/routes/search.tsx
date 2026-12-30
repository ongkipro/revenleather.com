import React from 'react';
import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {data as withStatus, useLoaderData, Form} from 'react-router';
import {Analytics} from '@shopify/hydrogen';
import {Search} from 'lucide-react';
import {Breadcrumb} from '~/components/ui/Breadcrumb';
import {ProductGrid} from '~/components/collection/ProductGrid';
import {ZeroSearchResult} from '~/components/search/ZeroSearchResult';
import {isCatalogProduct} from '~/lib/engraving';
import {PRODUCT_CARD_FRAGMENT} from '~/lib/fragments';
import {translateSearchQuery} from '~/lib/search-terms';
import {useUi} from '~/lib/ui-strings';
import {localizePath} from '~/components/ui/LocaleLink';
import {useVisibleCount} from '~/lib/use-visible-count';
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
        ? `البحث: "${searchTerm}" - ريفين ليذر`
        : `Search: "${searchTerm}" - Reven Leather`
    : isID
      ? 'Cari Produk Kulit Asli - Reven Leather'
      : isAR
        ? 'البحث في المنتجات الجلدية الفاخرة - ريفين ليذر'
        : 'Search Handcrafted Leather Goods - Reven Leather';

  const description = isID
    ? 'Cari dan temukan koleksi pilihan tas, dompet, dan aksesoris kulit sapi asli 100% full-grain dari Reven Leather.'
    : isAR
      ? 'ابحث واستكشف تشكيلتنا المختارة من الحقائب والمحافظ والإكسسوارات المصنوعة يدوياً من الجلد الطبيعي الأصلي 100% لدى ريفين ليذر.'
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
  ];
};

// `search` ranks by relevance and understands Arabic; `products(query:)` does neither.
// lazy: first 100 covers the 83-product catalog; paginate when it outgrows that.
const SEARCH_QUERY = `#graphql
  query SearchProducts(
    $query: String!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    search(query: $query, types: PRODUCT, first: 100) {
      nodes {
        ... on Product {
          ...ProductCard
        }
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
  let failed = false;

  if (q.trim()) {
    const search = async (query: string) => {
      const data = await storefront.query(SEARCH_QUERY, {
        variables: {
          query,
          country: storefront.i18n.country,
          language: storefront.i18n.language,
        },
      });
      if (!data?.search) throw new Error(`Search failed: ${JSON.stringify(data?.errors)}`);
      return ((data.search.nodes || []) as ProductCardFragment[]).filter(isCatalogProduct);
    };
    try {
      const translated = translateSearchQuery(q);
      products = await search(translated);
      if (!products.length && translated !== q) products = await search(q);
    } catch (e) {
      // An outage must not read as "no results".
      failed = true;
      console.error(e);
    }
  }

  return withStatus(
    {searchTerm: q, products, failed, locale: storefront.i18n},
    failed ? {status: 503} : undefined,
  );
}

export default function SearchRoute() {
  const {searchTerm, products, failed} = useLoaderData<typeof loader>();
  const ui = useUi();

  const {visibleCount, hasMore, loadMore} = useVisibleCount(products.length);

  // React only updates defaultValue, so after Back the box would keep the later search.
  const inputRef = React.useRef<HTMLInputElement>(null);
  const shownTerm = React.useRef(searchTerm);
  React.useEffect(() => {
    if (searchTerm === shownTerm.current) return; // Keeps text typed while the page was loading.
    shownTerm.current = searchTerm;
    if (inputRef.current) inputRef.current.value = searchTerm;
  }, [searchTerm]);

  const visibleProducts = React.useMemo(() => {
    return products.slice(0, visibleCount);
  }, [products, visibleCount]);

  return (
    <div className="min-h-screen bg-canvas py-8 md:py-14">
      <Analytics.SearchView data={{searchTerm, searchResults: products}} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb
          className="mb-6 sm:mb-8"
          items={
            searchTerm
              ? [{label: ui.searchButton, to: '/search'}, {label: `"${searchTerm}"`}]
              : [{label: ui.searchButton}]
          }
        />

        {/* Search Header Form (text-base on mobile prevents iOS input auto-zoom) */}
        <div className="max-w-2xl mx-auto text-center mb-10">
          <h1 className="font-serif text-3xl sm:text-4xl text-text-primary font-normal tracking-[-0.015em] mb-4">
            {ui.searchTitle}
          </h1>

          <Form method="get" className="relative flex items-center">
            <Search className="w-5 h-5 text-accent-cognac absolute start-4 pointer-events-none" />
            <input
              ref={inputRef}
              type="text"
              name="q"
              defaultValue={searchTerm}
              placeholder={ui.searchPlaceholder}
              aria-label={ui.searchLabel}
              className="w-full bg-surface border border-border-strong rounded-none ps-12 pe-28 py-3.5 text-base sm:text-sm font-sans text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-cognac transition-colors"
            />
            <button
              type="submit"
              className="absolute end-2 min-h-10 px-5 py-2 rounded-none bg-[#1C1917] text-white hover:bg-accent-cognac font-sans font-medium uppercase tracking-[0.16em] text-xs transition-colors duration-200 cursor-pointer"
            >
              {ui.searchButton}
            </button>
          </Form>
        </div>

        {/* Results */}
        {searchTerm && products.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-6 text-xs font-sans font-medium uppercase tracking-[0.16em]">
              <span className="text-text-primary">
                {fill(ui.foundFor, {count: String(products.length), query: searchTerm})}
              </span>
            </div>

            <ProductGrid
              products={visibleProducts}
              totalCount={products.length}
              hasMore={hasMore}
              onLoadMore={loadMore}
            />
          </div>
        )}

        {failed && (
          <p role="alert" className="text-center text-base text-text-primary">
            {ui.errorBody}
          </p>
        )}

        {searchTerm && !failed && products.length === 0 && (
          <ZeroSearchResult
            query={searchTerm}
            onSelectSuggestion={(kw) => {
              window.location.href = localizePath(
                `/search?q=${encodeURIComponent(kw)}`,
                window.location.pathname,
              );
            }}
          />
        )}
      </div>
    </div>
  );
}
