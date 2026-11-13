import React, {useMemo} from 'react';
import {useRouteLoaderData} from 'react-router';
import {Link} from '~/components/ui/LocaleLink';
import {ArrowRight} from 'lucide-react';
import {getOptimizedShopifyImage, getShopifySrcSet} from '~/lib/images';
import {getTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';

interface CollectionItem {
  title: string;
  handle: string;
  description: string;
  image: string;
}

const FEATURED_COLLECTION_ORDER = [
  'backpack-tas-ransel',
  'sling-bag',
  'handbag-clutch',
  'dompet-wallet',
  'ikat-pinggang-belt',
  'laptop-sleeve',
];

const CollectionCard: React.FC<{collection: CollectionItem}> = ({collection}) => {
  return (
    <Link
      to={`/collections/${collection.handle}`}
      className="group flex flex-col bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cognac"
    >
      <div className="relative aspect-[4/3] w-full rounded-none overflow-hidden bg-surface-elevated border border-border-subtle">
        {collection.image && (
          <img
            src={getOptimizedShopifyImage(collection.image, 540)}
            srcSet={getShopifySrcSet(collection.image, [360, 540, 720])}
            sizes="(min-width: 1024px) 31vw, (min-width: 768px) 31vw, 72vw"
            alt={collection.title}
            width={540}
            height={405}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300 ease-out"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-200 group-hover:from-black/85" />

        <div className="absolute bottom-5 inset-x-5 z-10 flex items-end justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <h3 className="font-serif text-xl sm:text-2xl font-normal text-white tracking-[-0.01em] group-hover:text-[#E5BA82] transition-colors line-clamp-1">
              {collection.title}
            </h3>
            {collection.description && (
              <span className="text-xs text-neutral-200 line-clamp-1 block">
                {collection.description}
              </span>
            )}
          </div>

          <div className="flex items-center text-white/80 group-hover:text-[#E5BA82] transition-colors duration-200 shrink-0 mb-1">
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200 ease-out rtl:-scale-x-100" />
          </div>
        </div>
      </div>
    </Link>
  );
};

export const CollectionsGrid: React.FC = () => {
  const rootData = useRouteLoaderData('root') as
    | {
        locale?: {
          language?: string;
        };
        collections?: CollectionItem[];
      }
    | undefined;

  const rawLang = rootData?.locale?.language
    ? String(rootData.locale.language).toUpperCase()
    : 'EN';
  const currentLanguage: LanguageCode =
    rawLang === 'ID' ? 'ID' : rawLang === 'AR' ? 'AR' : 'EN';
  const t = getTranslations(currentLanguage);

  const collections = rootData?.collections || [];

  const desktopCollections = useMemo(() => {
    const byHandle = new Map(collections.map((c) => [c.handle, c]));
    const prioritized = FEATURED_COLLECTION_ORDER.map((h) => byHandle.get(h)).filter(
      Boolean,
    ) as CollectionItem[];
    if (prioritized.length >= 6) return prioritized.slice(0, 6);
    const seen = new Set(prioritized.map((c) => c.handle));
    for (const col of collections) {
      if (!seen.has(col.handle) && prioritized.length < 6) {
        prioritized.push(col);
        seen.add(col.handle);
      }
    }
    return prioritized;
  }, [collections]);

  const viewAllLabel =
    currentLanguage === 'ID'
      ? 'Lihat Semua Kategori'
      : currentLanguage === 'AR'
        ? 'عرض جميع المجموعات'
        : 'View All Collections';

  return (
    <section
      id="collections-grid"
      className="py-14 sm:py-18 lg:py-22 bg-canvas select-none"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with direct link to full collections index */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-[-0.015em] text-text-primary">
              {t.home.collections.title}
            </h2>
            <div className="w-12 h-px bg-accent-cognac/60 mt-3" />
          </div>

          <Link
            to="/collections"
            className="inline-flex items-center gap-2 min-h-9 text-xs font-sans font-semibold uppercase tracking-[0.16em] text-accent-cognac hover:text-text-primary transition-colors group self-start sm:self-auto"
          >
            <span>{viewAllLabel}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200 rtl:-scale-x-100" />
          </Link>
        </div>

        {/* Desktop & Tablet: Clean Static Editorial Grid (Zero Infinite Marquee) */}
        <div className="hidden md:grid md:grid-cols-3 gap-6">
          {desktopCollections.map((col) => (
            <CollectionCard key={col.handle} collection={col} />
          ))}
        </div>

        {/* Mobile: Native Horizontal Swipe Track */}
        <div className="block md:hidden">
          <div className="flex overflow-x-auto snap-x snap-mandatory scrollbar-none gap-4 pb-2 -mx-4 px-4 touch-pan-x">
            {collections.map((col) => (
              <div
                key={col.handle}
                className="w-[74vw] sm:w-[48vw] shrink-0 snap-start"
              >
                <CollectionCard collection={col} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
