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
  /** Colours the listing is filtered by. */
  colors?: string[];
}

export function ProductGrid({
  products,
  totalCount,
  hasMore = false,
  onLoadMore,
  isLoadingMore = false,
  colors = [],
}: ProductGridProps) {
  const ui = useUi();
  const displayTotal = totalCount ?? products.length;

  return (
    <div className="w-full">
      {/* 4-col desktop, 3-col tablet, 2-col mobile responsive grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
        {products.map((product, idx) => (
          <ProductCard
            // A new colour filter also forgets the swatches pointed at under the old one.
            key={`${product.id}|${colors}`}
            product={product}
            colors={colors}
            loading={idx < 4 ? 'eager' : 'lazy'}
            fetchPriority={idx < 2 ? 'high' : 'auto'}
          />
        ))}
      </div>

      {/* Pagination / Load More button */}
      {hasMore && onLoadMore && (
        <div className="mt-14 sm:mt-18 flex flex-col items-center justify-center text-center select-none">
          {displayTotal > products.length && (
            <div className="mb-4 flex flex-col items-center">
              <span className="font-sans text-xs uppercase tracking-[0.16em] text-text-muted font-medium">
                {fill(ui.showingOf, {
                  visible: String(products.length),
                  total: String(displayTotal),
                })}
              </span>
              <div className="w-36 h-0.5 bg-border-subtle mt-2.5 overflow-hidden">
                <div
                  className="h-full bg-accent-cognac transition-transform duration-300 origin-left"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.round((products.length / displayTotal) * 100),
                    )}%`,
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
            className="group inline-flex items-center gap-2.5 min-h-11 py-3 px-7 text-xs font-sans font-semibold uppercase tracking-[0.16em] text-text-primary hover:text-white bg-surface hover:bg-accent-cognac border border-border-strong hover:border-accent-cognac transition-colors duration-200 cursor-pointer select-none disabled:opacity-60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-cognac"
          >
            <span>{isLoadingMore ? ui.loadingMore : ui.loadMore}</span>
            {isLoadingMore ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-current" />
            ) : (
              <ArrowDown className="w-3.5 h-3.5 text-accent-cognac group-hover:text-white group-hover:translate-y-0.5 transition-transform duration-200 shrink-0" />
            )}
          </button>
        </div>
      )}

      {/* Reached End of Catalog */}
      {!hasMore && displayTotal > 12 && (
        <div className="mt-14 sm:mt-18 flex flex-col items-center justify-center text-center select-none">
          <div className="w-1.5 h-1.5 rotate-45 bg-accent-cognac/60 mb-2.5" />
          <span className="font-sans text-xs uppercase tracking-[0.16em] text-text-muted font-medium">
            {fill(ui.allShown, {count: String(displayTotal)})}
          </span>
        </div>
      )}
    </div>
  );
}
