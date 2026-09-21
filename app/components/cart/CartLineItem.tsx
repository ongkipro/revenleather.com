import React from 'react';
import {Image} from '@shopify/hydrogen';
import {Minus, Plus, Trash2} from 'lucide-react';
import {formatIDR} from '~/lib/currency';
import type {CartApiQueryFragment} from 'storefrontapi.generated';

type CartLine = NonNullable<CartApiQueryFragment['lines']>['nodes'][number];

interface CartLineItemProps {
  line: CartLine;
  onUpdateQuantity: (lineId: string, quantity: number) => void;
  onRemove: (lineId: string) => void;
  isUpdating?: boolean;
  isDark?: boolean;
}

export function CartLineItem({
  line,
  onUpdateQuantity,
  onRemove,
  isUpdating = false,
  isDark = false,
}: CartLineItemProps) {
  const merchandise = line.merchandise;
  if (!merchandise || !('product' in merchandise)) return null;

  const product = merchandise.product;
  const image = merchandise.image || null;
  const priceAmount = parseFloat(line.cost.totalAmount.amount);

  // Check for laser engraving attribute
  const engravingAttr = line.attributes?.find(
    (attr) => attr.key === '_grafir_nama',
  );

  return (
    <div className={`flex gap-3 sm:gap-4 py-4 group transition-colors ${isDark ? 'border-b border-white/10' : 'border-b border-border-subtle'}`}>
      {/* 3:4 Aspect Ratio Thumbnail */}
      <div className={`w-20 h-24 rounded-xl overflow-hidden shrink-0 border ${
        isDark ? 'bg-white/5 border-white/10' : 'bg-surface-elevated border-border-subtle'
      }`}>
        {image ? (
          <Image
            data={{
              url: image.url,
              altText: image.altText || product.title,
            }}
            sizes="90px"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className={`w-full h-full flex items-center justify-center text-xs ${isDark ? 'text-neutral-500' : 'text-text-tertiary'}`}>
            RL
          </div>
        )}
      </div>

      {/* Details & Controls */}
      <div className="flex-1 flex flex-col justify-between min-w-0">
        <div>
          {/* Title & Remove Button */}
          <div className="flex items-start justify-between gap-2">
            <h4 className={`text-xs sm:text-sm font-semibold line-clamp-1 ${isDark ? 'text-white' : 'text-text-primary'}`}>
              {product.title}
            </h4>
            <button
              type="button"
              disabled={isUpdating}
              onClick={() => onRemove(line.id)}
              className={`p-1 transition-colors cursor-pointer disabled:opacity-40 ${
                isDark ? 'text-neutral-400 hover:text-red-400' : 'text-text-tertiary hover:text-red-500'
              }`}
              aria-label={`Hapus ${product.title}`}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Variant title */}
          {merchandise.title && merchandise.title !== 'Default Title' && (
            <p className={`text-[11px] mt-0.5 ${isDark ? 'text-neutral-400' : 'text-text-tertiary'}`}>
              Warna: {merchandise.title}
            </p>
          )}

          {/* Laser Engraving Attribute Pill */}
          {engravingAttr?.value && (
            <div className={`mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono border ${
              isDark
                ? 'bg-[#C29B4A]/15 border-[#C29B4A]/30 text-[#E5BA82]'
                : 'bg-accent-cognac/10 border-accent-cognac/20 text-accent-cognac'
            }`}>
              <span>Grafir: {engravingAttr.value}</span>
            </div>
          )}
        </div>

        {/* Stepper & Line Price */}
        <div className="flex items-center justify-between mt-3">
          {/* Quantity Stepper */}
          <div className={`flex items-center rounded-full border ${
            isDark ? 'border-white/20 bg-white/5' : 'border-border-strong bg-surface'
          }`}>
            <button
              type="button"
              disabled={isUpdating || line.quantity <= 1}
              onClick={() => onUpdateQuantity(line.id, line.quantity - 1)}
              className={`w-7 h-7 flex items-center justify-center disabled:opacity-30 cursor-pointer ${
                isDark ? 'text-neutral-400 hover:text-white' : 'text-text-secondary hover:text-text-primary'
              }`}
              aria-label="Kurangi jumlah"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className={`w-8 text-center text-xs font-semibold font-mono ${isDark ? 'text-white' : 'text-text-primary'}`}>
              {line.quantity}
            </span>
            <button
              type="button"
              disabled={isUpdating}
              onClick={() => onUpdateQuantity(line.id, line.quantity + 1)}
              className={`w-7 h-7 flex items-center justify-center disabled:opacity-30 cursor-pointer ${
                isDark ? 'text-neutral-400 hover:text-white' : 'text-text-secondary hover:text-text-primary'
              }`}
              aria-label="Tambah jumlah"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>

          {/* Line Total Price */}
          <span className={`text-xs sm:text-sm font-bold font-mono ${isDark ? 'text-white' : 'text-text-primary'}`}>
            {formatIDR(priceAmount)}
          </span>
        </div>
      </div>
    </div>
  );
}
