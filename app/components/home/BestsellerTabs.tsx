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
    <section className="py-16 lg:py-24 bg-canvas select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Clean Minimalist Header */}
        <div className="text-center max-w-xl mx-auto mb-10 sm:mb-14 px-4">
          <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.25em] text-[#8F4820] font-semibold block mb-2">
            Best Seller
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-normal tracking-tight text-[#1A1614]">
            Karya Paling Diminati
          </h2>
          <div className="w-12 h-px bg-[#C29B4A]/60 mx-auto mt-3 mb-3.5" />
          <Link
            to="/collections/all"
            className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#1A1614] hover:text-[#8F4820] transition-colors duration-300"
          >
            <span>Semua Koleksi</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C29B4A] group-hover:translate-x-1.5 transition-transform duration-300" />
          </Link>
        </div>

        {/* 4 Focused Best Seller Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {bestSellerProducts.map((p, idx) => (
            <ProductCard
              key={p.id}
              product={p}
              onQuickAdd={onQuickAdd}
              isLoading={isLoading}
              loading={idx < 4 ? 'eager' : 'lazy'}
              fetchPriority={idx < 2 ? 'high' : 'auto'}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
