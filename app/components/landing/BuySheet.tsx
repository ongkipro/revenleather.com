import {useEffect, useId, useRef, useState} from 'react';
import {useFetcher} from 'react-router';
import {ArrowRight, Check, Minus, Plus, X} from 'lucide-react';
import {CartError} from '~/components/cart/CartError';
import {LaserEngravingCustomizer} from '~/components/product/LaserEngravingCustomizer';
import {LeatherSwatch} from '~/components/product/LeatherSwatch';
import {GIFT_KEYS} from '~/components/product/ObjectionBadges';
import {Button} from '~/components/ui/Button';
import {Drawer, DrawerClose, DrawerContent, DrawerTitle} from '~/components/ui/Drawer';
import {localizePath} from '~/components/ui/LocaleLink';
import {Price} from '~/components/ui/Price';
import {hasCartError} from '~/lib/cart-result';
import {formatMoney} from '~/lib/currency';
import {getShippingRule} from '~/lib/shipping';
import {getOptimizedShopifyImage, lacksOwnPhoto} from '~/lib/images';
import {useUi} from '~/lib/ui-strings';
import type {LanguageCode} from '~/lib/i18n';
import type {LandingProductQuery} from 'storefrontapi.generated';

type Product = NonNullable<LandingProductQuery['product']>;
export type BuyVariant = Product['variants']['nodes'][number];

interface BuySheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: Product;
  /** Nothing is chosen for the shopper: a colour picked by default gets ordered by mistake. */
  selected: BuyVariant | null;
  onSelect: (variant: BuyVariant) => void;
  /** Leather texture per numeric variant ID, for colours without a photo. */
  leathers?: Record<string, string>;
  language: LanguageCode;
}

/** Choose variant, quantity and engraving, read the summary, go to Shopify checkout. */
export function BuySheet({open, onOpenChange, product, selected, onSelect, leathers = {}, language}: BuySheetProps) {
  const ui = useUi();
  const fetcher = useFetcher<{success?: boolean; redirectTo?: string; userErrors?: unknown[]}>();
  const [quantity, setQuantity] = useState(1);
  const [engrave, setEngrave] = useState(false);
  const [name, setName] = useState('');
  const [missing, setMissing] = useState<'variant' | 'name' | null>(null);
  const variantsRef = useRef<HTMLDivElement>(null);
  const variantsLabel = useId();

  const texture = (variant: BuyVariant) => leathers[variant.id.split('/').pop() || ''];
  const variants = product.variants.nodes;
  const title = product.title.replace(/^Reven\s+/i, '');
  const single = variants.length === 1;
  const shown = selected ?? variants[0];
  // Another colour's photo next to the chosen name would mislead: show the chip instead.
  const noPhoto = lacksOwnPhoto(selected, product.featuredImage?.id);
  const photo = shown?.image ?? product.featuredImage;
  const giftKey = GIFT_KEYS[product.freeGift?.value as keyof typeof GIFT_KEYS];
  const currency = shown?.price.currencyCode;
  const subtotal = Number(shown?.price.amount ?? 0) * quantity;
  const total = formatMoney(subtotal, currency);
  // Known for USD and IDR only; elsewhere checkout converts the rate.
  const shipping = getShippingRule(currency);
  const goingTo = fetcher.data?.redirectTo;
  const busy = fetcher.state !== 'idle' || Boolean(goingTo);

  useEffect(() => {
    if (goingTo) window.location.href = goingTo;
  }, [goingTo]);

  const checkout = () => {
    if (!selected) {
      setMissing('variant');
      variantsRef.current?.scrollIntoView({block: 'nearest'});
      return;
    }
    if (engrave && !name.trim()) {
      setMissing('name');
      document.getElementById('engraving-name')?.focus();
      return;
    }
    void fetcher.submit(
      {
        intent: 'checkout_only',
        merchandiseId: selected.id,
        quantity: String(quantity),
        engravingName: engrave ? name : '',
      },
      {method: 'POST', action: localizePath(`/products/${product.handle}`, window.location.pathname)},
    );
  };

  const stepButton =
    'w-11 h-11 flex items-center justify-center text-text-primary touch-manipulation cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed';

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent side="bottom" aria-describedby={undefined} className="mx-auto w-full max-w-[480px]">
        <div className="flex items-start gap-3 p-4 pb-2 shrink-0">
          <div className="relative w-20 h-20 shrink-0 bg-surface">
            {noPhoto ? (
              <LeatherSwatch title={shown.title} texture={texture(shown)} className="w-full h-full" />
            ) : photo && (
              <img
                key={photo.url}
                src={getOptimizedShopifyImage(photo.url, 240)}
                alt=""
                width={80}
                height={80}
                className="w-full h-full object-cover"
              />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <DrawerTitle className="text-lg leading-tight">{title}</DrawerTitle>
            {shown && (
              <Price
                amount={shown.price.amount}
                compareAtAmount={shown.compareAtPrice?.amount}
                currencyCode={shown.price.currencyCode}
                size="lg"
                className="gap-x-2 gap-y-0.5 mt-1"
              />
            )}
            {!single && (
              <p aria-live="polite" className="text-xs text-text-secondary mt-1">
                {selected ? selected.title : ui.chooseVariantFirst}
              </p>
            )}
          </div>
          <DrawerClose
            aria-label={ui.close}
            className="w-11 h-11 -mt-2 -me-2 flex items-center justify-center shrink-0 text-text-primary touch-manipulation cursor-pointer"
          >
            <X className="w-5 h-5" />
          </DrawerClose>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 py-4 space-y-5">
          {!single && (
            <div ref={variantsRef}>
              <h3 id={variantsLabel} className="text-sm font-semibold text-text-primary mb-2.5">
                {ui.variantCount.replace('{n}', String(variants.length))}
              </h3>
              <div role="group" aria-labelledby={variantsLabel} className="grid grid-cols-3 gap-2">
                {variants.map((variant) => {
                  const active = variant.id === selected?.id;
                  const ownPhoto = variant.image && !lacksOwnPhoto(variant, product.featuredImage?.id);
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      disabled={!variant.availableForSale}
                      aria-pressed={active}
                      onClick={() => {
                        onSelect(variant);
                        setMissing(null);
                      }}
                      className={`relative flex flex-col bg-surface text-center touch-manipulation cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                        active ? 'outline-2 outline-text-primary' : ''
                      }`}
                    >
                      {ownPhoto ? (
                        <img
                          src={getOptimizedShopifyImage(variant.image!.url, 300)}
                          alt=""
                          width={150}
                          height={120}
                          className="w-full aspect-[5/4] [@media(max-height:640px)]:aspect-[2/1] object-cover"
                        />
                      ) : (
                        <LeatherSwatch title={variant.title} texture={texture(variant)} className="w-full aspect-[5/4] [@media(max-height:640px)]:aspect-[2/1]" />
                      )}
                      <span className="flex-1 flex items-center justify-center w-full min-h-10 px-1 py-1.5 text-xs leading-tight text-text-primary">
                        {variant.title}
                      </span>
                      {active && (
                        <span className="absolute top-0 end-0 w-6 h-6 flex items-center justify-center bg-text-primary text-white border border-white">
                          <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              {missing === 'variant' && (
                <p role="alert" className="text-sm font-medium text-status-error mt-2.5">
                  {ui.chooseVariantFirst}
                </p>
              )}
            </div>
          )}

          {product.freeEngraving?.value === 'true' && (
            <LaserEngravingCustomizer
              enabled={engrave}
              onToggle={(on) => {
                setEngrave(on);
                setMissing(null);
              }}
              engravedName={name}
              onNameChange={(value) => {
                setName(value);
                setMissing(null);
              }}
              error={missing === 'name' ? ui.engravingNameMissing : null}
              language={language}
            />
          )}

          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-text-primary">{ui.quantity}</span>
            <div className="flex items-center bg-white select-none">
              <button
                type="button"
                className={stepButton}
                aria-label={ui.decreaseQty}
                disabled={quantity <= 1}
                onClick={() => setQuantity((n) => Math.max(1, n - 1))}
              >
                <Minus className="w-4 h-4" />
              </button>
              <span aria-live="polite" className="w-8 text-center text-base font-semibold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                className={stepButton}
                aria-label={ui.increaseQty}
                disabled={quantity >= 99}
                onClick={() => setQuantity((n) => Math.min(99, n + 1))}
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <dl className="bg-surface-warm p-4 space-y-2 text-sm">
            {giftKey && (
              <div className="flex justify-between gap-4">
                <dt className="text-text-secondary">{ui.bonus}</dt>
                <dd className="text-text-primary text-end">{ui[giftKey]}</dd>
              </div>
            )}
            <div className="flex justify-between gap-4">
              <dt className="text-text-secondary">{ui.shippingCost}</dt>
              <dd className="text-text-primary text-end">
                {!shipping ? (
                  ui.atCheckout
                ) : subtotal >= shipping.freeFrom ? (
                  ui.shippingFree
                ) : (
                  <>
                    {formatMoney(shipping.rate, currency)}
                    <span className="block text-xs text-text-secondary">
                      {ui.shippingFreeFrom.replace('{amount}', formatMoney(shipping.freeFrom, currency))}
                    </span>
                  </>
                )}
              </dd>
            </div>
            <div className="flex justify-between gap-4 font-semibold text-text-primary">
              <dt>{ui.subtotal}</dt>
              <dd className="tabular-nums">{total}</dd>
            </div>
          </dl>
          <CartError show={!busy && hasCartError(fetcher.data)} />
        </div>

        <div className="shrink-0 shadow-[0_-8px_20px_rgba(26,20,17,0.08)] p-4 pb-[max(1rem,env(safe-area-inset-bottom,0px))]">
          <Button
            type="button"
            isLoading={busy}
            disabled={!shown?.availableForSale && single}
            onClick={checkout}
            className="w-full h-13 px-3 bg-accent-cognac hover:bg-accent-cognac-hover text-white text-sm tracking-[0.02em] normal-case font-semibold touch-manipulation"
          >
            <span className="tabular-nums">
              {ui.toCheckout} · {total}
            </span>
            <ArrowRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
          </Button>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
