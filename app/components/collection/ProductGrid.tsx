import React from 'react';
import {ProductCard} from '~/components/product/ProductCard';
import {Button} from '~/components/ui/Button';
import {ArrowDown} from 'lucide-react';
import type {ProductCardFragment} from 'storefrontapi.generated';

interface ProductGridProps {
  products: ProductCardFragment[];
  hasMore?: boolean;
  onLoadMore?: () => void;
  isLoadingMore?: boolean;
}

export function ProductGrid({
  products,
  hasMore = false,
  onLoadMore,
  isLoadingMore = false,
}: ProductGridProps) {
  return (
    <div className="w-full">
      {/* 4-col desktop, 3-col tablet, 2-col mobile responsive grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Pagination / Load More button */}
      {hasMore && onLoadMore && (
        <div className="mt-12 md:mt-16 flex flex-col items-center justify-center">
          <p className="text-xs text-text-tertiary mb-3 font-medium">
            Menampilkan {products.length} produk
          </p>
          <Button
            onClick={onLoadMore}
            isLoading={isLoadingMore}
            variant="outline"
            size="lg"
            className="rounded-none px-8 font-mono tracking-widest text-xs uppercase border-border-strong hover:border-accent-cognac text-text-primary"
          >
            <ArrowDown className="w-4 h-4 mr-2" />
            Muat Lebih Banyak Produk
          </Button>
        </div>
      )}
    </div>
  );
}
