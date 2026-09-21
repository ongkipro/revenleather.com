import React, {useState} from 'react';
import {Link} from 'react-router';
import {Plus} from 'lucide-react';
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
    <div className="group flex flex-col bg-transparent select-none">
      {/* 1:1 Aspect Ratio Image Frame - Clean No Border */}
      <Link
        to={`/products/${product.handle}`}
        className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#F5F2ED] block"
      >
        {primaryImage ? (
          <>
            <img
              src={primaryImage}
              alt={product.title}
              loading="lazy"
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {secondaryImage && secondaryImage !== primaryImage && (
              <img
                src={secondaryImage}
                alt={`${product.title} - Alternatif`}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-opacity duration-500 ease-out absolute inset-0 opacity-0 group-hover:opacity-100"
              />
            )}
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-text-muted font-serif text-base">
            Reven Leather
          </div>
        )}

        {/* Status Badge (Only shown when out of stock) */}
        {!isAvailable && (
          <div className="absolute top-3 left-3 z-10">
            <Badge variant="warning" size="sm" className="bg-black/75 text-white backdrop-blur-md border-0 text-[10px]">
              Stok Habis
            </Badge>
          </div>
        )}

        {/* Quick Add Floating Trigger on Hover */}
        {onQuickAdd && isAvailable && (
          <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
            <Button
              variant="dark"
              size="icon"
              isLoading={isLoading}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onQuickAdd(activeVariant?.id || product.id);
              }}
              aria-label={`Tambah ${product.title} ke keranjang`}
              className="h-9 w-9 rounded-full bg-white text-text-primary shadow-md hover:bg-accent-cognac hover:text-white transition-all duration-200 border-0"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        )}
      </Link>

      {/* Product Content Details - Clean, Spacious, No Box Lines */}
      <div className="pt-3.5 pb-1 flex flex-col flex-1 justify-between gap-1.5">
        {/* Variant Swatch Options (Clean dots or minimal pills) */}
        {variants.length > 1 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
            {variants.slice(0, 4).map((v, idx) => {
              const optValue = v.selectedOptions?.[0]?.value || v.title;
              const isSelected = idx === selectedVariantIndex;
              return (
                <button
                  key={v.id}
                  onClick={() => setSelectedVariantIndex(idx)}
                  title={optValue}
                  className={`text-[10px] px-2 py-0.5 rounded-full transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-text-primary text-white font-medium'
                      : 'text-text-secondary hover:text-text-primary bg-black/5'
                  }`}
                >
                  {optValue}
                </button>
              );
            })}
            {variants.length > 4 && (
              <span className="text-[10px] font-mono text-text-muted">
                +{variants.length - 4}
              </span>
            )}
          </div>
        )}

        {/* Product Title */}
        <Link
          to={`/products/${product.handle}`}
          className="block font-serif text-base sm:text-lg font-normal text-text-primary hover:text-accent-cognac transition-colors line-clamp-1 leading-snug"
        >
          {product.title}
        </Link>

        {/* Pricing - Clean Without Dividing Border Line */}
        <div className="flex items-center justify-between pt-0.5">
          <Price
            amount={minPrice}
            compareAtAmount={compareAtPrice}
            size="sm"
          />
          <span className="text-[10px] font-mono text-text-muted">
            100% Cowhide
          </span>
        </div>
      </div>
    </div>
  );
};
