import React from 'react';
import {Plus, ArrowRight} from 'lucide-react';
import {Link} from '~/components/ui/LocaleLink';
import {Button} from '~/components/ui/Button';
import {LeatherSwatch} from '~/components/product/LeatherSwatch';
import {formatMoney} from '~/lib/currency';
import {variantLabel} from '~/lib/colors';
import {getOptimizedShopifyImage} from '~/lib/images';
import {useStorefrontTranslations} from '~/lib/translations';

interface QuickAddItem {
  title: string;
  category: string;
  price: number;
  handle: string;
  variantId: string;
  color: string;
  imageUrl?: string | null;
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
  const storeT = useStorefrontTranslations();
  const t = storeT.cart;
  const displayItems: QuickAddItem[] = React.useMemo(() => {
    if (recommendedProducts && recommendedProducts.length > 0) {
      return recommendedProducts.slice(0, 3).map((p: any) => ({
        title: (p.title || '').replace(/^Reven\s+/i, ''),
        category: p.productType || 'Handcrafted Leather',
        price: parseFloat(p.priceRange?.minVariantPrice?.amount || '0'),
        handle: p.handle,
        variantId: p.variants?.nodes?.[0]?.id || '',
        // The row adds the first variant, so it shows and names that one.
        color: variantLabel(p.variants?.nodes?.[0]?.title),
        imageUrl: p.variants?.nodes?.[0]?.image?.url || p.featuredImage?.url || null,
      }));
    }
    return [];
  }, [recommendedProducts]);

  return (
    <div className="py-6 space-y-6">
      <div className="space-y-3">
        <h3 className="font-serif text-2xl font-normal tracking-[-0.015em] text-text-primary">
          {t.emptyBagTitle}
        </h3>
        <p className="text-sm text-text-secondary leading-relaxed">
          {t.emptyDrawerBody}
        </p>
        <div className="pt-1">
          <Link
            to="/collections/all"
            onClick={onClose}
            className="inline-flex items-center gap-2 min-h-10 px-5 py-2.5 bg-accent-cognac hover:bg-[#733918] text-white text-xs font-sans uppercase tracking-[0.16em] font-medium transition-colors"
          >
            <span>{storeT.home.hero.exploreCta}</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#E5BA82] rtl:-scale-x-100" />
          </Link>
        </div>
      </div>

      {displayItems.length > 0 && (
        <div className="text-start space-y-3">
          <div className="text-xs font-sans font-semibold uppercase tracking-[0.16em] text-accent-cognac">
            <span>{t.quickAddLabel}</span>
          </div>

          <div className="space-y-2.5">
            {displayItems.map((item) => (
              <div
                key={item.handle}
                className="flex items-center justify-between gap-3 p-2.5 bg-surface transition-colors"
              >
                {item.imageUrl && (
                  <Link
                    to={`/products/${item.handle}`}
                    onClick={onClose}
                    className="w-14 h-14 rounded-none overflow-hidden shrink-0 bg-surface border border-border-subtle hover:border-border-strong transition-colors"
                  >
                    <img
                      src={getOptimizedShopifyImage(item.imageUrl, 120)}
                      alt={item.title}
                      width={56}
                      height={56}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </Link>
                )}

                <div className="min-w-0 flex-1">
                  <Link
                    to={`/products/${item.handle}`}
                    onClick={onClose}
                    className="block text-base font-serif font-normal text-text-primary hover:text-accent-cognac transition-colors truncate"
                  >
                    {item.title}
                  </Link>
                  <span className="text-xs font-semibold font-sans tabular-nums text-text-secondary block mt-0.5">
                    {formatMoney(item.price, currencyCode)}
                    {item.color && (
                      <span className="font-normal text-text-muted">
                        {' • '}
                        <LeatherSwatch
                          title={item.color}
                          className="inline-block! align-[-1px] me-1 w-3 h-3 ring-1 ring-inset ring-black/20"
                        />
                        {item.color}
                      </span>
                    )}
                  </span>
                </div>

                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={isAdding || !item.variantId}
                  onClick={() => onQuickAdd(item)}
                  className="rounded-none px-3 min-h-9 text-xs font-sans font-medium uppercase tracking-[0.1em] shrink-0 cursor-pointer border border-border-strong bg-surface text-text-primary hover:bg-accent-cognac hover:border-accent-cognac hover:text-white transition-colors"
                >
                  <Plus className="w-3.5 h-3.5 me-1" />
                  <span>{t.add}</span>
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
