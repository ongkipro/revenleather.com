import React from 'react';
import {Button} from '~/components/ui/Button';
import {formatMoney} from '~/lib/currency';
import {getOptimizedShopifyImage} from '~/lib/images';
import {ShoppingBag} from 'lucide-react';
import {getTranslations} from '~/lib/translations';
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

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF8F5]/98 backdrop-blur-md border-t border-[#DCD5C8] p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] shadow-[0_-4px_20px_rgba(0,0,0,0.06)] animate-in slide-in-from-bottom duration-300 select-none">
      <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
        {/* Left: Thumbnail & Details */}
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          {product.featuredImage && (
            <div className="w-11 h-11 rounded-none overflow-hidden border border-[#DCD5C8] bg-[#EFECE6] shrink-0">
              <img
                src={getOptimizedShopifyImage(product.featuredImage.url, 120)}
                alt={product.featuredImage.altText || displayTitle}
                width={44}
                height={44}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="min-w-0 flex-1">
            <p className="text-xs font-serif font-normal text-[#1A1614] truncate">
              {displayTitle}
            </p>
            <div className="flex items-center gap-1.5 text-xs">
              <span className="font-mono font-semibold text-[#8F4820]">
                {formatMoney(priceAmount, currencyCode)}
              </span>
              {selectedVariant.title &&
                !selectedVariant.title.toLowerCase().includes('default') && (
                  <span className="text-[10px] font-mono text-[#78716C] truncate">
                    • {selectedVariant.title}
                  </span>
                )}
            </div>
          </div>
        </div>

        {/* Right: Buy Button */}
        <Button
          type="button"
          disabled={!isAvailable}
          isLoading={isLoading}
          onClick={onAddToCart}
          variant="primary"
          size="sm"
          className="rounded-none px-5 h-11 shrink-0 bg-[#1A1614] hover:bg-[#8F4820] text-white font-mono tracking-[0.2em] text-[11px] uppercase transition-colors shadow-xs active:scale-[0.98]"
        >
          <ShoppingBag className="w-3.5 h-3.5 mr-1.5 text-[#C29B4A]" />
          <span>{isAvailable ? (isLoading ? t.addingToBag : t.addToBag) : t.soldOut}</span>
        </Button>
      </div>
    </div>
  );
}
