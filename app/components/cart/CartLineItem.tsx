import React from 'react';
import {Minus, Plus, Trash2} from 'lucide-react';
import {formatIDR} from '~/lib/currency';
import {getOptimizedShopifyImage} from '~/lib/images';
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
    <div className="flex gap-3 sm:gap-4 py-3 group transition-colors">
      {/* 3:4 Aspect Ratio Thumbnail (Frameless) */}
      <div className={`w-20 h-24 rounded-none overflow-hidden shrink-0 ${
        isDark ? 'bg-white/5' : 'bg-black/[0.03]'
      }`}>
        {image ? (
          <img
            src={getOptimizedShopifyImage(image.url, 160)}
            alt={image.altText || product.title}
            width={80}
            height={96}
            loading="lazy"
            decoding="async"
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

          {/* Laser Engraving Attribute Pill (Frameless) */}
          {engravingAttr?.value && (
            <div className={`mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-none text-[10px] font-mono ${
              isDark
                ? 'bg-[#C29B4A]/15 text-[#E5BA82]'
                : 'bg-accent-cognac/10 text-accent-cognac'
            }`}>
              <span>Grafir: {engravingAttr.value}</span>
            </div>
          )}
        </div>

        {/* Stepper & Line Price */}
        <div className="flex items-center justify-between mt-3">
          {/* Quantity Stepper (Frameless Capsule) */}
          <div className={`flex items-center rounded-none border ${
            isDark ? 'bg-white/10 border-white/10' : 'bg-black/[0.04] border-black/10'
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
