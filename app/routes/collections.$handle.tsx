import React from 'react';
import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {useLoaderData, useSearchParams} from 'react-router';
import {Analytics} from '@shopify/hydrogen';
import {CollectionHeader} from '~/components/collection/CollectionHeader';
import {FilterToolbar} from '~/components/collection/FilterToolbar';
import {ProductGrid} from '~/components/collection/ProductGrid';
import {EmptyFilterState} from '~/components/collection/EmptyFilterState';
import type {FilterValues} from '~/components/collection/FilterDrawer';
import {PRODUCT_CARD_FRAGMENT} from '~/lib/fragments';
import type {ProductCardFragment} from 'storefrontapi.generated';
import {ShieldCheck, Truck, PenTool, Award} from 'lucide-react';
import {StructuredData} from '~/components/seo/StructuredData';
import {generateCollectionPageSchema, generateBreadcrumbSchema} from '~/lib/seo';
import {formatMoney} from '~/lib/currency';
import {localizeProducts} from '~/lib/pricing';
import {getMilestoneThresholds} from '~/components/cart/CartMilestoneBar';
import {getBaseUrl, getHreflangLinks} from '~/lib/domain';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  if (!data?.collection && !data?.isAllProducts) {
    return [
      {title: 'Collection Not Found - Reven Leather'},
      {name: 'description', content: 'The collection you are seeking could not be found.'},
      {name: 'robots', content: 'noindex, nofollow'},
    ];
  }

  const isID = data?.locale?.language === 'ID';
  const isAR = data?.locale?.language === 'AR';
  const rawTitle =
    data.collection?.title ||
    (data.isAllProducts
      ? isID
        ? 'Semua Produk'
        : isAR
          ? 'جميع المنتجات'
          : 'All Products'
      : isID
        ? 'Koleksi'
        : isAR
          ? 'المجموعات'
          : 'Collections');
  const cleanTitle = rawTitle.replace(/^Reven\s+/i, '');
  const adminSeoTitle = data.collection?.seo?.title?.trim().replace(/\s*\|\s*/g, ' - ');
  const adminSeoDesc = data.collection?.seo?.description?.trim();
  const seoTitle =
    adminSeoTitle ||
    (isID
      ? `${cleanTitle} - Kerajinan Kulit Sapi Asli Full-Grain - Reven Leather`
      : isAR
        ? `${cleanTitle} - منتجات جلدية طبيعية فاخرة - ريفين ليزر`
        : `${cleanTitle} - Handcrafted Full-Grain Leather - Reven Leather`);
  const seoDesc =
    adminSeoDesc ||
    (isID
      ? `Jelajahi koleksi ${cleanTitle} buatan tangan dari 100% kulit sapi asli full-grain dengan garansi pengrajin 1 tahun di Reven Leather.`
      : isAR
        ? `استكشف مجموعة ${cleanTitle} المصنوعة يدوياً من جلد البقر الطبيعي كامل الحبيبات 100% مع ضمان الحرفية لمدة عام لدى ريفين ليزر.`
        : data.collection?.description ||
          `Explore the ${cleanTitle} collection handcrafted from 100% full-grain cowhide leather with a 1-year master craftsman warranty. Free shipping over $85.`);

  const baseUrl = getBaseUrl(undefined, data?.locale?.country, data?.locale?.language);
  const canonicalUrl = `${baseUrl}/collections/${data.handle}`;
  const ogImage = data.collection?.image?.url || `${baseUrl}/logo.webp`;

  return [
    {title: seoTitle},
    {name: 'description', content: seoDesc},
    {tagName: 'link', rel: 'canonical', href: canonicalUrl},
    ...getHreflangLinks(`/collections/${data.handle}`),
    {name: 'robots', content: 'index, follow, max-image-preview:large'},
    {property: 'og:title', content: seoTitle},
    {property: 'og:description', content: seoDesc},
    {property: 'og:type', content: 'website'},
    {property: 'og:url', content: canonicalUrl},
    {property: 'og:image', content: ogImage},
    {property: 'og:image:alt', content: seoTitle},
    {property: 'og:site_name', content: 'Reven Leather'},
    {property: 'og:locale', content: isID ? 'id_ID' : isAR ? 'ar_AR' : 'en_US'},
    {name: 'twitter:card', content: 'summary_large_image'},
    {name: 'twitter:title', content: seoTitle},
    {name: 'twitter:description', content: seoDesc},
    {name: 'twitter:image', content: ogImage},
    {name: 'twitter:image:alt', content: seoTitle},
    {name: 'author', content: 'Reven Leather'},
    {name: 'publisher', content: 'Reven Leather'},
  ];
};

const COLLECTION_QUERY = `#graphql
  query CollectionDetail(
    $handle: String!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    collection(handle: $handle) {
      id
      handle
      title
      description
      seo {
        title
        description
      }
      image {
        id
        url
        altText
        width
        height
      }
      products(first: 100) {
        nodes {
          ...ProductCard
        }
      }
    }
  }
  ${PRODUCT_CARD_FRAGMENT}
` as const;

const ALL_PRODUCTS_QUERY = `#graphql
  query AllProducts(
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    products(first: 100, sortKey: BEST_SELLING) {
      nodes {
        ...ProductCard
      }
    }
  }
  ${PRODUCT_CARD_FRAGMENT}
` as const;

export async function loader({params, context}: LoaderFunctionArgs) {
  const {handle} = params;
  const {storefront} = context;

  if (!handle) {
    throw new Response('Collection handle required', {status: 400});
  }

  let collection = null;
  let products: ProductCardFragment[] = [];
  let isAllProducts = false;

  if (handle === 'all' || handle === 'semua-produk') {
    isAllProducts = true;
    const allData = await storefront.query(ALL_PRODUCTS_QUERY, {
      variables: {
        country: storefront.i18n.country,
        language: storefront.i18n.language,
      },
      cache: storefront.CacheLong(),
    });
    products = (allData?.products?.nodes || []) as ProductCardFragment[];
  } else {
    const data = await storefront.query(COLLECTION_QUERY, {
      variables: {
        handle,
        country: storefront.i18n.country,
        language: storefront.i18n.language,
      },
      cache: storefront.CacheLong(),
    });

    if (data?.collection) {
      collection = data.collection;
      products = (data.collection.products?.nodes || []) as ProductCardFragment[];
    } else {
      throw new Response('Collection not found', {status: 404});
    }
  }

  return {
    handle,
    collection,
    isAllProducts,
    products: localizeProducts(products, storefront.i18n.country),
    locale: storefront.i18n,
  };
}

export default function CollectionRoute() {
  const {
    handle,
    collection,
    isAllProducts,
    products,
    locale,
  } = useLoaderData<typeof loader>();

  const [searchParams, setSearchParams] = useSearchParams();

  const currencyCode = products[0]?.priceRange?.minVariantPrice?.currencyCode || 'USD';
  const shippingThreshold = getMilestoneThresholds(currencyCode).tier2Shipping;
  const formattedShippingThreshold = formatMoney(shippingThreshold, currencyCode);

  // Compute dynamic price range bounds from loaded products
  const {minPriceBound, maxPriceBound} = React.useMemo(() => {
    if (!products || products.length === 0) return {minPriceBound: 0, maxPriceBound: 200};
    let min = Infinity;
    let max = -Infinity;
    for (const p of products) {
      const pMin = parseFloat(p.priceRange?.minVariantPrice?.amount || '0');
      const pMax = parseFloat(p.priceRange?.maxVariantPrice?.amount || p.priceRange?.minVariantPrice?.amount || '0');
      if (!isNaN(pMin) && pMin < min) min = pMin;
      if (!isNaN(pMax) && pMax > max) max = pMax;
    }
    if (min === Infinity) min = 0;
    if (max === -Infinity) max = 200;
    return {
      minPriceBound: Math.floor(min),
      maxPriceBound: Math.ceil(max),
    };
  }, [products]);

  // Read active filter states from URL search params
  const activeSort = searchParams.get('sort') || 'featured';
  const leatherParam = searchParams.get('leather') || '';
  const colorParam = searchParams.get('color') || '';
  const hasUserMinPrice = searchParams.has('minPrice');
  const hasUserMaxPrice = searchParams.has('maxPrice');
  const hasPriceFilter = hasUserMinPrice || hasUserMaxPrice;

  const minPrice = hasUserMinPrice
    ? parseInt(searchParams.get('minPrice')!, 10)
    : minPriceBound;
  const maxPrice = hasUserMaxPrice
    ? parseInt(searchParams.get('maxPrice')!, 10)
    : maxPriceBound;

  const activeLeather = React.useMemo(
    () => (leatherParam ? leatherParam.split(',').filter(Boolean) : []),
    [leatherParam],
  );
  const activeColors = React.useMemo(
    () => (colorParam ? colorParam.split(',').filter(Boolean) : []),
    [colorParam],
  );

  const filters: FilterValues = React.useMemo(
    () => ({
      leatherTypes: activeLeather,
      colors: activeColors,
      priceRange: [minPrice, maxPrice],
      sort: activeSort,
    }),
    [activeLeather, activeColors, minPrice, maxPrice, activeSort],
  );

  // Sync state changes with URL query string
  const handleFilterChange = (newFilters: FilterValues) => {
    const params = new URLSearchParams();

    if (newFilters.sort && newFilters.sort !== 'featured' && newFilters.sort !== 'terlaris') {
      params.set('sort', newFilters.sort);
    }
    if (newFilters.leatherTypes.length > 0) {
      params.set('leather', newFilters.leatherTypes.join(','));
    }
    if (newFilters.colors.length > 0) {
      params.set('color', newFilters.colors.join(','));
    }
    if (newFilters.priceRange[0] > minPriceBound) {
      params.set('minPrice', newFilters.priceRange[0].toString());
    }
    if (newFilters.priceRange[1] < maxPriceBound) {
      params.set('maxPrice', newFilters.priceRange[1].toString());
    }

    setSearchParams(params, {preventScrollReset: true});
  };

  const handleResetFilters = () => {
    setSearchParams(new URLSearchParams(), {preventScrollReset: true});
  };

  // Filter products client-side for ultra-fast, snappy UX
  const filteredProducts = React.useMemo(() => {
    let result = [...products];

    // Filter by Leather Type
    if (filters.leatherTypes.length > 0) {
      result = result.filter((p) => {
        const titleLower = p.title.toLowerCase();
        const descLower = (p.description || '').toLowerCase();
        const tagsLower = (p.tags || []).map((t) => t.toLowerCase());
        return filters.leatherTypes.some((type) => {
          const t = type.toLowerCase();
          return (
            titleLower.includes(t) ||
            descLower.includes(t) ||
            tagsLower.some((tag) => tag.includes(t)) ||
            (type === 'Full Grain' && (descLower.includes('full-grain') || tagsLower.some((tag) => tag.includes('full-grain')))) ||
            (type === 'Crazy Horse' && (descLower.includes('crazy horse') || tagsLower.some((tag) => tag.includes('crazy-horse')))) ||
            (type === 'Pull-Up' && (descLower.includes('pull up') || descLower.includes('pull-up') || tagsLower.some((tag) => tag.includes('pull-up'))))
          );
        });
      });
    }

    // Filter by Color
    if (filters.colors.length > 0) {
      result = result.filter((p) => {
        const titleLower = p.title.toLowerCase();
        const tagsLower = (p.tags || []).map((t) => t.toLowerCase());
        const hasVariantColor = p.variants?.nodes?.some((v) => {
          const optColor = v.selectedOptions?.some((opt) =>
            filters.colors.some((c) =>
              opt.value.toLowerCase().includes(c.toLowerCase()),
            ),
          );
          const vTitle = v.title.toLowerCase();
          return (
            optColor ||
            filters.colors.some((c) => vTitle.includes(c.toLowerCase()))
          );
        });
        const hasColorInTitle = filters.colors.some((c) =>
          titleLower.includes(c.toLowerCase()),
        );
        const hasColorInTags = filters.colors.some((c) =>
          tagsLower.some((tag) => tag.includes(c.toLowerCase())),
        );
        return hasVariantColor || hasColorInTitle || hasColorInTags;
      });
    }

    // Filter by Price Range (only if active)
    if (hasPriceFilter) {
      result = result.filter((p) => {
        const price = parseFloat(p.priceRange.minVariantPrice.amount);
        return (
          price >= filters.priceRange[0] && price <= filters.priceRange[1]
        );
      });
    }

    // Apply Sorting
    switch (filters.sort) {
      case 'price-low-high':
      case 'harga-terendah':
        result.sort(
          (a, b) =>
            parseFloat(a.priceRange.minVariantPrice.amount) -
            parseFloat(b.priceRange.minVariantPrice.amount),
        );
        break;
      case 'price-high-low':
      case 'harga-tertinggi':
        result.sort(
          (a, b) =>
            parseFloat(b.priceRange.minVariantPrice.amount) -
            parseFloat(a.priceRange.minVariantPrice.amount),
        );
        break;
      case 'newest':
      case 'terbaru':
        result.sort((a, b) => b.id.localeCompare(a.id));
        break;
      case 'featured':
      case 'terlaris':
      default:
        // Default order
        break;
    }

    return result;
  }, [products, filters]);

  const PAGE_SIZE = 12;
  const [visibleCount, setVisibleCount] = React.useState(PAGE_SIZE);
  const [isLoadingMore, setIsLoadingMore] = React.useState(false);

  // Reset pagination ONLY when filter parameters actually change, not on internal re-renders
  const filterKey = `${leatherParam}|${colorParam}|${minPrice}|${maxPrice}|${activeSort}`;
  const prevFilterKeyRef = React.useRef(filterKey);

  React.useEffect(() => {
    if (prevFilterKeyRef.current !== filterKey) {
      prevFilterKeyRef.current = filterKey;
      setVisibleCount(PAGE_SIZE);
    }
  }, [filterKey]);

  const visibleProducts = React.useMemo(() => {
    return filteredProducts.slice(0, visibleCount);
  }, [filteredProducts, visibleCount]);

  const hasMore = visibleCount < filteredProducts.length;

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, filteredProducts.length));
      setIsLoadingMore(false);
    }, 150);
  };

  const isID = locale?.language === 'ID';
  const isAR = locale?.language === 'AR';
  const displayTitle =
    collection?.title ||
    (isAllProducts
      ? isID
        ? 'Semua Produk'
        : isAR
          ? 'جميع المنتجات'
          : 'All Products'
      : isID
        ? 'Koleksi Kulit Pilihan'
        : isAR
          ? 'تشكيلات الجلد الفاخر'
          : 'Curated Leather');
  const displayDescription =
    collection?.description ||
    (isID
      ? 'Karya kerajinan tangan dari 100% kulit sapi asli full-grain dengan garansi resmi pengrajin 1 tahun.'
      : isAR
        ? 'مصنوعة يدوياً من جلد البقر الطبيعي كامل الحبيبات 100% على يد أمهر الحرفيين مع ضمان لمدة عام.'
        : 'Handcrafted from 100% genuine full-grain cowhide leather by master artisans.');

  const baseUrl = getBaseUrl(undefined, locale?.country, locale?.language);

  const collectionSchema = generateCollectionPageSchema({
    name: displayTitle,
    description: displayDescription,
    url: `${baseUrl}/collections/${handle}`,
    products: products.slice(0, 16).map((p) => ({
      name: p.title.replace(/^Reven\s+/i, ''),
      url: `${baseUrl}/products/${p.handle}`,
      image: p.featuredImage?.url || undefined,
      price: p.priceRange?.minVariantPrice?.amount
        ? parseFloat(p.priceRange.minVariantPrice.amount)
        : undefined,
    })),
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    {name: isID ? 'Beranda' : isAR ? 'الرئيسية' : 'Home', url: baseUrl},
    {
      name: isID ? 'Koleksi' : isAR ? 'المجموعات' : 'Collections',
      url: `${baseUrl}/collections`,
    },
    {name: displayTitle, url: `${baseUrl}/collections/${handle}`},
  ]);

  return (
    <div className="flex flex-col min-h-screen bg-canvas">
      {collection?.id && (
        <Analytics.CollectionView
          data={{
            collection: {
              id: collection.id,
              handle: collection.handle,
            },
          }}
        />
      )}
      <StructuredData schema={[collectionSchema as any, breadcrumbSchema as any]} />
      {/* 1. Collection Hero Header */}
      <CollectionHeader
        title={displayTitle}
        description={displayDescription}
        productCount={filteredProducts.length}
      />

      {/* 2. Filter & Sort Toolbar */}
      <FilterToolbar
        totalCount={products.length}
        filteredCount={filteredProducts.length}
        visibleCount={visibleProducts.length}
        filters={filters}
        onFilterChange={handleFilterChange}
        onReset={handleResetFilters}
        currencyCode={currencyCode}
        minPriceLimit={minPriceBound}
        maxPriceLimit={maxPriceBound}
      />

      {/* 3. Product Grid or Zero State */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex-1 w-full">
        {filteredProducts.length === 0 ? (
          <EmptyFilterState onReset={handleResetFilters} />
        ) : (
          <ProductGrid
            products={visibleProducts}
            totalCount={filteredProducts.length}
            hasMore={hasMore}
            isLoadingMore={isLoadingMore}
            onLoadMore={handleLoadMore}
          />
        )}
      </div>

      {/* 4. Bottom Assurance Ticker */}
      <div className="bg-[#FAF8F5] border-t border-[#DCD5C8] py-10 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center">
              <ShieldCheck className="w-5 h-5 text-[#C29B4A] mb-2.5" />
              <h2 className="text-[11px] uppercase font-mono tracking-[0.2em] font-semibold text-[#1A1614]">
                1-Year Warranty
              </h2>
              <p className="text-xs text-[#57534E] mt-1 font-light">
                Complimentary repair on seams &amp; hardware
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Award className="w-5 h-5 text-[#C29B4A] mb-2.5" />
              <h2 className="text-[11px] uppercase font-mono tracking-[0.2em] font-semibold text-[#1A1614]">
                100% Full-Grain Cowhide
              </h2>
              <p className="text-xs text-[#57534E] mt-1 font-light">
                Authenticity guaranteed on every hide
              </p>
            </div>
            <div className="flex flex-col items-center">
              <PenTool className="w-5 h-5 text-[#C29B4A] mb-2.5" />
              <h2 className="text-[11px] uppercase font-mono tracking-[0.2em] font-semibold text-[#1A1614]">
                Laser Monogramming
              </h2>
              <p className="text-xs text-[#57534E] mt-1 font-light">
                Precision fiber laser customization
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Truck className="w-5 h-5 text-[#C29B4A] mb-2.5" />
              <h2 className="text-[11px] uppercase font-mono tracking-[0.2em] font-semibold text-[#1A1614]">
                Free Shipping Over {formattedShippingThreshold}
              </h2>
              <p className="text-xs text-[#57534E] mt-1 font-light">
                Worldwide express door-to-door delivery
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
