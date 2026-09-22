import React, {useMemo} from 'react';
import {Link} from 'react-router';
import {ArrowRight} from 'lucide-react';
import {Heading} from '~/components/ui/Heading';
import {ProductCard} from '~/components/product/ProductCard';
import type {ProductCardFragment} from 'storefrontapi.generated';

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
  // Hanya tampilkan 4 produk teratas (Best Seller Collection)
  const bestSellerProducts = useMemo(() => {
    return (products || []).slice(0, 4);
  }, [products]);

  return (
    <section className="py-16 lg:py-24 bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header - Simple & Clean */}
        <div className="flex items-end justify-between mb-8 sm:mb-10 gap-4">
          <div className="space-y-1">
            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.25em] text-accent-cognac font-medium block">
              Best Seller
            </span>
            <Heading
              variant="h2"
              className="text-2xl sm:text-3xl lg:text-4xl font-serif font-normal tracking-tight text-text-primary"
            >
              Karya Paling Diminati
            </Heading>
          </div>

          <Link
            to="/collections/all"
            className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-text-primary hover:text-accent-cognac transition-colors pb-0.5 border-b border-text-primary/20 hover:border-accent-cognac shrink-0"
          >
            <span>Semua Koleksi</span>
            <ArrowRight className="w-3.5 h-3.5 text-accent-cognac transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 4 Focused Best Seller Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {bestSellerProducts.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onQuickAdd={onQuickAdd}
              isLoading={isLoading}
            />
          ))}
        </div>

        {/* Mobile View All CTA */}
        <div className="mt-8 sm:mt-10 flex justify-center md:hidden">
          <Link
            to="/collections/all"
            className="group inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-7 py-3.5 rounded-none bg-[#1C1917] text-white text-xs font-mono uppercase tracking-[0.2em] hover:bg-accent-cognac transition-all duration-300 shadow-sm"
          >
            <span>Lihat Semua Koleksi</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#E5BA82] transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};
