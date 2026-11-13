import React from 'react';
import {Button} from '~/components/ui/Button';
import {formatMoney} from '~/lib/currency';
import {getOptimizedShopifyImage} from '~/lib/images';
import {getTranslations} from '~/lib/translations';
import {resolveLeatherColorHex} from '~/lib/colors';
import type {LanguageCode} from '~/lib/i18n';
import type {ProductCardFragment} from 'storefrontapi.generated';

type VariantNode = NonNullable<ProductCardFragment['variants']>['nodes'][number];

interface StickyMobileBuyBarProps {
  product: {
    title: string;
    featuredImage?: {
      url: string;
      altText?: string | null;
    } | null;
  };
  selectedVariant: VariantNode;
  isVisible: boolean;
  onAddToCart: () => void;
  isLoading?: boolean;
  language?: LanguageCode;
}

export function StickyMobileBuyBar({
  product,
  selectedVariant,
  isVisible,
  onAddToCart,
  isLoading = false,
  language = 'EN',
}: StickyMobileBuyBarProps) {
  if (!isVisible) return null;
  const t = getTranslations(language).product;

  const priceAmount = parseFloat(selectedVariant.price.amount);
  const currencyCode = selectedVariant.price.currencyCode || 'USD';
  const isAvailable = selectedVariant.availableForSale;
  const displayTitle = product.title.replace(/^Reven\s+/i, '');
  const hasRealVariant =
    Boolean(selectedVariant.title) &&
    !selectedVariant.title.toLowerCase().includes('default');
  const swatchHex = resolveLeatherColorHex(selectedVariant.title);

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-canvas border-t border-border-strong px-4 py-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom,0px))] shadow-[0_-4px_16px_rgba(26,22,20,0.06)] select-none">
      <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          {product.featuredImage && (
            <div className="hidden sm:block w-10 h-10 rounded-none overflow-hidden border border-border-strong bg-surface shrink-0">
              <img
                src={getOptimizedShopifyImage(product.featuredImage.url, 120)}
                alt={product.featuredImage.altText || displayTitle}
                width={40}
                height={40}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="min-w-0 flex-1">
            <span className="block text-xs font-serif text-text-primary truncate">
              {displayTitle}
            </span>
            <div className="flex items-center gap-1.5 text-xs min-w-0 mt-0.5">
              <span className="font-sans tabular-nums font-semibold text-accent-cognac whitespace-nowrap shrink-0">
                {formatMoney(priceAmount, currencyCode)}
              </span>
              {hasRealVariant && (
                <span className="inline-flex items-center gap-1.5 text-xs font-sans text-text-muted min-w-0 truncate">
                  <span aria-hidden="true" className="text-border-strong shrink-0">
                    •
                  </span>
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 shrink-0 ring-1 ring-inset ring-black/15"
                    style={{backgroundColor: swatchHex}}
                  />
                  <span className="truncate">{selectedVariant.title}</span>
                </span>
              )}
            </div>
          </div>
        </div>

        <Button
          type="button"
          disabled={!isAvailable}
          isLoading={isLoading}
          onClick={onAddToCart}
          variant="primary"
          size="sm"
          className="rounded-none px-4 h-11 shrink-0 bg-[#1A1614] hover:bg-accent-cognac text-white font-sans font-medium tracking-[0.08em] text-xs uppercase transition-colors"
        >
          <span>
            {isAvailable
              ? isLoading
                ? t.addingToBag
                : t.addToBag
              : t.soldOut}
          </span>
        </Button>
      </div>
    </div>
  );
}
