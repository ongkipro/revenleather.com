import React from 'react';
import {useFetcher, useRouteLoaderData, useLocation} from 'react-router';
import {Link} from '~/components/ui/LocaleLink';
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
  DrawerClose,
} from '~/components/ui/Drawer';
import {X, Plus} from 'lucide-react';
import {AtelierBagIcon} from '~/components/ui/AtelierBagIcon';
import {Button} from '~/components/ui/Button';
import {CartLineItem} from './CartLineItem';
import {CartMilestoneBar} from './CartMilestoneBar';
import {OrderNotes} from './OrderNotes';
import {CheckoutButton} from './CheckoutButton';
import {EmptyCartRecovery} from './EmptyCartRecovery';
import {formatMoney} from '~/lib/currency';
import {getOptimizedShopifyImage} from '~/lib/images';
import {getTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';
import type {CartApiQueryFragment} from 'storefrontapi.generated';

interface CartDrawerProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  cart?: CartApiQueryFragment | null;
  onCartChange?: (cart: CartApiQueryFragment) => void;
  recommendedProducts?: any[];
}

export function CartDrawer({
  isOpen,
  onOpenChange,
  cart: propCart,
  onCartChange,
  recommendedProducts: propRecommended,
}: CartDrawerProps) {
  const location = useLocation();
  const isHome = location.pathname === '/' || location.pathname === '';

  const rootData = useRouteLoaderData('root') as {
    cart?: CartApiQueryFragment | null;
    country?: string;
    locale?: {
      language?: LanguageCode;
    };
    localization?: {
      country?: {
        isoCode?: string;
        currency?: {
          isoCode?: string;
          symbol?: string;
        };
      };
    } | null;
    recommendedProducts?: any[];
    spotlightProduct?: any;
  } | undefined;

  const rawLang = rootData?.locale?.language ? String(rootData.locale.language).toUpperCase() : 'EN';
  const currentLanguage: LanguageCode = rawLang === 'ID' ? 'ID' : rawLang === 'AR' ? 'AR' : 'EN';
  const tCart = getTranslations(currentLanguage).cart;

  const fetcher = useFetcher<{cart?: CartApiQueryFragment}>();

  // Optimistic cart state: prefer fetcher response if available, else propCart, else root loader cart
  const cart: CartApiQueryFragment | null =
    fetcher.data?.cart || propCart || rootData?.cart || null;

  // Broadcast cart mutations to global listeners
  React.useEffect(() => {
    if (fetcher.data?.cart) {
      onCartChange?.(fetcher.data.cart);
      if (typeof window !== 'undefined') {
        window.dispatchEvent(
          new CustomEvent('cart-updated', {detail: {cart: fetcher.data.cart}}),
        );
      }
    }
  }, [fetcher.data?.cart]);

  const lines = cart?.lines?.nodes || [];
  const totalQuantity = cart?.totalQuantity || 0;
  const subtotalAmount = cart?.cost?.subtotalAmount?.amount
    ? parseFloat(cart.cost.subtotalAmount.amount)
    : 0;
  const currencyCode =
    cart?.cost?.subtotalAmount?.currencyCode ||
    rootData?.localization?.country?.currency?.isoCode ||
    'USD';
  const checkoutUrl = cart?.checkoutUrl;

  const allRecommendations = propRecommended || rootData?.recommendedProducts || [];
  const cartProductHandles = new Set(
    lines
      .map((line) => ('product' in line.merchandise ? line.merchandise.product.handle : null))
      .filter(Boolean),
  );
  const activeRecommendations = allRecommendations.filter(
    (p: any) => !cartProductHandles.has(p.handle),
  );

  const isMutating = fetcher.state === 'submitting';

  // Handle quantity update
  const handleUpdateQuantity = (lineId: string, quantity: number) => {
    fetcher.submit(
      {
        action: 'LinesUpdate',
        lines: JSON.stringify([{id: lineId, quantity}]),
      },
      {action: '/cart', method: 'POST'},
    );
  };

  // Handle remove line
  const handleRemoveLine = (lineId: string) => {
    fetcher.submit(
      {
        action: 'LinesRemove',
        lineIds: JSON.stringify([lineId]),
      },
      {action: '/cart', method: 'POST'},
    );
  };

  // Handle save order note
  const handleSaveNote = (note: string) => {
    fetcher.submit(
      {
        action: 'UpdateNote',
        note,
      },
      {action: '/cart', method: 'POST'},
    );
  };

  // Handle quick add from empty state
  const handleQuickAdd = (item: {title: string; price: number; handle: string; variantId: string}) => {
    fetcher.submit(
      {
        action: 'LinesAdd',
        lines: JSON.stringify([
          {
            merchandiseId: item.variantId,
            quantity: 1,
          },
        ]),
      },
      {action: '/cart', method: 'POST'},
    );
  };

  // Dynamic Theme
  const theme = isHome
    ? {
        bg: 'bg-[#0E0C0A]/96 backdrop-blur-2xl text-white',
        headerBg: 'bg-[#0E0C0A]/90 shadow-[0_4px_20px_rgba(0,0,0,0.4)]',
        closeBtn:
          'text-neutral-300 hover:text-white bg-white/10 hover:bg-white/15',
        iconWrap: 'bg-[#C29B4A]/15 text-[#C29B4A]',
        title: 'text-white',
        badge: 'bg-white/10 text-[#E5BA82]',
        footerBg: 'bg-[#0E0C0A]/95 shadow-[0_-15px_35px_rgba(0,0,0,0.6)]',
        footerLabel: 'text-neutral-400',
        footerPrice: 'text-white',
        footerNote: 'text-neutral-400',
      }
    : {
        bg: 'bg-[#FAF8F5]/98 backdrop-blur-2xl text-neutral-900',
        headerBg: 'bg-[#FAF8F5]/90 shadow-[0_4px_20px_rgba(0,0,0,0.03)]',
        closeBtn:
          'text-neutral-600 hover:text-neutral-900 bg-black/[0.05] hover:bg-black/[0.08]',
        iconWrap: 'bg-accent-cognac/10 text-accent-cognac',
        title: 'text-neutral-900',
        badge: 'bg-neutral-200/70 text-neutral-700',
        footerBg: 'bg-[#FAF8F5]/95 shadow-[0_-15px_35px_rgba(0,0,0,0.04)]',
        footerLabel: 'text-neutral-600',
        footerPrice: 'text-neutral-900',
        footerNote: 'text-neutral-500',
      };

  return (
    <Drawer open={isOpen} onOpenChange={onOpenChange}>
      <DrawerContent
        side="right"
        className={`w-full h-[100dvh] sm:h-full sm:max-w-md flex flex-col shadow-2xl select-none border-none outline-none ${theme.bg}`}
      >
        {/* 1. Header */}
        <div className={`flex items-center justify-between px-5 sm:px-6 py-4 backdrop-blur-md sticky top-0 z-20 shrink-0 ${theme.headerBg}`}>
          <div className="flex items-center gap-2.5">
            <div className={`w-8 h-8 rounded-none flex items-center justify-center shrink-0 ${theme.iconWrap}`}>
              <AtelierBagIcon className="w-4 h-4" />
            </div>
            <DrawerTitle className={`font-serif text-base sm:text-lg font-normal flex items-center gap-2 ${theme.title}`}>
              <span>{tCart.bagTitle}</span>
              <span className={`text-[9px] font-mono font-medium px-1.5 py-0.5 rounded-none ${theme.badge}`}>
                {totalQuantity}
              </span>
            </DrawerTitle>
          </div>

          <DrawerClose asChild>
            <button
              type="button"
              aria-label="Close shopping bag"
              className={`w-9 h-9 rounded-none flex items-center justify-center transition-all duration-200 active:scale-90 active:rotate-90 cursor-pointer outline-none ${theme.closeBtn}`}
            >
              <X className="w-4 h-4" />
            </button>
          </DrawerClose>
        </div>

        {/* 2. Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4 space-y-4">
          {lines.length === 0 ? (
            <EmptyCartRecovery
              onQuickAdd={handleQuickAdd}
              isAdding={isMutating}
              isDark={isHome}
              currencyCode={currencyCode}
              recommendedProducts={allRecommendations}
            />
          ) : (
            <div className="space-y-4">
              {/* Dynamic Free Gift & Free Shipping Milestone Bar */}
              <CartMilestoneBar
                subtotal={subtotalAmount}
                currencyCode={currencyCode}
                isDark={isHome}
              />

              {/* Line Items List */}
              <div className="space-y-3">
                {lines.map((line) => (
                  <CartLineItem
                    key={line.id}
                    line={line}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemove={handleRemoveLine}
                    isUpdating={isMutating}
                    isDark={isHome}
                  />
                ))}
              </div>

              {/* Related Curated Pairings in Cart Drawer */}
              {activeRecommendations.length > 0 && (
                <div className="pt-3 pb-1 border-t border-black/[0.08] dark:border-white/10 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-mono uppercase tracking-[0.2em] font-semibold ${theme.footerLabel}`}>
                      Atelier Recommendations // Pair With:
                    </span>
                  </div>
                  <div className="space-y-2">
                    {activeRecommendations.slice(0, 2).map((item: any) => {
                      const itemPrice = parseFloat(
                        item.priceRange?.minVariantPrice?.amount || '0',
                      );
                      const itemCurrency =
                        item.priceRange?.minVariantPrice?.currencyCode || currencyCode;
                      const variantId = item.variants?.nodes?.[0]?.id || '';
                      const displayTitle = (item.title || '').replace(/^Reven\s+/i, '');

                      return (
                        <div
                          key={item.id}
                          className={`flex items-center justify-between p-2.5 rounded-none border transition-colors ${
                            isHome
                              ? 'bg-white/[0.04] border-white/10 hover:bg-white/[0.08]'
                              : 'bg-black/[0.02] border-neutral-200 hover:bg-black/[0.04]'
                          }`}
                        >
                          {item.featuredImage?.url && (
                            <div className="w-10 h-10 rounded-none overflow-hidden shrink-0 mr-2.5 bg-neutral-800/10">
                              <img
                                src={getOptimizedShopifyImage(item.featuredImage.url, 80)}
                                alt={displayTitle}
                                width={40}
                                height={40}
                                className="w-full h-full object-cover"
                                loading="lazy"
                              />
                            </div>
                          )}
                          <div className="min-w-0 flex-1 pr-2">
                            <h5
                              className={`text-xs font-serif truncate ${
                                isHome ? 'text-white' : 'text-neutral-900'
                              }`}
                            >
                              {displayTitle}
                            </h5>
                            <span
                              className={`text-xs font-mono font-semibold ${
                                isHome ? 'text-[#E5BA82]' : 'text-neutral-900'
                              }`}
                            >
                              {formatMoney(itemPrice, itemCurrency)}
                            </span>
                          </div>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            disabled={isMutating || !variantId}
                            onClick={() =>
                              handleQuickAdd({
                                title: item.title,
                                price: itemPrice,
                                handle: item.handle,
                                variantId,
                              })
                            }
                            className={`rounded-none px-2.5 py-1 h-7 text-[10px] font-mono uppercase tracking-wider shrink-0 cursor-pointer border shadow-xs ${
                              isHome
                                ? 'bg-white/10 border-white/20 text-neutral-200 hover:text-[#0E0C0A] hover:bg-[#C29B4A]'
                                : 'bg-black/[0.06] border-neutral-300 text-neutral-800 hover:bg-accent-cognac hover:text-white'
                            }`}
                          >
                            <Plus className="w-3 h-3 mr-1" />
                            <span>Add</span>
                          </Button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Order Notes & Gift Packaging Textarea */}
              <OrderNotes
                initialNote={cart?.note || ''}
                onSaveNote={handleSaveNote}
                isSaving={isMutating}
                isDark={isHome}
              />
            </div>
          )}
        </div>

        {/* 3. Drawer Footer with Subtotal & Direct Official Checkout Hand-off */}
        {lines.length > 0 && (
          <div className={`sticky bottom-0 left-0 right-0 backdrop-blur-xl p-5 space-y-3 shrink-0 ${theme.footerBg}`}>
            <div className="flex items-center justify-between text-sm">
              <span className={`text-xs uppercase font-mono tracking-wider ${theme.footerLabel}`}>
                {tCart.subtotal}
              </span>
              <span className={`font-bold font-mono text-lg ${theme.footerPrice}`}>
                {formatMoney(subtotalAmount, currencyCode)}
              </span>
            </div>

            <p className={`text-[11px] font-light ${theme.footerNote}`}>
              {tCart.checkoutDisclaimer}
            </p>

            <CheckoutButton
              checkoutUrl={checkoutUrl}
              disabled={isMutating || !checkoutUrl}
              isDark={isHome}
            />

            <div className="text-center pt-1">
              <Link
                to="/cart"
                onClick={() => onOpenChange(false)}
                className={`inline-flex items-center justify-center text-xs font-mono tracking-wider uppercase underline underline-offset-4 py-1 transition-colors ${
                  isHome
                    ? 'text-neutral-400 hover:text-white'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                {tCart.viewFullBag}
              </Link>
            </div>
          </div>
        )}
      </DrawerContent>
    </Drawer>
  );
}
