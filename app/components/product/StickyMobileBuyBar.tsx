import React from 'react';
import {Image} from '@shopify/hydrogen';
import {Button} from '~/components/ui/Button';
import {formatIDR} from '~/lib/currency';
import {ShoppingBag} from 'lucide-react';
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
}

export function StickyMobileBuyBar({
  product,
  selectedVariant,
  isVisible,
  onAddToCart,
  isLoading = false,
}: StickyMobileBuyBarProps) {
  if (!isVisible) return null;

  const priceAmount = parseFloat(selectedVariant.price.amount);
  const isAvailable = selectedVariant.availableForSale;

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface/95 backdrop-blur-md border-t border-border-subtle p-3 shadow-2xl animate-in slide-in-from-bottom duration-300">
      <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
        {/* Left: Thumbnail & Details */}
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          {product.featuredImage && (
            <div className="w-11 h-11 rounded-lg overflow-hidden border border-border-subtle bg-surface-elevated shrink-0">
              <Image
                data={{
                  url: product.featuredImage.url,
                  altText: product.featuredImage.altText || product.title,
                }}
                sizes="48px"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="min-w-0 flex-1">
            <h4 className="text-xs font-semibold text-text-primary truncate">
              {product.title}
            </h4>
            <div className="flex items-center gap-1.5 text-xs">
              <span className="font-bold text-accent-cognac">
                {formatIDR(priceAmount)}
              </span>
              <span className="text-[10px] text-text-tertiary truncate">
                • {selectedVariant.title}
              </span>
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
          className="rounded-full px-4 h-10 shrink-0 bg-accent-cognac text-white font-semibold text-xs shadow-md"
        >
          <ShoppingBag className="w-3.5 h-3.5 mr-1.5" />
          <span>{isAvailable ? 'Beli Sekarang' : 'Habis'}</span>
        </Button>
      </div>
    </div>
  );
}
