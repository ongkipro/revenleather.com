import React, {useState} from 'react';
import {Link} from '~/components/ui/LocaleLink';
import {Plus} from 'lucide-react';
import {Price} from '~/components/ui/Price';
import {Badge} from '~/components/ui/Badge';
import {Button} from '~/components/ui/Button';
import {ColorNotPictured, LeatherSwatch} from '~/components/product/LeatherSwatch';
import {getOptimizedShopifyImage, getShopifySrcSet, lacksOwnPhoto} from '~/lib/images';
import {variantHasColor} from '~/lib/colors';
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
  /** Colours the listing is filtered by; the card starts on a matching variant. */
  colors?: string[];
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickAdd,
  isLoading = false,
  loading = 'lazy',
  fetchPriority = 'auto',
  shouldLoadImage = true,
  colors = [],
}) => {
  const ui = useUi();
  // null until the buyer points at a swatch; from then on the card keeps showing that colour.
  const [pickedIndex, setPickedIndex] = useState<number | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const variants = product.variants?.nodes || [];
  const selectedVariantIndex =
    pickedIndex ?? Math.max(variants.findIndex((variant) => variantHasColor(variant, colors)), 0);
  const activeVariant = variants[selectedVariantIndex] || variants[0];

  const hasMultipleColors =
    variants.length > 1 &&
    !variants.every((v) => v.title.toLowerCase().includes('default'));

  const primaryImage =
    activeVariant?.image?.url ||
    product.featuredImage?.url ||
    product.images?.nodes?.[0]?.url;

  // The first variant's own photo is often the second product photo, so take the one not shown yet.
  const secondaryImage = product.images?.nodes?.find((img) => img.url !== primaryImage)?.url;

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

  const displayTitle = product.title.replace(/^Reven\s+/i, '');

  const numericVariantId = activeVariant?.id?.split('/').pop();
  const productHref =
    hasMultipleColors && selectedVariantIndex > 0 && numericVariantId
      ? `/products/${product.handle}?variant=${encodeURIComponent(numericVariantId)}`
      : `/products/${product.handle}`;

  return (
    <div
      className="group flex flex-col bg-transparent select-none"
      onMouseEnter={() => setIsHovered(true)}
    >
      {/* 1:1 Aspect Ratio Studio Image Frame */}
      <Link
        to={productHref}
        aria-label={displayTitle}
        className="relative aspect-square w-full overflow-hidden rounded-none bg-surface-elevated border border-border-subtle/60 block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cognac"
      >
        {primaryImage ? (
          shouldLoadImage ? (
            <>
              <img
                src={getOptimizedShopifyImage(primaryImage, 480)}
                srcSet={getShopifySrcSet(primaryImage, [320, 480, 640, 800])}
                sizes="(min-width: 1280px) 296px, (min-width: 1024px) 23vw, (min-width: 768px) 31vw, 46vw"
                alt={displayTitle}
                width={500}
                height={500}
                loading={loading}
                fetchPriority={fetchPriority}
                decoding={fetchPriority === 'high' ? 'sync' : 'async'}
                className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-105"
              />
              {isHovered && pickedIndex === null && secondaryImage && (
                <img
                  src={getOptimizedShopifyImage(secondaryImage, 480)}
                  srcSet={getShopifySrcSet(secondaryImage, [320, 480, 640])}
                  sizes="(min-width: 1280px) 296px, (min-width: 1024px) 23vw, (min-width: 768px) 31vw, 46vw"
                  alt={`${displayTitle} — alternate view`}
                  width={500}
                  height={500}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-opacity duration-300 ease-out absolute inset-0 opacity-0 group-hover:opacity-100"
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
          <div className="absolute top-3 start-3 z-10">
            <Badge
              variant="warning"
              size="sm"
              className="bg-[#1C1917] text-white border-0 text-xs rounded-none"
            >
              {ui.soldOut}
            </Badge>
          </div>
        )}

        {hasMultipleColors && lacksOwnPhoto(activeVariant, product.featuredImage?.id) && (
          <ColorNotPictured title={activeVariant.title} compact />
        )}

        {/* Quick Add Trigger on Hover / Focus */}
        {onQuickAdd && isAvailable && (
          <div className="absolute bottom-3 end-3 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200 z-10">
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
              className="h-10 w-10 rounded-none bg-[#1C1917] text-white hover:bg-accent-cognac transition-colors border-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        )}
      </Link>

      {/* Product Content Details */}
      <div className="pt-3 pb-1 flex flex-col items-center text-center flex-1 gap-1 w-full">
        <Link
          to={productHref}
          className="block font-serif text-base sm:text-lg font-normal text-text-primary hover:text-accent-cognac transition-colors line-clamp-1 leading-snug text-center w-full"
        >
          {displayTitle}
        </Link>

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

        {/* Accessible Leather Swatch Chips */}
        {hasMultipleColors && (
          <div className="flex items-center justify-center gap-1 pt-0.5 w-full">
            <div className="flex items-center justify-center gap-0.5">
              {variants.slice(0, 5).map((v, idx) => {
                const isSelected = idx === selectedVariantIndex;

                return (
                  <button
                    key={v.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setPickedIndex(idx);
                    }}
                    onMouseEnter={() => setPickedIndex(idx)}
                    title={v.title}
                    aria-label={fill(ui.selectColor, {color: v.title})}
                    className="w-7 h-7 flex items-center justify-center cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-accent-cognac group/swatch"
                  >
                    <LeatherSwatch
                      title={v.title}
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        isSelected
                          ? 'ring-2 ring-offset-1 ring-text-primary scale-105'
                          : 'ring-1 ring-inset ring-black/20 group-hover/swatch:scale-110 opacity-85 group-hover/swatch:opacity-100'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {variants.length > 5 && (
              <span className="text-xs font-mono tabular-nums text-text-muted">
                +{variants.length - 5}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
