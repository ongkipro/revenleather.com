import {useEffect, useId, useRef, useState} from 'react';
import {useFetcher} from 'react-router';
import {ArrowRight, Check, Lock, Minus, Plus, X} from 'lucide-react';
import {CartError} from '~/components/cart/CartError';
import {LaserEngravingCustomizer} from '~/components/product/LaserEngravingCustomizer';
import {LeatherSwatch} from '~/components/product/LeatherSwatch';
import {GIFT_KEYS} from '~/components/product/ObjectionBadges';
import {Button} from '~/components/ui/Button';
import {Drawer, DrawerClose, DrawerContent, DrawerTitle} from '~/components/ui/Drawer';
import {localizePath} from '~/components/ui/LocaleLink';
import {hasCartError} from '~/lib/cart-result';
import {calculateDiscount, formatMoney} from '~/lib/currency';
import {getShippingRule} from '~/lib/shipping';
import {getOptimizedShopifyImage, lacksOwnPhoto} from '~/lib/images';
import {useUi} from '~/lib/ui-strings';
import {LANDING_LABELS} from '~/lib/landing-pages';
import type {LandingProductQuery} from 'storefrontapi.generated';

type Product = NonNullable<LandingProductQuery['product']>;
export type BuyVariant = Product['variants']['nodes'][number];

interface BuySheetProps {
  /** The paid add-on in the buyer's currency; null when this product cannot be engraved. */
  engraving: {price: {amount: string; currencyCode: string}} | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: Product;
  /** Nothing is chosen for the shopper: a colour picked by default gets ordered by mistake. */
  selected: BuyVariant | null;
  onSelect: (variant: BuyVariant) => void;
  /** Leather texture per numeric variant ID, for colours without a photo. */
  leathers?: Record<string, string>;
  language: 'EN' | 'ID';
}

/** Choose variant, quantity and engraving, read the summary, go to Shopify checkout. */
export function BuySheet({engraving, open, onOpenChange, product, selected, onSelect, leathers = {}, language}: BuySheetProps) {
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
  const discount = calculateDiscount(shown?.price.amount ?? 0, shown?.compareAtPrice?.amount);
  const engravingTotal = engrave && engraving ? Number(engraving.price.amount) * quantity : 0;
  const subtotal = Number(shown?.price.amount ?? 0) * quantity + engravingTotal;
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
      {/* touch-pan-y: the sheet scrolls, but a pinch or double tap does not zoom it. */}
      <DrawerContent side="bottom" aria-describedby={undefined} className="mx-auto w-full max-w-[480px] max-h-[92dvh] border-t-0 touch-pan-y">
        <div className="flex items-center gap-3 p-3 pe-1 shrink-0 bg-[#1A1411] text-[#F4EEE6]">
          <div className="relative w-16 h-16 shrink-0">
            {noPhoto ? (
              <LeatherSwatch title={shown.title} texture={texture(shown)} className="w-full h-full" />
            ) : photo && (
              <img
                key={photo.url}
                src={getOptimizedShopifyImage(photo.url, 240)}
                alt=""
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <DrawerTitle className="text-lg leading-tight text-inherit">{title}</DrawerTitle>
            {shown && (
              <p className="mt-1 flex flex-wrap items-baseline gap-x-2 tabular-nums whitespace-nowrap">
                <span className="text-xl leading-tight font-extrabold tracking-[-0.015em] text-[#E5A970]">{formatMoney(shown.price.amount, currency)}</span>
                {discount !== null && shown.compareAtPrice && (
                  <>
                    <s className="text-[0.8125rem] text-[#D8CEC2]">{formatMoney(shown.compareAtPrice.amount, currency)}</s>
                    <span className="text-[0.8125rem] font-bold">-{discount}%</span>
                  </>
                )}
              </p>
            )}
          </div>
          <DrawerClose
            aria-label={ui.close}
            className="w-11 h-11 self-start flex items-center justify-center shrink-0 touch-manipulation cursor-pointer"
          >
            <X className="w-5 h-5" />
          </DrawerClose>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 py-4 space-y-4">
          {!single && (
            <div ref={variantsRef}>
              <h3 id={variantsLabel} className="mb-2.5 text-sm font-semibold text-text-primary">
                {ui.variantCount.replace('{n}', String(variants.length))}
              </h3>
              <div role="group" aria-labelledby={variantsLabel} className="grid grid-cols-2 gap-2">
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
                      className={`relative h-13 flex items-center bg-white text-start touch-manipulation cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                        active ? 'outline-2 outline-[#8A5A3B]' : ''
                      }`}
                    >
                      {ownPhoto ? (
                        <img
                          src={getOptimizedShopifyImage(variant.image!.url, 180)}
                          alt=""
                          width={52}
                          height={52}
                          className="w-13 h-13 shrink-0 object-cover"
                        />
                      ) : (
                        <LeatherSwatch title={variant.title} texture={texture(variant)} className="w-13 h-13 shrink-0" />
                      )}
                      <span className="min-w-0 flex-1 px-2.5 text-[0.8125rem] font-medium leading-tight text-text-primary">
                        {variant.title}
                      </span>
                      {active && (
                        // On the photo, so the name keeps its width.
                        <span className="absolute start-0 bottom-0 w-5 h-5 flex items-center justify-center bg-[#8A5A3B] text-white">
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

          {engraving && (
            <LaserEngravingCustomizer
              fee={formatMoney(engraving.price.amount, engraving.price.currencyCode)}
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
              note={LANDING_LABELS[language].engravingNote}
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

          <dl className="bg-surface-warm px-4 py-3 space-y-1.5 text-sm">
            {giftKey && (
              <div className="flex justify-between gap-4">
                <dt className="text-text-secondary">{ui.bonus}</dt>
                <dd className="text-text-primary text-end">{ui[giftKey]}</dd>
              </div>
            )}
            {engravingTotal > 0 && (
              <div className="flex justify-between gap-4">
                <dt className="text-text-secondary">{ui.metaEngraving}</dt>
                <dd className="text-text-primary text-end tabular-nums">{formatMoney(engravingTotal, currency)}</dd>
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
                    <span className="text-xs text-text-secondary">
                      {ui.shippingFreeFrom.replace('{amount}', formatMoney(shipping.freeFrom, currency))}
                    </span>{' '}
                    <span className="ms-1.5 whitespace-nowrap">{formatMoney(shipping.rate, currency)}</span>
                  </>
                )}
              </dd>
            </div>
            <div className="flex justify-between gap-4 font-bold text-text-primary">
              <dt>{ui.subtotal}</dt>
              <dd className="tabular-nums">{total}</dd>
            </div>
          </dl>
          <CartError show={!busy && hasCartError(fetcher.data)} />
        </div>

        <div className="shrink-0 shadow-[0_-8px_20px_rgba(26,20,17,0.08)] px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom,0px))]">
          <Button
            type="button"
            isLoading={busy}
            disabled={!shown?.availableForSale && single}
            onClick={checkout}
            className="w-full h-13 px-3 bg-[linear-gradient(135deg,#9A6440_0%,#7C4E30_100%)] hover:bg-[linear-gradient(135deg,#8A5838_0%,#6C4228_100%)] text-white text-[0.8125rem] min-[360px]:text-[0.9375rem] whitespace-nowrap tracking-[0.01em] normal-case font-bold touch-manipulation"
          >
            <span className="tabular-nums">
              {ui.toCheckout} · {total}
            </span>
            <ArrowRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
          </Button>
          <p className="mt-2 flex items-center justify-center gap-1.5 text-xs text-text-secondary">
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            {ui.securePayment}
          </p>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
