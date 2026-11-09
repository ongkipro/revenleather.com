import React from 'react';
import {Check} from 'lucide-react';
import type {ProductCardFragment} from 'storefrontapi.generated';
import {useUi} from '~/lib/ui-strings';

type VariantNode = NonNullable<ProductCardFragment['variants']>['nodes'][number];

interface VariantSelectorProps {
  variants: VariantNode[];
  selectedVariant: VariantNode;
  onSelectVariant: (variant: VariantNode) => void;
  labels?: {select: string; inStock: string; soldOut: string};
}

const COLOR_MAP: Record<string, {hex: string}> = {
  black: {hex: '#1C1917'},
  hitam: {hex: '#1C1917'},
  brown: {hex: '#582F0E'},
  cokelat: {hex: '#582F0E'},
  coklat: {hex: '#582F0E'},
  tan: {hex: '#A35D2E'},
  walnut: {hex: '#3B2314'},
  woxy: {hex: '#4A2810'},
  navy: {hex: '#1E293B'},
  green: {hex: '#14532D'},
  hijau: {hex: '#14532D'},
};

export function VariantSelector({
  variants,
  selectedVariant,
  onSelectVariant,
  labels = {select: 'Select Option', inStock: 'In Stock (Ready to Dispatch from Atelier)', soldOut: 'Currently Out of Stock'},
}: VariantSelectorProps) {
  const ui = useUi();
  const hasMultipleVariants =
    variants.length > 1 &&
    !variants.every((v) => v.title.toLowerCase().includes('default'));

  const getColorMeta = (title: string) => {
    const lower = title.toLowerCase();
    for (const [key, meta] of Object.entries(COLOR_MAP)) {
      if (lower.includes(key)) return meta;
    }
    return {hex: '#78716C'};
  };

  return (
    <div className={hasMultipleVariants ? 'space-y-3 my-4' : 'my-2.5'}>
      {/* Variant Selection */}
      {hasMultipleVariants && (
        <div>
          <div className="flex items-baseline gap-2 text-xs mb-2.5 select-none">
            <span className="text-neutral-600 font-mono uppercase tracking-[0.2em] text-[11px]">
              {labels.select}:
            </span>
            <span className="font-serif text-sm font-medium text-text-primary tracking-tight">
              {selectedVariant.title}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {variants.map((v) => {
              const isSelected = v.id === selectedVariant.id;
              const isAvailable = v.availableForSale;
              const colorMeta = getColorMeta(v.title);

              return (
                <button
                  key={v.id}
                  type="button"
                  disabled={!isAvailable}
                  onClick={() => onSelectVariant(v)}
                  className={`group relative h-9 px-3.5 rounded-none text-xs font-mono uppercase tracking-wider transition-all duration-150 cursor-pointer select-none flex items-center gap-2.5 border ${
                    isSelected
                      ? 'bg-neutral-900 border-neutral-900 text-white shadow-xs'
                      : 'bg-white border-neutral-300 text-neutral-800 hover:border-neutral-900 hover:text-neutral-900 hover:bg-neutral-50'
                  } disabled:opacity-35 disabled:cursor-not-allowed`}
                >
                  {/* Square Leather Swatch Chip */}
                  <span
                    className="w-3.5 h-3.5 rounded-none shrink-0 ring-1 ring-inset ring-black/15 flex items-center justify-center transition-transform group-hover:scale-105"
                    style={{backgroundColor: colorMeta.hex}}
                  >
                    {isSelected && (
                      <Check className="w-2.5 h-2.5 text-white stroke-[3.5]" />
                    )}
                  </span>

                  <span>{v.title}</span>

                  {!isAvailable && (
                    <span className="text-[10px] text-red-500 font-normal">
                      ({ui.soldOut})
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Workshop Availability Status */}
      <div className="flex items-center gap-2 pt-1 select-none">
        {selectedVariant.availableForSale ? (
          <div className="inline-flex items-center gap-2 text-xs font-mono text-neutral-600">
            <span className="w-1.5 h-1.5 rotate-45 bg-[#285437] shrink-0" />
            <span>{labels.inStock}</span>
          </div>
        ) : (
          <div className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400">
            <span className="w-1.5 h-1.5 rotate-45 bg-neutral-300 shrink-0" />
            <span>{labels.soldOut}</span>
          </div>
        )}
      </div>
    </div>
  );
}
