import {useUi} from '~/lib/ui-strings';
import {fill} from '~/lib/translations';
import React from 'react';
import {ProductCard} from '~/components/product/ProductCard';
import {ArrowDown, Loader2} from 'lucide-react';
import type {ProductCardFragment} from 'storefrontapi.generated';

interface ProductGridProps {
  products: ProductCardFragment[];
  totalCount?: number;
  hasMore?: boolean;
  onLoadMore?: () => void;
  isLoadingMore?: boolean;
}

export function ProductGrid({
  products,
  totalCount,
  hasMore = false,
  onLoadMore,
  isLoadingMore = false,
}: ProductGridProps) {
  const ui = useUi();
  const displayTotal = totalCount ?? products.length;

  return (
    <div className="w-full">
      {/* 4-col desktop, 3-col tablet, 2-col mobile responsive grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
        {products.map((product, idx) => (
          <ProductCard
            key={product.id}
            product={product}
            loading={idx < 4 ? 'eager' : 'lazy'}
            fetchPriority={idx < 2 ? 'high' : 'auto'}
          />
        ))}
      </div>

      {/* Pagination / Load More button - No border line */}
      {hasMore && onLoadMore && (
        <div className="mt-14 sm:mt-18 flex flex-col items-center justify-center text-center select-none">
          {displayTotal > products.length && (
            <div className="mb-3.5 flex flex-col items-center">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#686159]">
                {fill(ui.showingOf, {visible: String(products.length), total: String(displayTotal)})}
              </span>
              {/* Minimalist parchment progress bar without border */}
              <div className="w-36 h-0.5 bg-[#E8E2D8] mt-2 overflow-hidden">
                <div
                  className="h-full bg-[#C29B4A] transition-all duration-300"
                  style={{
                    width: `${Math.min(100, Math.round((products.length / displayTotal) * 100))}%`,
                  }}
                />
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onLoadMore?.();
            }}
            disabled={isLoadingMore}
            className="group inline-flex items-center gap-2.5 py-3 px-6 text-xs font-mono uppercase tracking-[0.25em] text-[#1A1614] hover:text-[#8F4820] bg-transparent border-0 border-none transition-all duration-300 cursor-pointer select-none active:scale-[0.98] disabled:opacity-60"
          >
            <span>{isLoadingMore ? ui.loadingMore : ui.loadMore}</span>
            {isLoadingMore ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C29B4A]" />
            ) : (
              <ArrowDown className="w-3.5 h-3.5 text-[#C29B4A] group-hover:translate-y-1 transition-transform duration-300 shrink-0" />
            )}
          </button>
        </div>
      )}

      {/* Reached End of Catalog */}
      {!hasMore && displayTotal > 12 && (
        <div className="mt-14 sm:mt-18 flex flex-col items-center justify-center text-center select-none">
          <div className="w-1.5 h-1.5 rotate-45 bg-[#C29B4A]/60 mb-2.5" />
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#686159]">
            {fill(ui.allShown, {count: String(displayTotal)})}
          </p>
        </div>
      )}
    </div>
  );
}
