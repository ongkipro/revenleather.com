import React, {useState, useMemo} from 'react';
import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {useRouteLoaderData, useLoaderData} from 'react-router';
import {Link} from '~/components/ui/LocaleLink';
import {ArrowRight, ShieldCheck, Award, PenTool, Truck} from 'lucide-react';
import {Breadcrumb} from '~/components/ui/Breadcrumb';
import {formatMoney} from '~/lib/currency';
import {getMilestoneThresholds} from '~/components/cart/CartMilestoneBar';

import {StructuredData} from '~/components/seo/StructuredData';
import {generateCollectionPageSchema, generateBreadcrumbSchema} from '~/lib/seo';
import {getOptimizedShopifyImage} from '~/lib/images';
import {getBaseUrl, getHreflangLinks} from '~/lib/domain';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  const isID = data?.locale?.language === 'ID';
  const isAR = data?.locale?.language === 'AR';

  const title = isID
    ? 'Koleksi Kerajinan Kulit Sapi Asli Full-Grain - Reven Leather'
    : isAR
      ? 'تشكيلات المنتجات الجلدية الفاخرة المصنوعة يدوياً - ريفين ليزر'
      : 'Curated Handcrafted Leather Collections - Reven Leather';

  const description = isID
    ? 'Jelajahi koleksi lengkap tas, dompet, ransel, dan aksesoris kulit sapi asli 100% full-grain karya pengrajin Reven Leather. Garansi resmi 1 tahun.'
    : isAR
      ? 'استكشف التشكيلة الكاملة من الحقائب والمحافظ والإكسسوارات المصنوعة يدوياً من الجلد الطبيعي الأصلي 100% لدى ريفين ليزر مع ضمان رسمي لمدة عام كامل.'
      : 'Explore the complete curation of handcrafted 100% full-grain cowhide leather bags, clutches, wallets, backpacks, and accessories with a 1-year warranty.';

  const baseUrl = getBaseUrl(undefined, data?.locale?.country, data?.locale?.language);
  const canonicalUrl = `${baseUrl}/collections`;
  const ogImage = `${baseUrl}/logo.webp`;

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
    {name: 'author', content: 'Reven Leather'},
    {name: 'publisher', content: 'Reven Leather'},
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
  });

  const collections = ((data?.collections?.nodes || []) as any[])
    .filter((c) => c.handle && c.handle !== 'frontpage')
    .map((c) => ({
      handle: String(c.handle),
      title: String(c.title || ''),
      description: String(c.description || ''),
      image: String(c.image?.url || ''),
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

  const rootData = useRouteLoaderData('root') as {
    localization?: {
      country?: {
        currency?: {
          isoCode?: string;
        };
      };
    } | null;
  } | undefined;
  const currencyCode = rootData?.localization?.country?.currency?.isoCode || 'USD';
  const shippingThreshold = getMilestoneThresholds(currencyCode).tier2Shipping;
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
        ? 'تشكيلات المنتجات الجلدية الفاخرة المصنوعة يدوياً - ريفين ليزر'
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
      image: c.image,
    })),
  });

  return (
    <div className="flex flex-col min-h-screen bg-canvas select-none">
      <StructuredData schema={[collectionSchema as any, breadcrumbSchema as any]} />
      {/* 1. Page Header & Breadcrumb */}
      <div className="relative bg-[#FAF8F5] border-b border-[#DCD5C8] py-8 md:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <Breadcrumb className="mb-6" items={[{label: 'Collections'}]} />

          {/* Centered Classical Minimalist Header */}
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#1A1614]">
              Curated Collections
            </h1>
            <div className="w-12 h-px bg-[#C29B4A]/60 mx-auto mt-3 mb-4" />
            <p className="text-xs sm:text-sm text-[#57534E] font-light max-w-xl mx-auto leading-relaxed">
              Explore our complete range of handcrafted 100% full-grain cowhide leather goods. Built for rugged refinement, lasting character, and backed by our official 1-year warranty.
            </p>
          </div>

          {/* Department Filter Tabs */}
          <div className="mt-8 sm:mt-10 flex items-center justify-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-[0.2em] transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-[#1A1614] text-[#F8F5F0]'
                  : 'bg-[#FAF8F5] text-[#57534E] hover:text-[#1A1614]'
              }`}
            >
              All ({collections.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('bags')}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-[0.2em] transition-all cursor-pointer ${
                activeTab === 'bags'
                  ? 'bg-[#1A1614] text-[#F8F5F0]'
                  : 'bg-[#FAF8F5] text-[#57534E] hover:text-[#1A1614]'
              }`}
            >
              Bags & Rucksacks (6)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('accessories')}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-[0.2em] transition-all cursor-pointer ${
                activeTab === 'accessories'
                  ? 'bg-[#1A1614] text-[#F8F5F0]'
                  : 'bg-[#FAF8F5] text-[#57534E] hover:text-[#1A1614]'
              }`}
            >
              Wallets & Essentials (3)
            </button>
          </div>
        </div>
      </div>

      {/* 2. Collections Card Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex-1 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredCollections.map((col, idx) => {
            const archiveNumber = String(idx + 1).padStart(2, '0');

            return (
              <Link
                key={col.handle}
                to={`/collections/${col.handle}`}
                className="group flex flex-col bg-transparent animate-fade-in-cards"
              >
                {/* 1:1 Aspect Ratio Photo Container - Clean Borderless Flat Luxury */}
                <div className="relative aspect-square w-full rounded-none overflow-hidden bg-[#F5F2ED] transition-all duration-700">
                  <img
                    src={getOptimizedShopifyImage(col.image, 500)}
                    alt={col.title}
                    width={500}
                    height={500}
                    loading={idx < 4 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {/* Subtle Natural Tint Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity duration-300 group-hover:from-black/90" />

                  {/* Top Floating Archive Tag & Count */}
                  <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
                    <span className="text-[10px] font-mono tracking-widest text-[#E5BA82] bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-none uppercase font-medium">
                      N° {archiveNumber}
                    </span>
                    <span className="text-[10px] font-mono tracking-wider text-white/90 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-none uppercase">
                      {col.count} Items
                    </span>
                  </div>

                  {/* Bottom Title & Action Inside Frame */}
                  <div className="absolute bottom-5 left-5 right-5 z-10 flex items-end justify-between">
                    <div className="space-y-1 pr-3">
                      <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white tracking-wide group-hover:text-[#E5BA82] transition-colors line-clamp-1">
                        {col.title}
                      </h3>
                      <p className="text-xs text-neutral-300 line-clamp-2 font-light leading-relaxed">
                        {col.description}
                      </p>
                    </div>

                    {/* Clean Frameless Arrow with Subtle Hover Animation */}
                    <div className="flex items-center text-white/70 group-hover:text-[#E5BA82] transition-colors duration-300 shrink-0 ml-2 mb-1">
                      <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1.5 transition-transform duration-300 ease-out" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* 3. Full Catalog CTA Banner */}
        <div className="mt-14 sm:mt-18 bg-[#FAF8F5] border border-[#DCD5C8] p-8 sm:p-12 text-center relative overflow-hidden">
          <div className="max-w-xl mx-auto space-y-3 relative z-10">
            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.25em] text-[#8F4820] font-semibold block">
              Complete Atelier Catalog
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1A1614] tracking-tight">
              Explore Every Handcrafted Piece
            </h2>
            <p className="text-xs sm:text-sm text-[#57534E] font-light leading-relaxed">
              Discover our complete catalog of leather bags, wallets, backpacks, and small leather goods with filtered search by leather type, color, and price.
            </p>
            <div className="pt-3">
              <Link
                to="/collections/all"
                className="inline-flex items-center gap-2.5 py-3.5 px-8 text-xs font-mono uppercase tracking-[0.25em] bg-[#1A1614] text-[#FAF8F5] hover:bg-[#8F4820] transition-colors duration-300"
              >
                <span>View All Pieces</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C29B4A]" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Bottom Assurance Ticker */}
      <div className="bg-[#FAF8F5] border-t border-[#DCD5C8] py-10 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center">
              <ShieldCheck className="w-5 h-5 text-[#C29B4A] mb-2.5" />
              <h4 className="text-[11px] uppercase font-mono tracking-[0.2em] font-semibold text-[#1A1614]">
                1-Year Warranty
              </h4>
              <p className="text-xs text-[#57534E] mt-1 font-light">
                Complimentary repair on seams &amp; hardware
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Award className="w-5 h-5 text-[#C29B4A] mb-2.5" />
              <h4 className="text-[11px] uppercase font-mono tracking-[0.2em] font-semibold text-[#1A1614]">
                100% Full-Grain Cowhide
              </h4>
              <p className="text-xs text-[#57534E] mt-1 font-light">
                Authenticity guaranteed on every hide
              </p>
            </div>
            <div className="flex flex-col items-center">
              <PenTool className="w-5 h-5 text-[#C29B4A] mb-2.5" />
              <h4 className="text-[11px] uppercase font-mono tracking-[0.2em] font-semibold text-[#1A1614]">
                Laser Monogramming
              </h4>
              <p className="text-xs text-[#57534E] mt-1 font-light">
                Precision fiber laser customization
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Truck className="w-5 h-5 text-[#C29B4A] mb-2.5" />
              <h4 className="text-[11px] uppercase font-mono tracking-[0.2em] font-semibold text-[#1A1614]">
                Free Shipping Over {formattedShippingThreshold}
              </h4>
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
