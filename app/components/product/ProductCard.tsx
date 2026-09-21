import React, {useState} from 'react';
import {Link} from 'react-router';
import {Plus, ShieldCheck} from 'lucide-react';
import {Price} from '~/components/ui/Price';
import {Badge} from '~/components/ui/Badge';
import {Button} from '~/components/ui/Button';
import type {ProductCardFragment} from 'storefrontapi.generated';

export interface ProductCardProps {
  product: ProductCardFragment;
  onQuickAdd?: (variantId: string) => void;
  isLoading?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickAdd,
  isLoading = false,
}) => {
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const variants = product.variants?.nodes || [];
  const activeVariant = variants[selectedVariantIndex] || variants[0];

  const primaryImage =
    activeVariant?.image?.url ||
    product.featuredImage?.url ||
    product.images?.nodes?.[0]?.url;

  const secondaryImage =
    product.images?.nodes?.[1]?.url || primaryImage;

  const minPrice = activeVariant?.price?.amount || product.priceRange.minVariantPrice.amount;
  const compareAtPrice =
    activeVariant?.compareAtPrice?.amount ||
    product.compareAtPriceRange?.minVariantPrice?.amount;

  const isAvailable = activeVariant ? activeVariant.availableForSale : product.availableForSale;

  return (
    <div className="group flex flex-col bg-surface rounded-2xl border border-border-subtle hover:border-border-strong hover:shadow-md transition-all duration-300 overflow-hidden relative select-none">
      {/* 3:4 Aspect Media Viewport */}
      <Link
        to={`/products/${product.handle}`}
        className="relative aspect-[3/4] w-full overflow-hidden bg-surface-elevated block"
      >
        {primaryImage ? (
          <>
            <img
              src={primaryImage}
              alt={product.title}
              loading="lazy"
              className="w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-105"
            />
            {secondaryImage && secondaryImage !== primaryImage && (
              <img
                src={secondaryImage}
                alt={`${product.title} - Tampilan Alternatif`}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-opacity duration-500 ease-out absolute inset-0 opacity-0 group-hover:opacity-100"
              />
            )}
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-surface-elevated text-text-muted font-serif text-lg">
            Reven Leather
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          <Badge variant="cognac" size="sm">
            100% Kulit Asli
          </Badge>
          {!isAvailable && (
            <Badge variant="warning" size="sm">
              Stok Habis
            </Badge>
          )}
        </div>
      </Link>

      {/* Product Content Details */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3">
        <div>
          {/* Swatches Pill bar */}
          {variants.length > 1 && (
            <div className="flex items-center gap-1.5 mb-2.5 overflow-x-auto pb-1 scrollbar-none">
              {variants.slice(0, 5).map((v, idx) => {
                const optValue = v.selectedOptions?.[0]?.value || v.title;
                const isSelected = idx === selectedVariantIndex;
                return (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariantIndex(idx)}
                    title={optValue}
                    className={`text-[10px] px-2 py-0.5 rounded-full border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-accent-cognac bg-accent-cognac/10 text-accent-cognac font-bold ring-1 ring-accent-cognac'
                        : 'border-border-subtle bg-canvas text-text-secondary hover:border-text-secondary'
                    }`}
                  >
                    {optValue}
                  </button>
                );
              })}
              {variants.length > 5 && (
                <span className="text-[10px] font-mono text-text-muted">
                  +{variants.length - 5}
                </span>
              )}
            </div>
          )}

          {/* Title */}
          <Link
            to={`/products/${product.handle}`}
            className="block font-serif text-base sm:text-lg font-medium text-text-primary hover:text-accent-cognac transition-colors line-clamp-2 leading-snug"
          >
            {product.title}
          </Link>

          {/* Reassurance Micro-spec */}
          <div className="flex items-center gap-1 text-[11px] text-text-muted mt-1">
            <ShieldCheck className="w-3 h-3 text-accent-brass" />
            <span>Garansi 1 Tahun</span>
          </div>
        </div>

        {/* Pricing & Quick Add Button */}
        <div className="pt-2 border-t border-border-subtle/50 flex items-center justify-between gap-2">
          <Price
            amount={minPrice}
            compareAtAmount={compareAtPrice}
            size="sm"
          />

          {onQuickAdd && isAvailable && (
            <Button
              variant="outline"
              size="icon"
              isLoading={isLoading}
              onClick={() => onQuickAdd(activeVariant?.id || product.id)}
              aria-label={`Tambah ${product.title} ke keranjang`}
              className="h-8 w-8 rounded-full shrink-0 border-border-strong hover:bg-accent-cognac hover:text-white hover:border-accent-cognac"
            >
              <Plus className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
