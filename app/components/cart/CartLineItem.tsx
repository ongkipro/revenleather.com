import React from 'react';
import {Image} from '@shopify/hydrogen';
import {Minus, Plus, Trash2, Sparkles} from 'lucide-react';
import {formatIDR} from '~/lib/currency';
import type {CartApiQueryFragment} from 'storefrontapi.generated';

type CartLine = NonNullable<CartApiQueryFragment['lines']>['nodes'][number];

interface CartLineItemProps {
  line: CartLine;
  onUpdateQuantity: (lineId: string, quantity: number) => void;
  onRemove: (lineId: string) => void;
  isUpdating?: boolean;
}

export function CartLineItem({
  line,
  onUpdateQuantity,
  onRemove,
  isUpdating = false,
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
    <div className="flex gap-3 sm:gap-4 py-4 border-b border-border-subtle group">
      {/* 3:4 Aspect Ratio Thumbnail */}
      <div className="w-20 h-24 rounded-xl overflow-hidden bg-surface-elevated border border-border-subtle shrink-0">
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
          <div className="w-full h-full flex items-center justify-center bg-surface-elevated text-text-tertiary text-xs">
            RL
          </div>
        )}
      </div>

      {/* Details & Controls */}
      <div className="flex-1 flex flex-col justify-between min-w-0">
        <div>
          {/* Title & Remove Button */}
          <div className="flex items-start justify-between gap-2">
            <h4 className="text-xs sm:text-sm font-semibold text-text-primary line-clamp-1">
              {product.title}
            </h4>
            <button
              type="button"
              disabled={isUpdating}
              onClick={() => onRemove(line.id)}
              className="text-text-tertiary hover:text-red-500 p-1 transition-colors cursor-pointer disabled:opacity-40"
              aria-label={`Hapus ${product.title}`}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Variant title */}
          {merchandise.title && merchandise.title !== 'Default Title' && (
            <p className="text-[11px] text-text-tertiary mt-0.5">
              Warna: {merchandise.title}
            </p>
          )}

          {/* Laser Engraving Attribute Pill */}
          {engravingAttr?.value && (
            <div className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-accent-cognac/10 border border-accent-cognac/20 text-[10px] text-accent-cognac font-mono">
              <Sparkles className="w-3 h-3 shrink-0" />
              <span>Grafir: {engravingAttr.value}</span>
            </div>
          )}
        </div>

        {/* Stepper & Line Price */}
        <div className="flex items-center justify-between mt-3">
          {/* Quantity Stepper */}
          <div className="flex items-center border border-border-strong rounded-full bg-surface">
            <button
              type="button"
              disabled={isUpdating || line.quantity <= 1}
              onClick={() => onUpdateQuantity(line.id, line.quantity - 1)}
              className="w-7 h-7 flex items-center justify-center text-text-secondary hover:text-text-primary disabled:opacity-30 cursor-pointer"
              aria-label="Kurangi jumlah"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="w-8 text-center text-xs font-semibold font-mono text-text-primary">
              {line.quantity}
            </span>
            <button
              type="button"
              disabled={isUpdating}
              onClick={() => onUpdateQuantity(line.id, line.quantity + 1)}
              className="w-7 h-7 flex items-center justify-center text-text-secondary hover:text-text-primary disabled:opacity-30 cursor-pointer"
              aria-label="Tambah jumlah"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>

          {/* Line Total Price */}
          <span className="text-xs sm:text-sm font-bold text-text-primary">
            {formatIDR(priceAmount)}
          </span>
        </div>
      </div>
    </div>
  );
}
