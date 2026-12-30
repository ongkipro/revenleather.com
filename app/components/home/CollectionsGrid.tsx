import React, {useMemo} from 'react';
import {useRouteLoaderData} from 'react-router';
import {Link} from '~/components/ui/LocaleLink';
import {ArrowRight} from 'lucide-react';
import {CategoryCard} from '~/components/collection/CategoryCard';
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

  const featured = useMemo(() => {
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
        <div className="flex flex-col sm:flex-row sm:items-end justify-between sm:gap-4 mb-6 sm:mb-12">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-[-0.015em] text-text-primary">
              {t.home.collections.title}
            </h2>
          </div>

          <Link
            to="/collections"
            className="inline-flex items-center gap-2 min-h-11 text-xs font-sans font-semibold uppercase tracking-[0.16em] text-accent-cognac hover:text-text-primary transition-colors group self-start sm:self-auto"
          >
            <span>{viewAllLabel}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200 rtl:-scale-x-100" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-12">
          {featured.map((col) => (
            <CategoryCard key={col.handle} category={col} />
          ))}
        </div>
      </div>
    </section>
  );
};
