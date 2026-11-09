import React from 'react';
import {Plus} from 'lucide-react';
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
  isAdding?: boolean;
  isDark?: boolean;
  currencyCode?: string;
  recommendedProducts?: any[];
}

export function EmptyCartRecovery({
  onQuickAdd,
  isAdding = false,
  isDark = false,
  currencyCode = 'USD',
  recommendedProducts,
}: EmptyCartRecoveryProps) {
  const t = useStorefrontTranslations().cart;
  const displayItems: QuickAddItem[] = React.useMemo(() => {
    if (recommendedProducts && recommendedProducts.length > 0) {
      return recommendedProducts.slice(0, 3).map((p: any) => ({
        title: (p.title || '').replace(/^Reven\s+/i, ''),
        category: p.productType || 'Curated Leather Piece',
        price: parseFloat(p.priceRange?.minVariantPrice?.amount || '0'),
        handle: p.handle,
        variantId: p.variants?.nodes?.[0]?.id || '',
      }));
    }
    return [];
  }, [recommendedProducts]);

  return (
    <div className="py-6 px-2 text-center">
      {/* Empty State Hero */}
      <div
        className={`w-16 h-16 rounded-none flex items-center justify-center mx-auto mb-4 border ${
          isDark
            ? 'bg-white/5 border-white/10 text-[#C29B4A]'
            : 'bg-black/[0.04] border-black/10 text-accent-cognac'
        }`}
      >
        <AtelierBagIcon className="w-7 h-7" />
      </div>

      <h3
        className={`font-serif text-xl font-normal mb-1 ${
          isDark ? 'text-white' : 'text-text-primary'
        }`}
      >
        {t.emptyBagTitle}
      </h3>
      <p
        className={`text-xs max-w-xs mx-auto mb-6 font-light ${
          isDark ? 'text-neutral-400' : 'text-text-tertiary'
        }`}
      >
        {t.emptyDrawerBody}
      </p>

      {/* 3 Quick-Add Accessory Items */}
      <div className="text-left space-y-2.5 pt-2">
        <div
          className={`text-[11px] font-semibold uppercase tracking-wider mb-2 ${
            isDark ? 'text-neutral-400' : 'text-text-tertiary'
          }`}
        >
          <span>{t.quickAddLabel}</span>
        </div>

        {displayItems.map((item) => (
          <div
            key={item.handle}
            className={`flex items-center justify-between p-3 rounded-none border transition-colors ${
              isDark
                ? 'bg-white/[0.04] border-white/10 hover:bg-white/[0.08]'
                : 'bg-black/[0.02] border-neutral-200 hover:bg-black/[0.04]'
            }`}
          >
            <div className="min-w-0 flex-1 pr-2">
              <span
                className={`text-[10px] font-mono uppercase tracking-wider font-medium block ${
                  isDark ? 'text-[#E5BA82]' : 'text-accent-cognac'
                }`}
              >
                {item.category}
              </span>
              <h4
                className={`text-xs font-serif font-normal truncate ${
                  isDark ? 'text-white' : 'text-text-primary'
                }`}
              >
                {item.title}
              </h4>
              <span
                className={`text-xs font-semibold font-mono ${
                  isDark ? 'text-white' : 'text-text-primary'
                }`}
              >
                {formatMoney(item.price, currencyCode)}
              </span>
            </div>

            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={isAdding}
              onClick={() => onQuickAdd(item)}
              className={`rounded-none px-3 py-1 h-8 text-[10px] font-mono uppercase tracking-wider shrink-0 cursor-pointer border shadow-xs ${
                isDark
                  ? 'bg-white/10 border-white/20 text-neutral-200 hover:text-[#0E0C0A] hover:bg-[#C29B4A] hover:border-[#C29B4A]'
                  : 'bg-black/[0.06] border-neutral-300 text-neutral-800 hover:bg-accent-cognac hover:border-accent-cognac hover:text-white'
              }`}
            >
              <Plus className="w-3.5 h-3.5 mr-1" />
              <span>{t.add}</span>
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
