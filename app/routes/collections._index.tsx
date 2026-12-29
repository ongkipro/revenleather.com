import React, {useState, useMemo} from 'react';
import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {useRouteLoaderData, useLoaderData} from 'react-router';
import {Link} from '~/components/ui/LocaleLink';
import {ArrowRight} from 'lucide-react';
import {TrustStrip} from '~/components/collection/TrustStrip';
import {useUi} from '~/lib/ui-strings';
import {fill} from '~/lib/translations';
import {Breadcrumb} from '~/components/ui/Breadcrumb';
import {formatMoney} from '~/lib/currency';
import {useMilestoneThresholds} from '~/components/cart/CartMilestoneBar';

import {StructuredData} from '~/components/seo/StructuredData';
import {generateCollectionPageSchema, generateBreadcrumbSchema} from '~/lib/seo';
import {getOptimizedShopifyImage, getShopifySrcSet} from '~/lib/images';
import {getBaseUrl, getBrandLogoUrl, getHreflangLinks} from '~/lib/domain';
import {throwMissing, throwOutage} from '~/lib/storefront-errors';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  const isID = data?.locale?.language === 'ID';
  const isAR = data?.locale?.language === 'AR';

  const title = isID
    ? 'Koleksi Kerajinan Kulit Sapi Asli Full-Grain - Reven Leather'
    : isAR
      ? 'تشكيلات المنتجات الجلدية الفاخرة المصنوعة يدوياً - ريفين ليذر'
      : 'Curated Handcrafted Leather Collections - Reven Leather';

  const description = isID
    ? 'Jelajahi koleksi lengkap tas, dompet, ransel, dan aksesoris kulit sapi asli 100% full-grain karya pengrajin Reven Leather. Garansi resmi 1 tahun.'
    : isAR
      ? 'استكشف التشكيلة الكاملة من الحقائب والمحافظ والإكسسوارات المصنوعة يدوياً من الجلد الطبيعي الأصلي 100% لدى ريفين ليذر مع ضمان رسمي لمدة عام كامل.'
      : 'Explore the complete curation of handcrafted 100% full-grain cowhide leather bags, clutches, wallets, backpacks, and accessories with a 1-year warranty.';

  const baseUrl = getBaseUrl(undefined, data?.locale?.country, data?.locale?.language);
  const canonicalUrl = `${baseUrl}/collections`;
  const ogImage = getBrandLogoUrl(baseUrl);

  return [
    {title},
    {name: 'description', content: description},
    {tagName: 'link', rel: 'canonical', href: canonicalUrl},
    ...getHreflangLinks('/collections'),
    {name: 'robots', content: 'index, follow, max-image-preview:large'},
    {property: 'og:title', content: title},
    {property: 'og:description', content: description},
    {property: 'og:type', content: 'website'},
    {property: 'og:url', content: canonicalUrl},
    {property: 'og:image', content: ogImage},
    {property: 'og:image:alt', content: title},
    {property: 'og:site_name', content: 'Reven Leather'},
    {property: 'og:locale', content: isID ? 'id_ID' : isAR ? 'ar_AR' : 'en_US'},
    {name: 'twitter:card', content: 'summary_large_image'},
    {name: 'twitter:title', content: title},
    {name: 'twitter:description', content: description},
    {name: 'twitter:image', content: ogImage},
    {name: 'twitter:image:alt', content: title},
  ];
};

const COLLECTIONS_INDEX_QUERY = `#graphql
  query CollectionsIndex(
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    collections(first: 20) {
      nodes {
        id
        handle
        title
        description
        image {
          url
          altText
        }
        coverProduct: products(first: 1) {
          nodes {
            featuredImage {
              url
            }
          }
        }
        products(first: 100) {
          nodes {
            id
          }
        }
      }
    }
  }
` as const;

export async function loader({context}: LoaderFunctionArgs) {
  const {storefront} = context;
  const data = await storefront.query(COLLECTIONS_INDEX_QUERY, {
    variables: {
      country: storefront.i18n.country,
      language: storefront.i18n.language,
    },
    cache: storefront.CacheLong(),
  }).catch(throwOutage);
  if (!data?.collections) throwMissing(data, 'Collections not found');

  const collections = (data.collections.nodes as any[])
    .filter((c) => c.handle && c.handle !== 'frontpage' && c.products?.nodes?.length > 0)
    .map((c) => ({
      handle: String(c.handle),
      title: String(c.title || ''),
      description: String(c.description || ''),
      image: String(c.image?.url || c.coverProduct?.nodes?.[0]?.featuredImage?.url || ''),
      count: Array.isArray(c.products?.nodes) ? c.products.nodes.length : 0,
    }));

  return {
    collections,
    locale: storefront.i18n,
  };
}

export default function CollectionsIndexRoute() {
  const {collections, locale} = useLoaderData<typeof loader>();
  const [activeTab, setActiveTab] = useState<'all' | 'bags' | 'accessories'>('all');
  const baseUrl = getBaseUrl(undefined, locale?.country, locale?.language);

  const rootData = useRouteLoaderData('root') as
    | {
        localization?: {
          country?: {
            currency?: {
              isoCode?: string;
            };
          };
        } | null;
      }
    | undefined;
  const currencyCode = rootData?.localization?.country?.currency?.isoCode || 'USD';
  const ui = useUi();
  const shippingThreshold = useMilestoneThresholds(currencyCode).tier2Shipping;
  const formattedShippingThreshold = formatMoney(shippingThreshold, currencyCode);

  const filteredCollections = useMemo(() => {
    if (activeTab === 'bags') {
      return collections.filter((c) =>
        [
          'handbag-clutch',
          'sling-bag',
          'backpack-tas-ransel',
          'waist-bag',
          'laptop-sleeve',
          'totebag',
        ].includes(c.handle),
      );
    }
    if (activeTab === 'accessories') {
      return collections.filter((c) =>
        ['dompet-wallet', 'ikat-pinggang-belt', 'aksesoris-kulit'].includes(c.handle),
      );
    }
    return collections;
  }, [activeTab, collections]);

  const isID = locale?.language === 'ID';
  const isAR = locale?.language === 'AR';
  const homeLabel = isID ? 'Beranda' : isAR ? 'الرئيسية' : 'Home';
  const collectionsLabel = isID ? 'Koleksi' : isAR ? 'المجموعات' : 'Collections';
  const breadcrumbSchema = generateBreadcrumbSchema([
    {name: homeLabel, url: baseUrl},
    {name: collectionsLabel, url: `${baseUrl}/collections`},
  ]);

  const collectionSchema = generateCollectionPageSchema({
    name: isID
      ? 'Koleksi Kerajinan Kulit Sapi Asli Full-Grain - Reven Leather'
      : isAR
        ? 'تشكيلات المنتجات الجلدية الفاخرة المصنوعة يدوياً - ريفين ليذر'
        : 'Curated Handcrafted Leather Collections - Reven Leather',
    description: isID
      ? 'Jelajahi koleksi lengkap tas, dompet, ransel, dan aksesoris kulit sapi asli 100% full-grain buatan tangan dengan garansi resmi 1 tahun.'
      : isAR
        ? 'استكشف التشكيلة الكاملة من الحقائب والمحافظ وحقائب الظهر والإكسسوارات المصنوعة يدوياً من الجلد الطبيعي الأصلي 100% مع ضمان لمدة عام.'
        : 'The complete collection of 100% full-grain cowhide leather goods handcrafted by Reven Leather artisans.',
    url: `${baseUrl}/collections`,
    products: collections.map((c) => ({
      name: c.title,
      url: `${baseUrl}/collections/${c.handle}`,
      image: c.image || undefined,
    })),
  });

  return (
    <div className="flex flex-col min-h-screen bg-canvas select-none">
      <StructuredData schema={[collectionSchema as any, breadcrumbSchema as any]} />

      {/* 1. Page Header & Breadcrumb */}
      <section className="relative bg-canvas pt-8 pb-4 md:pt-12 md:pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb className="mb-6" items={[{label: ui.collections}]} />

          <div className="text-center max-w-2xl mx-auto">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.015em] text-text-primary">
              {ui.collectionsKicker}
            </h1>
            <p className="mt-3 text-base text-text-secondary max-w-xl mx-auto leading-relaxed">
              {ui.collectionsIntro}
            </p>
          </div>

          {/* Department Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              aria-pressed={activeTab === 'all'}
              className={`min-h-10 px-4 py-2 text-xs font-sans font-medium uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-[#1C1917] text-white border-[#1C1917]'
                  : 'bg-surface text-text-secondary border-border-strong hover:text-text-primary'
              }`}
            >
              {ui.filterAll} ({collections.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('bags')}
              aria-pressed={activeTab === 'bags'}
              className={`min-h-10 px-4 py-2 text-xs font-sans font-medium uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                activeTab === 'bags'
                  ? 'bg-[#1C1917] text-white border-[#1C1917]'
                  : 'bg-surface text-text-secondary border-border-strong hover:text-text-primary'
              }`}
            >
              {ui.filterBags}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('accessories')}
              aria-pressed={activeTab === 'accessories'}
              className={`min-h-10 px-4 py-2 text-xs font-sans font-medium uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                activeTab === 'accessories'
                  ? 'bg-[#1C1917] text-white border-[#1C1917]'
                  : 'bg-surface text-text-secondary border-border-strong hover:text-text-primary'
              }`}
            >
              {ui.filterWallets}
            </button>
          </div>
        </div>
      </section>

      {/* 2. Collections Card Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex-1 w-full">
        <h2 className="font-serif text-xl sm:text-2xl text-text-primary font-normal tracking-[-0.015em] mb-6">
          {ui.collections}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredCollections.map((col, idx) => (
            <Link
              key={col.handle}
              to={`/collections/${col.handle}`}
              className="group flex flex-col bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cognac"
            >
              <div className="relative aspect-[4/3] w-full rounded-none overflow-hidden bg-surface-elevated border border-border-subtle">
                {col.image ? (
                  <img
                    src={getOptimizedShopifyImage(col.image, 600)}
                    srcSet={getShopifySrcSet(col.image, [360, 540, 720])}
                    sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
                    alt={col.title}
                    width={600}
                    height={450}
                    loading={idx < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300 ease-out"
                  />
                ) : (
                  <div className="w-full h-full bg-[#120F0D]" aria-hidden="true" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity duration-200 group-hover:from-black/90" />

                <div className="absolute top-4 end-4 z-10">
                  <span className="text-xs font-sans tracking-[0.12em] text-[#F8F5F0] bg-[#120F0D]/90 border border-white/15 px-2.5 py-1 rounded-none uppercase font-medium">
                    {fill(ui.itemsCount, {count: String(col.count)})}
                  </span>
                </div>

                <div className="absolute bottom-5 inset-x-5 z-10 flex items-end justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white tracking-[-0.015em] group-hover:text-[#E5BA82] transition-colors line-clamp-1">
                      {col.title}
                    </h3>
                    {col.description && (
                      <span className="text-xs text-neutral-200 line-clamp-2 leading-relaxed block">
                        {col.description}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center text-white/80 group-hover:text-[#E5BA82] transition-colors duration-200 shrink-0 mb-1">
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200 ease-out rtl:-scale-x-100" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* 3. Full Catalog CTA Banner */}
        <div className="mt-14 sm:mt-18 bg-surface p-8 sm:p-12 text-center relative overflow-hidden">
          <div className="max-w-xl mx-auto space-y-3 relative z-10">
            <span className="text-xs font-sans uppercase tracking-[0.18em] text-accent-cognac font-semibold block">
              {ui.catalogKicker}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-text-primary tracking-[-0.015em]">
              {ui.catalogTitle}
            </h2>
            <p className="text-base text-text-secondary leading-relaxed">
              {ui.catalogBody}
            </p>
            <div className="pt-3">
              <Link
                to="/collections/all"
                className="inline-flex items-center gap-2.5 min-h-12 py-3.5 px-8 text-xs font-sans font-medium uppercase tracking-[0.16em] bg-[#1C1917] text-white hover:bg-accent-cognac transition-colors duration-200"
              >
                <span>{ui.viewAllPieces}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#E5BA82] rtl:-scale-x-100" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip shippingThreshold={formattedShippingThreshold} />
    </div>
  );
}
