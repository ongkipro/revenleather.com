import React from 'react';
import {useRouteLoaderData} from 'react-router';
import {Link} from '~/components/ui/LocaleLink';
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
  DrawerClose,
} from '~/components/ui/Drawer';
import {X, Plus} from 'lucide-react';
import {Button} from '~/components/ui/Button';
import {countPieces, engravingFor, isEngravingLine} from '~/lib/engraving';
import {CartLineItem} from './CartLineItem';
import {CartMilestoneBar} from './CartMilestoneBar';
import {OrderNotes} from './OrderNotes';
import {CheckoutButton} from './CheckoutButton';
import {EmptyCartRecovery} from './EmptyCartRecovery';
import {CartError} from './CartError';
import {useCartActions} from '~/lib/use-cart';
import {LeatherSwatch} from '~/components/product/LeatherSwatch';
import {formatMoney} from '~/lib/currency';
import {variantLabel} from '~/lib/colors';
import {getOptimizedShopifyImage} from '~/lib/images';
import {getTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';
import type {CartApiQueryFragment} from 'storefrontapi.generated';

interface CartDrawerProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  cart?: CartApiQueryFragment | null;
  recommendedProducts?: any[];
}

export function CartDrawer({
  isOpen,
  onOpenChange,
  cart = null,
  recommendedProducts: propRecommended,
}: CartDrawerProps) {
  const rootData = useRouteLoaderData('root') as
    | {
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
      }
    | undefined;

  const rawLang = rootData?.locale?.language
    ? String(rootData.locale.language).toUpperCase()
    : 'EN';
  const currentLanguage: LanguageCode =
    rawLang === 'ID' ? 'ID' : rawLang === 'AR' ? 'AR' : 'EN';
  const isRTL = currentLanguage === 'AR';
  const tCart = getTranslations(currentLanguage).cart;

  const lines = cart?.lines?.nodes || [];
  const totalQuantity = countPieces(cart);
  const subtotalAmount = cart?.cost?.subtotalAmount?.amount
    ? parseFloat(cart.cost.subtotalAmount.amount)
    : 0;
  const currencyCode =
    cart?.cost?.subtotalAmount?.currencyCode ||
    rootData?.localization?.country?.currency?.isoCode ||
    'USD';
  const checkoutUrl = cart?.checkoutUrl;

  const allRecommendations =
    propRecommended || rootData?.recommendedProducts || [];
  const cartProductHandles = new Set(
    lines
      .map((line) =>
        'product' in line.merchandise ? line.merchandise.product.handle : null,
      )
      .filter(Boolean),
  );
  const activeRecommendations = allRecommendations.filter(
    (p: any) => !cartProductHandles.has(p.handle),
  );

  const {isMutating, hasError, dismissErrors, ...cartActions} = useCartActions();
  // Closing the drawer dismisses the notice.
  React.useEffect(() => {
    if (!isOpen) dismissErrors();
  }, [isOpen]);
  const handleQuickAdd = (item: {variantId: string}) => cartActions.addVariant(item.variantId);

  const closeDrawer = () => onOpenChange(false);

  return (
    <Drawer open={isOpen} onOpenChange={onOpenChange}>
      <DrawerContent
        side={isRTL ? 'left' : 'right'}
        className="w-full h-[100dvh] sm:h-full sm:max-w-md flex flex-col shadow-2xl select-none border-s border-border-subtle outline-none bg-canvas text-text-primary"
      >
        {/* 1. Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 h-16 bg-canvas border-b border-border-subtle sticky top-0 z-20 shrink-0">
          <DrawerTitle className="font-serif text-xl font-normal flex items-baseline gap-2 text-text-primary">
            <span>{tCart.bagTitle}</span>
            <span className="text-sm font-sans tabular-nums font-normal text-text-muted">
              ({totalQuantity})
            </span>
          </DrawerTitle>

          <DrawerClose asChild>
            <button
              type="button"
              aria-label={tCart.closeBag}
              className="w-11 h-11 -me-2 rounded-none flex items-center justify-center transition-colors duration-150 cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-accent-cognac text-text-secondary hover:text-text-primary hover:bg-surface-elevated"
            >
              <X className="w-5 h-5" />
            </button>
          </DrawerClose>
        </div>

        {/* 2. Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4 space-y-4">
          <CartError show={hasError} />
          {lines.length === 0 ? (
            <EmptyCartRecovery
              onQuickAdd={handleQuickAdd}
              onClose={closeDrawer}
              isAdding={isMutating}
              currencyCode={currencyCode}
              recommendedProducts={allRecommendations}
            />
          ) : (
            <div className="space-y-4">
              <CartMilestoneBar
                subtotal={subtotalAmount}
                currencyCode={currencyCode}
              />

              <div className="divide-y divide-border-subtle border-y border-border-subtle">
                {lines.filter((line) => !isEngravingLine(line)).map((line) => (
                  <CartLineItem
                    key={line.id}
                    line={line}
                    engraving={engravingFor(lines, line.id)}
                    onUpdateQuantity={cartActions.updateQuantity}
                    onRemove={cartActions.removeLine}
                    onClose={closeDrawer}
                    isUpdating={isMutating}
                  />
                ))}
              </div>

              {activeRecommendations.length > 0 && (
                <div className="pt-2 pb-1 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-sans uppercase tracking-[0.14em] font-semibold text-text-muted">
                      {tCart.drawerPairWith}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {activeRecommendations.slice(0, 2).map((item: any) => {
                      const itemPrice = parseFloat(
                        item.priceRange?.minVariantPrice?.amount || '0',
                      );
                      const itemCurrency =
                        item.priceRange?.minVariantPrice?.currencyCode ||
                        currencyCode;
                      // The row adds the first variant, so it shows and names that one.
                      const variant = item.variants?.nodes?.[0];
                      const variantId = variant?.id || '';
                      const color = variantLabel(variant?.title);
                      const photoUrl = variant?.image?.url || item.featuredImage?.url;
                      const displayTitle = (item.title || '').replace(
                        /^Reven\s+/i,
                        '',
                      );

                      return (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-2.5 p-2.5 rounded-none border border-border-subtle bg-white hover:border-border-strong transition-colors"
                        >
                          {photoUrl && (
                            <Link
                              to={`/products/${item.handle}`}
                              onClick={closeDrawer}
                              className="w-11 h-11 rounded-none overflow-hidden shrink-0 bg-surface"
                            >
                              <img
                                src={getOptimizedShopifyImage(photoUrl, 96)}
                                alt={displayTitle}
                                width={44}
                                height={44}
                                className="w-full h-full object-cover"
                                loading="lazy"
                              />
                            </Link>
                          )}
                          <div className="min-w-0 flex-1">
                            <Link
                              to={`/products/${item.handle}`}
                              onClick={closeDrawer}
                              className="block text-sm font-serif text-text-primary hover:text-accent-cognac transition-colors truncate"
                            >
                              {displayTitle}
                            </Link>
                            <span className="text-xs font-sans tabular-nums font-semibold text-accent-cognac">
                              {formatMoney(itemPrice, itemCurrency)}
                              {color && (
                                <span className="font-normal text-text-muted">
                                  {' • '}
                                  <LeatherSwatch
                                    title={color}
                                    className="inline-block! align-[-1px] me-1 w-3 h-3 ring-1 ring-inset ring-black/20"
                                  />
                                  {color}
                                </span>
                              )}
                            </span>
                          </div>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            disabled={isMutating || !variantId}
                            onClick={() => handleQuickAdd({variantId})}
                            className="rounded-none px-3 min-h-9 text-xs font-sans font-medium uppercase tracking-[0.08em] shrink-0 cursor-pointer border border-border-strong bg-canvas text-text-primary hover:bg-accent-cognac hover:border-accent-cognac hover:text-white transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5 me-1" />
                            <span>{tCart.add}</span>
                          </Button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <OrderNotes
                initialNote={cart?.note || ''}
                onSaveNote={cartActions.saveNote}
                isSaving={cartActions.isSavingNote}
                hasError={cartActions.noteFailed}
              />
            </div>
          )}
        </div>

        {/* 3. Drawer Footer */}
        {lines.length > 0 && (
          <div className="sticky bottom-0 inset-x-0 bg-canvas border-t border-border-subtle p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] space-y-2.5 shrink-0">
            <div className="flex items-center justify-between text-sm">
              <span className="text-xs uppercase font-sans font-medium tracking-[0.12em] text-text-secondary">
                {tCart.subtotal}
              </span>
              <span className="font-bold font-sans tabular-nums text-lg text-text-primary">
                {formatMoney(subtotalAmount, currencyCode)}
              </span>
            </div>

            <span className="block text-xs font-sans text-text-muted">
              {tCart.checkoutDisclaimer}
            </span>

            <CheckoutButton
              checkoutUrl={checkoutUrl}
              disabled={isMutating || !checkoutUrl}
              beforeCheckout={cartActions.noteSettled}
              currencyCode={currencyCode}
              language={currentLanguage}
            />

            <div className="text-center pt-0.5">
              <Link
                to="/cart"
                onClick={closeDrawer}
                className="inline-flex items-center justify-center min-h-9 text-xs font-sans font-medium tracking-[0.1em] uppercase underline underline-offset-4 text-text-secondary hover:text-accent-cognac transition-colors"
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
