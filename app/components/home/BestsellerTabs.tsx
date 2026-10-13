import React, {useMemo} from 'react';
import {useRouteLoaderData} from 'react-router';
import {ProductCard} from '~/components/product/ProductCard';
import type {ProductCardFragment} from 'storefrontapi.generated';
import {getTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';

export interface BestsellerTabsProps {
  products: ProductCardFragment[];
  onQuickAdd?: (variantId: string) => void;
  isLoading?: boolean;
}

export const BestsellerTabs: React.FC<BestsellerTabsProps> = ({
  products,
  onQuickAdd,
  isLoading,
}) => {
  const rootData = useRouteLoaderData('root') as {
    locale?: {
      language?: string;
    };
  } | undefined;

  const rawLang = rootData?.locale?.language
    ? String(rootData.locale.language).toUpperCase()
    : 'EN';
  const currentLanguage: LanguageCode =
    rawLang === 'ID' ? 'ID' : rawLang === 'AR' ? 'AR' : 'EN';
  const t = getTranslations(currentLanguage).home.bestsellers;

  // Hanya tampilkan 4 produk teratas (Best Seller Collection)
  const bestSellerProducts = useMemo(() => {
    return (products || []).slice(0, 4);
  }, [products]);

  return (
    <section className="py-16 lg:py-24 bg-canvas select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Clean Minimalist Header */}
        <div className="text-center max-w-xl mx-auto mb-10 sm:mb-14 px-4">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-normal tracking-tight text-[#1A1614]">
            {t.title}
          </h2>
          <div className="w-12 h-px bg-[#C29B4A]/60 mx-auto mt-3" />
        </div>

        {/* 4 Focused Best Seller Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {bestSellerProducts.map((p, idx) => (
            <ProductCard
              key={p.id}
              product={p}
              onQuickAdd={onQuickAdd}
              isLoading={isLoading}
              loading="lazy"
              fetchPriority="auto"
            />
          ))}
        </div>
      </div>
    </section>
  );
};
