import React from 'react';
import {Minus, Plus, Trash2, X} from 'lucide-react';
import {Link} from '~/components/ui/LocaleLink';
import {LeatherSwatch} from '~/components/product/LeatherSwatch';
import {formatMoney} from '~/lib/currency';
import {getOptimizedShopifyImage} from '~/lib/images';
import type {CartApiQueryFragment} from 'storefrontapi.generated';
import {useStorefrontTranslations} from '~/lib/translations';

type CartLine = NonNullable<CartApiQueryFragment['lines']>['nodes'][number];

interface CartLineItemProps {
  line: CartLine;
  /** The paid add-on nested under this piece. */
  engraving?: CartLine;
  onUpdateQuantity: (lineId: string, quantity: number) => void;
  onRemove: (lineId: string) => void;
  onClose?: () => void;
  isUpdating?: boolean;
}

export function CartLineItem({
  line,
  engraving,
  onUpdateQuantity,
  onRemove,
  onClose,
  isUpdating = false,
}: CartLineItemProps) {
  const t = useStorefrontTranslations().cart;
  const merchandise = line.merchandise;
  if (!merchandise || !('product' in merchandise)) return null;

  const product = merchandise.product;
  const image = merchandise.image || null;
  const priceAmount = parseFloat(line.cost.totalAmount.amount);
  const currencyCode = line.cost.totalAmount.currencyCode || 'USD';

  const engravingAttr = line.attributes?.find(
    (attr) => attr.key === '_grafir_nama' || attr.key === 'engraving',
  );
  const isFreeEngraving = line.attributes?.some((attr) => attr.key === '_grafir' && attr.value === 'Gratis');
  const hasGift = line.attributes?.some((attr) => attr.key === '_bonus');
  const sanitizedTitle = (product.title || '').replace(/^Reven\s+/i, '');
  const variantShortId = merchandise.id?.split('/').pop();
  const productPath = `/products/${product.handle}${
    variantShortId ? `?variant=${variantShortId}` : ''
  }`;

  return (
    <div className="flex gap-3.5 sm:gap-4 py-3.5 group">
      {/* 1:1 Studio Thumbnail Linked to Product */}
      <Link
        to={productPath}
        onClick={onClose}
        className="w-20 h-20 rounded-none overflow-hidden shrink-0 bg-surface border border-border-subtle hover:border-border-strong transition-colors"
      >
        {image ? (
          <img
            src={getOptimizedShopifyImage(image.url, 160)}
            alt={image.altText || sanitizedTitle}
            width={80}
            height={80}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs font-serif text-text-muted">
            RL
          </div>
        )}
      </Link>

      {/* Details & Controls */}
      <div className="flex-1 flex flex-col justify-between min-w-0">
        <div>
          <div className="flex items-start justify-between gap-2">
            <Link
              to={productPath}
              onClick={onClose}
              className="text-sm font-serif font-medium text-text-primary hover:text-accent-cognac transition-colors line-clamp-1"
            >
              {sanitizedTitle}
            </Link>
            <button
              type="button"
              disabled={isUpdating}
              onClick={() => onRemove(line.id)}
              className="-me-1.5 -mt-1.5 w-9 h-9 flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40 text-text-muted hover:text-status-error shrink-0"
              aria-label={`${t.removeItem} ${sanitizedTitle}`}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          {merchandise.title && merchandise.title !== 'Default Title' && (
            <span className="flex items-center gap-1.5 text-xs font-sans text-text-muted mt-0.5">
              <LeatherSwatch
                title={merchandise.title}
                className="w-3 h-3 ring-1 ring-inset ring-black/20"
              />
              <span>
                {t.variant}: {merchandise.title}
              </span>
            </span>
          )}

          {engravingAttr?.value && (
            <div className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-none text-xs font-sans font-medium bg-accent-cognac/10 text-accent-cognac">
              <span>
                {t.engraving}:{' '}
                <strong className="font-mono">{engravingAttr.value}</strong>
                {/* Bags filled before engraving had a fee keep it free. */}
                {engraving
                  ? ` · ${formatMoney(engraving.cost.totalAmount.amount, currencyCode)}`
                  : isFreeEngraving && ` · ${t.engravingFree}`}
              </span>
              {engraving && (
                <button
                  type="button"
                  disabled={isUpdating}
                  onClick={() => onRemove(engraving.id)}
                  aria-label={t.removeEngraving}
                  className="-my-2 -me-2 w-9 h-9 flex items-center justify-center cursor-pointer disabled:opacity-40 hover:text-status-error transition-colors"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          )}

          {hasGift && (
            <span className="block mt-1 text-xs font-sans font-medium text-accent-cognac">
              + {t.giftIncluded}
            </span>
          )}
        </div>

        {/* Stepper & Line Price */}
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center rounded-none border border-border-strong bg-white">
            <button
              type="button"
              disabled={isUpdating || line.quantity <= 1}
              onClick={() => onUpdateQuantity(line.id, line.quantity - 1)}
              className="w-9 h-9 flex items-center justify-center disabled:opacity-30 cursor-pointer text-text-secondary hover:text-text-primary hover:bg-surface transition-colors"
              aria-label={t.decreaseQty}
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-8 text-center text-xs font-semibold font-mono tabular-nums text-text-primary">
              <span aria-live="polite">{line.quantity}</span>
            </span>
            <button
              type="button"
              disabled={isUpdating}
              onClick={() => onUpdateQuantity(line.id, line.quantity + 1)}
              className="w-9 h-9 flex items-center justify-center disabled:opacity-30 cursor-pointer text-text-secondary hover:text-text-primary hover:bg-surface transition-colors"
              aria-label={t.increaseQty}
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <span className="text-sm font-bold font-sans tabular-nums text-text-primary">
            {formatMoney(priceAmount, currencyCode)}
          </span>
        </div>
      </div>
    </div>
  );
}
