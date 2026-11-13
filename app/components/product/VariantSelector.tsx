import React from 'react';
import {Check} from 'lucide-react';
import type {ProductCardFragment} from 'storefrontapi.generated';
import {useUi} from '~/lib/ui-strings';
import {resolveLeatherColorHex} from '~/lib/colors';

type VariantNode = NonNullable<ProductCardFragment['variants']>['nodes'][number];

interface VariantSelectorProps {
  variants: VariantNode[];
  selectedVariant: VariantNode;
  onSelectVariant: (variant: VariantNode) => void;
  labels?: {select: string; inStock: string; soldOut: string};
}

export function VariantSelector({
  variants,
  selectedVariant,
  onSelectVariant,
  labels = {
    select: 'Select Option',
    inStock: 'In Stock (Ready to Dispatch from Atelier)',
    soldOut: 'Currently Out of Stock',
  },
}: VariantSelectorProps) {
  const ui = useUi();
  const hasMultipleVariants =
    variants.length > 1 &&
    !variants.every((v) => v.title.toLowerCase().includes('default'));

  return (
    <div className={hasMultipleVariants ? 'space-y-3 my-4' : 'my-2.5'}>
      {hasMultipleVariants && (
        <div>
          <div className="flex items-baseline gap-2 text-xs mb-2.5 select-none">
            <span className="text-text-muted font-sans font-medium uppercase tracking-[0.14em] text-xs">
              {labels.select}:
            </span>
            <span className="font-serif text-base font-medium text-text-primary">
              {selectedVariant.title}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {variants.map((v) => {
              const isSelected = v.id === selectedVariant.id;
              const isAvailable = v.availableForSale;
              const swatchHex = resolveLeatherColorHex(v.title);

              return (
                <button
                  key={v.id}
                  type="button"
                  disabled={!isAvailable}
                  onClick={() => onSelectVariant(v)}
                  aria-pressed={isSelected}
                  className={`group relative min-h-11 px-3.5 rounded-none text-xs font-sans tracking-[0.06em] transition-colors duration-150 cursor-pointer select-none flex items-center gap-2.5 ${
                    isSelected
                      ? 'bg-white border-2 border-[#1A1614] text-text-primary font-semibold'
                      : 'bg-canvas border border-border-strong text-text-secondary font-medium hover:border-[#1A1614] hover:text-text-primary'
                  } disabled:opacity-40 disabled:cursor-not-allowed`}
                >
                  <span
                    className="w-4 h-4 rounded-none shrink-0 ring-1 ring-inset ring-black/20 flex items-center justify-center"
                    style={{backgroundColor: swatchHex}}
                  >
                    {isSelected && (
                      <Check className="w-2.5 h-2.5 text-white stroke-[3]" />
                    )}
                  </span>

                  <span>{v.title}</span>

                  {!isAvailable && (
                    <span className="text-xs text-status-error font-normal">
                      ({ui.soldOut})
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex items-center gap-2 pt-1 select-none">
        {selectedVariant.availableForSale ? (
          <div className="inline-flex items-center gap-2 text-xs font-sans text-text-secondary">
            <span className="w-1.5 h-1.5 rotate-45 bg-status-success shrink-0" />
            <span>{labels.inStock}</span>
          </div>
        ) : (
          <div className="inline-flex items-center gap-2 text-xs font-sans text-text-muted">
            <span className="w-1.5 h-1.5 rotate-45 bg-border-strong shrink-0" />
            <span>{labels.soldOut}</span>
          </div>
        )}
      </div>
    </div>
  );
}
