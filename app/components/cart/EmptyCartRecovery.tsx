import React from 'react';
import {Plus} from 'lucide-react';
import {Link} from '~/components/ui/LocaleLink';
import {AtelierBagIcon} from '~/components/ui/AtelierBagIcon';
import {Button} from '~/components/ui/Button';
import {formatMoney} from '~/lib/currency';
import {useStorefrontTranslations} from '~/lib/translations';

interface QuickAddItem {
  title: string;
  category: string;
  price: number;
  handle: string;
  variantId: string;
}

interface EmptyCartRecoveryProps {
  onQuickAdd: (item: QuickAddItem) => void;
  onClose?: () => void;
  isAdding?: boolean;
  currencyCode?: string;
  recommendedProducts?: any[];
}

export function EmptyCartRecovery({
  onQuickAdd,
  onClose,
  isAdding = false,
  currencyCode = 'USD',
  recommendedProducts,
}: EmptyCartRecoveryProps) {
  const t = useStorefrontTranslations().cart;
  const displayItems: QuickAddItem[] = React.useMemo(() => {
    if (recommendedProducts && recommendedProducts.length > 0) {
      return recommendedProducts.slice(0, 3).map((p: any) => ({
        title: (p.title || '').replace(/^Reven\s+/i, ''),
        category: p.productType || 'Handcrafted Leather',
        price: parseFloat(p.priceRange?.minVariantPrice?.amount || '0'),
        handle: p.handle,
        variantId: p.variants?.nodes?.[0]?.id || '',
      }));
    }
    return [];
  }, [recommendedProducts]);

  return (
    <div className="py-6 px-2 text-center">
      <div className="w-16 h-16 rounded-none flex items-center justify-center mx-auto mb-4 border border-border-subtle bg-surface text-accent-cognac">
        <AtelierBagIcon className="w-7 h-7" />
      </div>

      <h3 className="font-serif text-xl font-normal mb-1.5 text-text-primary">
        {t.emptyBagTitle}
      </h3>
      <p className="text-base max-w-xs mx-auto mb-6 text-text-secondary leading-relaxed">
        {t.emptyDrawerBody}
      </p>

      {displayItems.length > 0 && (
        <div className="text-start space-y-2.5 pt-2">
          <div className="text-xs font-sans font-semibold uppercase tracking-[0.14em] mb-2 text-text-muted">
            <span>{t.quickAddLabel}</span>
          </div>

          {displayItems.map((item) => (
            <div
              key={item.handle}
              className="flex items-center justify-between gap-3 p-3 rounded-none border border-border-subtle bg-white hover:border-border-strong transition-colors"
            >
              <div className="min-w-0 flex-1">
                <span className="text-xs font-sans uppercase tracking-[0.1em] font-medium block text-accent-cognac truncate">
                  {item.category}
                </span>
                <Link
                  to={`/products/${item.handle}`}
                  onClick={onClose}
                  className="block text-sm font-serif font-normal text-text-primary hover:text-accent-cognac transition-colors truncate"
                >
                  {item.title}
                </Link>
                <span className="text-xs font-semibold font-sans tabular-nums text-text-primary">
                  {formatMoney(item.price, currencyCode)}
                </span>
              </div>

              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={isAdding || !item.variantId}
                onClick={() => onQuickAdd(item)}
                className="rounded-none px-3 min-h-9 text-xs font-sans font-medium uppercase tracking-[0.08em] shrink-0 cursor-pointer border border-border-strong bg-canvas text-text-primary hover:bg-accent-cognac hover:border-accent-cognac hover:text-white transition-colors"
              >
                <Plus className="w-3.5 h-3.5 me-1" />
                <span>{t.add}</span>
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
