import React, {useState} from 'react';
import {Link} from '~/components/ui/LocaleLink';
import {Plus} from 'lucide-react';
import {Price} from '~/components/ui/Price';
import {Badge} from '~/components/ui/Badge';
import {Button} from '~/components/ui/Button';
import {getOptimizedShopifyImage, getShopifySrcSet} from '~/lib/images';
import type {ProductCardFragment} from 'storefrontapi.generated';
import {useUi} from '~/lib/ui-strings';
import {fill} from '~/lib/translations';

export interface ProductCardProps {
  product: ProductCardFragment;
  onQuickAdd?: (variantId: string) => void;
  isLoading?: boolean;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  shouldLoadImage?: boolean;
}

const COLOR_MAP: Record<string, string> = {
  black: '#1C1917',
  hitam: '#1C1917',
  brown: '#582F0E',
  cokelat: '#582F0E',
  coklat: '#582F0E',
  tan: '#A35D2E',
  walnut: '#3B2314',
  woxy: '#4A2810',
  navy: '#1E293B',
  green: '#14532D',
  hijau: '#14532D',
};

function getVariantColor(title: string): string {
  const lower = title.toLowerCase();
  for (const [key, hex] of Object.entries(COLOR_MAP)) {
    if (lower.includes(key)) return hex;
  }
  return '#78716C';
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickAdd,
  isLoading = false,
  loading = 'lazy',
  fetchPriority = 'auto',
  shouldLoadImage = true,
}) => {
  const ui = useUi();
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const variants = product.variants?.nodes || [];
  const activeVariant = variants[selectedVariantIndex] || variants[0];

  const hasMultipleColors =
    variants.length > 1 &&
    !variants.every((v) => v.title.toLowerCase().includes('default'));

  const primaryImage =
    activeVariant?.image?.url ||
    product.featuredImage?.url ||
    product.images?.nodes?.[0]?.url;

  const secondaryImage =
    product.images?.nodes?.[1]?.url || primaryImage;

  const minPrice =
    activeVariant?.price?.amount || product.priceRange.minVariantPrice.amount;
  const compareAtPrice =
    activeVariant?.compareAtPrice?.amount ||
    product.compareAtPriceRange?.minVariantPrice?.amount;
  const currencyCode =
    activeVariant?.price?.currencyCode ||
    product.priceRange.minVariantPrice.currencyCode ||
    'USD';

  const isAvailable = activeVariant
    ? activeVariant.availableForSale
    : product.availableForSale;

  // Ensure customer-facing product title never contains "Reven "
  const displayTitle = product.title.replace(/^Reven\s+/i, '');

  return (
    <div
      className="group flex flex-col bg-transparent select-none animate-fade-in-cards"
      onMouseEnter={() => setIsHovered(true)}
    >
      {/* 1:1 Aspect Ratio Image Frame */}
      <Link
        to={`/products/${product.handle}`}
        aria-label={displayTitle}
        className="relative aspect-square w-full overflow-hidden rounded-none bg-[#F5F2ED] block"
      >
        {primaryImage ? (
          shouldLoadImage ? (
            <>
              <img
                src={getOptimizedShopifyImage(primaryImage, 240)}
                srcSet={getShopifySrcSet(primaryImage, [200, 260, 360])}
                sizes="(min-width: 1024px) 200px, (min-width: 640px) 240px, 38vw"
                alt={displayTitle}
                width={500}
                height={500}
                loading={loading}
                fetchPriority={fetchPriority}
                decoding={fetchPriority === 'high' ? 'sync' : 'async'}
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {isHovered && secondaryImage && secondaryImage !== primaryImage && (
                <img
                  src={getOptimizedShopifyImage(secondaryImage, 500)}
                  srcSet={getShopifySrcSet(secondaryImage, [360, 500])}
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 44vw"
                  alt={`${displayTitle} - Alternate view`}
                  width={500}
                  height={500}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-opacity duration-500 ease-out absolute inset-0 opacity-0 group-hover:opacity-100"
                />
              )}
            </>
          ) : null
        ) : (
          <div className="w-full h-full flex items-center justify-center text-text-muted font-serif text-base">
            Reven Leather
          </div>
        )}

        {/* Status Badge (Only shown when out of stock) */}
        {!isAvailable && (
          <div className="absolute top-3 left-3 z-10">
            <Badge
              variant="warning"
              size="sm"
              className="bg-black/85 text-white border-0 text-[10px] rounded-none"
            >
              {ui.soldOut}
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
              aria-label={fill(ui.addToBagNamed, {name: displayTitle})}
              className="h-9 w-9 rounded-none bg-text-primary text-text-inverse hover:bg-accent-cognac transition-colors border-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        )}
      </Link>

      {/* Product Content Details */}
      <div className="pt-3 pb-1 flex flex-col items-center text-center flex-1 gap-1 w-full">
        {/* 1. Product Title */}
        <Link
          to={`/products/${product.handle}`}
          className="block font-serif text-base sm:text-lg font-normal text-text-primary hover:text-accent-cognac transition-colors line-clamp-1 leading-snug text-center w-full"
        >
          {displayTitle}
        </Link>

        {/* 2. Pricing Matrix */}
        <div className="flex items-center justify-center pt-0.5 w-full">
          <Price
            amount={minPrice}
            compareAtAmount={compareAtPrice}
            currencyCode={currencyCode}
            size="sm"
            showDiscountBadge={false}
            className="justify-center"
          />
        </div>

        {/* 3. Modern Leather Swatch Chips (24x24px accessible touch target wrapping 14x14px visual chip) */}
        {hasMultipleColors && (
          <div className="flex items-center justify-center gap-1 pt-0.5 w-full">
            <div className="flex items-center justify-center gap-0.5">
              {variants.slice(0, 5).map((v, idx) => {
                const colorHex = getVariantColor(v.title);
                const isSelected = idx === selectedVariantIndex;

                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setSelectedVariantIndex(idx);
                    }}
                    onMouseEnter={() => setSelectedVariantIndex(idx)}
                    title={v.title}
                    aria-label={fill(ui.selectColor, {color: v.title})}
                    className="w-6 h-6 flex items-center justify-center cursor-pointer outline-none group/swatch"
                  >
                    <span
                      className={`w-3.5 h-3.5 rounded-none transition-all duration-150 block ${
                        isSelected
                          ? 'ring-1.5 ring-offset-1 ring-neutral-900 scale-105'
                          : 'ring-1 ring-inset ring-black/15 group-hover/swatch:scale-110 opacity-80 group-hover/swatch:opacity-100'
                      }`}
                      style={{backgroundColor: colorHex}}
                    />
                  </button>
                );
              })}
            </div>

            {variants.length > 5 && (
              <span className="text-[10px] font-mono text-neutral-500">
                +{variants.length - 5}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
