import React, {useState, useMemo} from 'react';
import type {MetaFunction} from 'react-router';
import {Link} from 'react-router';
import {Home, ChevronRight, ArrowRight, ShieldCheck, Award, PenTool, Truck, Sparkles} from 'lucide-react';
import {COLLECTIONS_NAV} from '~/lib/navigation';
import type {CollectionNavItem} from '~/lib/navigation';

import {StructuredData} from '~/components/seo/StructuredData';
import {generateCollectionPageSchema, generateBreadcrumbSchema} from '~/lib/seo';
import {getOptimizedShopifyImage} from '~/lib/images';

export const meta: MetaFunction = () => {
  const title = 'Semua Koleksi Mahakarya Kulit Sapi Asli - Reven Leather';
  const description =
    'Jelajahi seluruh kurasi koleksi kerajinan 100% kulit sapi asli buatan tangan artisan Reven Leather: clutch, sling bag, dompet, ransel, ikat pinggang, dan aksesoris bergaransi resmi 1 tahun.';
  const canonicalUrl = 'https://revenleather.com/collections';
  const ogImage =
    'https://cdn.shopify.com/s/files/1/0951/4172/4454/files/reven-leather-logo.png';

  return [
    {title},
    {name: 'description', content: description},
    {tagName: 'link', rel: 'canonical', href: canonicalUrl},
    {name: 'robots', content: 'index, follow, max-image-preview:large'},
    {property: 'og:title', content: title},
    {property: 'og:description', content: description},
    {property: 'og:type', content: 'website'},
    {property: 'og:url', content: canonicalUrl},
    {property: 'og:image', content: ogImage},
    {property: 'og:site_name', content: 'Reven Leather'},
    {property: 'og:locale', content: 'id_ID'},
    {name: 'twitter:card', content: 'summary_large_image'},
    {name: 'twitter:title', content: title},
    {name: 'twitter:description', content: description},
    {name: 'twitter:image', content: ogImage},
    {name: 'author', content: 'Reven Leather'},
    {name: 'publisher', content: 'Reven Leather'},
  ];
};

export function loader() {
  return {
    collections: COLLECTIONS_NAV,
  };
}

export default function CollectionsIndexRoute() {
  const [activeTab, setActiveTab] = useState<'all' | 'bags' | 'accessories'>('all');

  const filteredCollections = useMemo(() => {
    if (activeTab === 'bags') {
      return COLLECTIONS_NAV.filter((c) =>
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
      return COLLECTIONS_NAV.filter((c) =>
        ['dompet-wallet', 'ikat-pinggang-belt', 'aksesoris-kulit'].includes(c.handle),
      );
    }
    return COLLECTIONS_NAV;
  }, [activeTab]);

  const breadcrumbSchema = generateBreadcrumbSchema([
    {name: 'Beranda', url: 'https://revenleather.com'},
    {name: 'Koleksi', url: 'https://revenleather.com/collections'},
  ]);

  const collectionSchema = generateCollectionPageSchema({
    name: 'Koleksi Mahakarya Reven Leather',
    description:
      'Seluruh kurasi kerajinan 100% kulit sapi asli pilihan dari workshop Reven Leather, dirancang tangguh, berkarakter maskulin, dan bergaransi resmi 1 tahun.',
    url: 'https://revenleather.com/collections',
    products: COLLECTIONS_NAV.map((c) => ({
      name: c.title,
      url: `https://revenleather.com/collections/${c.handle}`,
      image: c.image,
    })),
  });

  return (
    <div className="flex flex-col min-h-screen bg-canvas select-none">
      <StructuredData schema={[collectionSchema as any, breadcrumbSchema as any]} />
      {/* 1. Page Header & Breadcrumb */}
      <div className="relative bg-[#FAF8F5] border-b border-[#DCD5C8] py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-[#8C867E] whitespace-nowrap overflow-hidden mb-6"
          >
            <Link
              to="/"
              className="text-[#8C867E] hover:text-[#8F4820] transition-colors duration-150 shrink-0 flex items-center justify-center p-0.5 rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C29B4A]"
              aria-label="Beranda"
              title="Beranda"
            >
              <Home className="w-3.5 h-3.5 stroke-[1.75]" />
            </Link>
            <ChevronRight className="w-3 h-3 text-[#C29B4A]/80 shrink-0" strokeWidth={1.75} />
            <span className="text-[#1A1614] font-medium truncate min-w-0 flex-1">Koleksi</span>
          </nav>

          {/* Centered Classical Minimalist Header */}
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#1A1614]">
              Koleksi Mahakarya
            </h1>
            <div className="w-12 h-px bg-[#C29B4A]/60 mx-auto mt-3 mb-4" />
            <p className="text-xs sm:text-sm text-[#57534E] font-light max-w-xl mx-auto leading-relaxed">
              Seluruh kurasi kerajinan 100% kulit sapi asli pilihan dari workshop Reven Leather, dirancang tangguh, berkarakter maskulin, dan bergaransi resmi 1 tahun.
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
              Semua ({COLLECTIONS_NAV.length})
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
              Tas & Ransel (6)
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
              Dompet & Aksesoris (3)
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
                      {col.count} Produk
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
              Katalog Lengkap
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1A1614] tracking-tight">
              Eksplorasi Seluruh Koleksi Produk
            </h2>
            <p className="text-xs sm:text-sm text-[#57534E] font-light leading-relaxed">
              Lihat seluruh karya tas, dompet, ransel, hingga aksesoris kulit sapi asli dalam satu katalog lengkap dengan opsi filter warna, jenis kulit, dan rentang harga.
            </p>
            <div className="pt-3">
              <Link
                to="/collections/all"
                className="inline-flex items-center gap-2.5 py-3.5 px-8 text-xs font-mono uppercase tracking-[0.25em] bg-[#1A1614] text-[#FAF8F5] hover:bg-[#8F4820] transition-colors duration-300"
              >
                <span>Lihat Semua Produk</span>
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
                Garansi 1 Tahun
              </h4>
              <p className="text-xs text-[#57534E] mt-1 font-light">
                Perbaikan gratis jahitan & resleting
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Award className="w-5 h-5 text-[#C29B4A] mb-2.5" />
              <h4 className="text-[11px] uppercase font-mono tracking-[0.2em] font-semibold text-[#1A1614]">
                100% Genuine Leather
              </h4>
              <p className="text-xs text-[#57534E] mt-1 font-light">
                Garansi uang kembali jika sintetis
              </p>
            </div>
            <div className="flex flex-col items-center">
              <PenTool className="w-5 h-5 text-[#C29B4A] mb-2.5" />
              <h4 className="text-[11px] uppercase font-mono tracking-[0.2em] font-semibold text-[#1A1614]">
                Layanan Grafir Nama
              </h4>
              <p className="text-xs text-[#57534E] mt-1 font-light">
                Ukiran laser CNC permanen eksklusif
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Truck className="w-5 h-5 text-[#C29B4A] mb-2.5" />
              <h4 className="text-[11px] uppercase font-mono tracking-[0.2em] font-semibold text-[#1A1614]">
                Pengiriman Terpercaya
              </h4>
              <p className="text-xs text-[#57534E] mt-1 font-light">
                JNE, SiCepat & J&T Express
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
