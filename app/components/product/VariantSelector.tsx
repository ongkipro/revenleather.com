import React from 'react';
import {Check} from 'lucide-react';
import type {ProductCardFragment} from 'storefrontapi.generated';

type VariantNode = NonNullable<ProductCardFragment['variants']>['nodes'][number];

interface VariantSelectorProps {
  variants: VariantNode[];
  selectedVariant: VariantNode;
  onSelectVariant: (variant: VariantNode) => void;
}

const COLOR_MAP: Record<string, {hex: string}> = {
  black: {hex: '#1C1917'},
  hitam: {hex: '#1C1917'},
  brown: {hex: '#582F0E'},
  cokelat: {hex: '#582F0E'},
  coklat: {hex: '#582F0E'},
  tan: {hex: '#A35D2E'},
  walnut: {hex: '#3B2314'},
  navy: {hex: '#1E293B'},
  green: {hex: '#14532D'},
  hijau: {hex: '#14532D'},
};

export function VariantSelector({
  variants,
  selectedVariant,
  onSelectVariant,
}: VariantSelectorProps) {
  const hasMultipleVariants = variants.length > 1;

  const getColorMeta = (title: string) => {
    const lower = title.toLowerCase();
    for (const [key, meta] of Object.entries(COLOR_MAP)) {
      if (lower.includes(key)) return meta;
    }
    return {hex: '#78716C'};
  };

  return (
    <div className="space-y-3.5 my-5">
      {/* Variant Selection (Warna Kulit) - Clean Minimal Without Clunky Duplication */}
      {hasMultipleVariants && (
        <div>
          <div className="flex items-center gap-2 text-xs mb-2.5">
            <span className="text-neutral-500 font-mono uppercase tracking-wider text-[11px]">
              Pilihan Warna:
            </span>
            <span className="font-semibold text-accent-cognac">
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
                  className={`group relative flex items-center gap-2.5 px-4 py-2 rounded-full text-xs font-medium transition-all duration-150 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed select-none ${
                    isSelected
                      ? 'bg-text-primary text-white shadow-xs'
                      : 'bg-neutral-50 border border-neutral-200/80 text-text-secondary hover:text-text-primary hover:bg-neutral-100'
                  }`}
                >
                  {/* Swatch Color Dot */}
                  <span
                    className="w-3 h-3 rounded-full shrink-0 flex items-center justify-center transition-transform group-hover:scale-110 shadow-2xs"
                    style={{
                      backgroundColor: colorMeta.hex,
                    }}
                  >
                    {isSelected && (
                      <Check className="w-2 h-2 text-white stroke-[3]" />
                    )}
                  </span>

                  <span>{v.title}</span>

                  {!isAvailable && (
                    <span className="text-[10px] text-red-500 font-normal ml-1">
                      (Habis)
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Real-time Inventory Status */}
      <div className="flex items-center gap-2 text-xs">
        {selectedVariant.availableForSale ? (
          <span className="inline-flex items-center gap-1.5 text-xs text-emerald-800 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>Tersedia • Siap Kirim dari Workshop</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs text-neutral-500 font-medium">
            <span className="w-2 h-2 rounded-full bg-neutral-400" />
            <span>Stok Habis Sementara</span>
          </span>
        )}
      </div>
    </div>
  );
}
