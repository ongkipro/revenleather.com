import React from 'react';
import type {MetaFunction, LoaderFunctionArgs, ActionFunctionArgs} from 'react-router';
import {useLoaderData, useFetcher} from 'react-router';
import {Analytics} from '@shopify/hydrogen';
import {Link} from '~/components/ui/LocaleLink';
import {ArrowRight, ShieldCheck, Award, Truck, MessageCircle} from 'lucide-react';
import {Breadcrumb} from '~/components/ui/Breadcrumb';
import {AtelierBagIcon} from '~/components/ui/AtelierBagIcon';
import {CartLineItem} from '~/components/cart/CartLineItem';
import {
  CartMilestoneBar,
  useMilestoneThresholds,
} from '~/components/cart/CartMilestoneBar';
import {OrderNotes} from '~/components/cart/OrderNotes';
import {CheckoutButton} from '~/components/cart/CheckoutButton';
import {ProductCard} from '~/components/product/ProductCard';
import {formatMoney} from '~/lib/currency';
import {getAttributionAttributes} from '~/lib/analytics';
import {GIFT_LOOKUP_QUERY, giftPackingNote} from '~/lib/packing';
import {PRODUCT_CARD_FRAGMENT} from '~/lib/fragments';
import type {CartApiQueryFragment, ProductCardFragment} from 'storefrontapi.generated';
import {useStorefrontTranslations} from '~/lib/translations';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  const isID = data?.locale?.language === 'ID';
  const isAR = data?.locale?.language === 'AR';
  const title = isID
    ? 'Tas Belanja - Reven Leather'
    : isAR
      ? 'حقيبة التسوق - ريفين ليزر'
      : 'Shopping Bag - Reven Leather';
  const description = isID
    ? 'Tinjau pilihan kerajinan kulit sapi asli full-grain Anda, grafir nama laser kustom, dan lanjutkan ke pembayaran aman dengan garansi resmi 1 tahun.'
    : isAR
      ? 'راجع اختياراتك من المنتجات الجلدية الفاخرة المصنوعة يدوياً والنقش المخصص بالليزر قبل المتابعة إلى الدفع الآمن مع ضمان الحرفية لمدة عام.'
      : 'Review your handcrafted leather goods, bespoke laser monogramming, and proceed to secure checkout with our 1-year craftsman warranty.';
  return [
    {title},
    {
      name: 'description',
      content: description,
    },
    {property: 'og:title', content: title},
    {
      property: 'og:description',
      content: description,
    },
    {property: 'og:locale', content: isID ? 'id_ID' : isAR ? 'ar_AR' : 'en_US'},
    {name: 'robots', content: 'noindex, nofollow'},
    {name: 'author', content: 'Reven Leather'},
    {name: 'publisher', content: 'Reven Leather'},
  ];
};

const RECOMMENDED_PRODUCTS_QUERY = `#graphql
  query CartRecommendedProducts(
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    products(first: 8, sortKey: BEST_SELLING) {
      nodes {
        ...ProductCard
      }
    }
  }
  ${PRODUCT_CARD_FRAGMENT}
` as const;

export async function loader({context}: LoaderFunctionArgs) {
  const {cart, storefront} = context;

  const [cartData, recommendedData] = await Promise.all([
    cart.get(),
    storefront
      .query(RECOMMENDED_PRODUCTS_QUERY, {
        variables: {
          country: storefront.i18n.country,
          language: storefront.i18n.language,
        },
      })
      .catch((e) => {
        console.error('Failed to load cart recommended products:', e);
        return null;
      }),
  ]);

  return {
    cart: cartData,
    recommendedProducts: recommendedData?.products?.nodes || [],
    locale: storefront.i18n,
  };
}

const VARIANT_GID = /^gid:\/\/shopify\/ProductVariant\/\d+$/;

function parseJsonArray<T>(raw: FormDataEntryValue | null): T[] | null {
  if (typeof raw !== 'string' || !raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : null;
  } catch {
    return null;
  }
}

export async function action({request, context}: ActionFunctionArgs) {
  const {cart, storefront} = context;
  const formData = await request.formData();
  const actionType = formData.get('action');

  let result;

  switch (actionType) {
    case 'LinesAdd': {
      // Never trust client line attributes: engraving is only added on the PDP action
      // (metafield-checked), and the gift note is derived server-side here.
      const rawLines = parseJsonArray<{merchandiseId?: unknown; quantity?: unknown}>(formData.get('lines'));
      const lines = (rawLines || []).filter(
        (l): l is {merchandiseId: string; quantity: number} =>
          typeof l.merchandiseId === 'string' &&
          VARIANT_GID.test(l.merchandiseId) &&
          Number.isInteger(l.quantity) &&
          (l.quantity as number) >= 1 &&
          (l.quantity as number) <= 99,
      );
      if (!rawLines || !lines.length || lines.length !== rawLines.length) {
        return Response.json({error: 'Invalid lines payload'}, {status: 400});
      }
      const {nodes} = await storefront.query(GIFT_LOOKUP_QUERY, {
        variables: {ids: lines.map((l) => l.merchandiseId)},
        cache: storefront.CacheShort(),
      });
      const giftById = new Map<string, string | undefined>(
        (nodes as Array<{id?: string; product?: {freeGift?: {value?: string} | null}} | null>).flatMap((n) =>
          n?.id && n.product ? [[n.id, giftPackingNote(n.product.freeGift?.value)] as [string, string | undefined]] : [],
        ),
      );
      result = await cart.addLines(
        lines.map((l) => {
          const note = giftById.get(l.merchandiseId);
          return {merchandiseId: l.merchandiseId, quantity: l.quantity, attributes: note ? [{key: '_bonus', value: note}] : []};
        }),
      );
      break;
    }
    case 'LinesUpdate': {
      // Only id + quantity: line attributes (engraving, gift) stay as the server set them.
      const rawLines = parseJsonArray<{id?: unknown; quantity?: unknown}>(formData.get('lines'));
      const lines = (rawLines || []).filter(
        (l): l is {id: string; quantity: number} =>
          typeof l.id === 'string' && Number.isInteger(l.quantity) && (l.quantity as number) >= 0 && (l.quantity as number) <= 99,
      );
      if (!rawLines || !lines.length || lines.length !== rawLines.length) {
        return Response.json({error: 'Invalid lines payload'}, {status: 400});
      }
      result = await cart.updateLines(lines.map((l) => ({id: l.id, quantity: l.quantity})));
      break;
    }
    case 'LinesRemove': {
      const lineIds = (parseJsonArray<unknown>(formData.get('lineIds')) || []).filter(
        (id): id is string => typeof id === 'string',
      );
      if (!lineIds.length) return Response.json({error: 'Invalid lineIds payload'}, {status: 400});
      result = await cart.removeLines(lineIds);
      break;
    }
    case 'UpdateNote': {
      const note = String(formData.get('note') || '').slice(0, 500);
      result = await cart.updateNote(note);
      break;
    }
    case 'UpdateDiscount': {
      const discountCodes = (parseJsonArray<unknown>(formData.get('discountCodes')) || []).filter(
        (c): c is string => typeof c === 'string' && c.length <= 64,
      );
      result = await cart.updateDiscountCodes(discountCodes);
      break;
    }
    default:
      return Response.json({error: 'Invalid action type'}, {status: 400});
  }

  if (!result?.cart?.id) {
    console.error('cart mutation failed or returned null cart:', JSON.stringify(result));
    return Response.json(
      {
        cart: null,
        userErrors: result?.userErrors || [{message: 'Unable to update shopping bag'}],
      },
      {status: 400},
    );
  }

  if (
    storefront?.i18n?.country &&
    result.cart.buyerIdentity?.countryCode !== storefront.i18n.country
  ) {
    try {
      const updated = await cart.updateBuyerIdentity(
        {countryCode: storefront.i18n.country},
        {cartId: result.cart.id},
      );
      if (updated?.cart) {
        result.cart = updated.cart;
      }
    } catch (e) {
      console.error('Failed to sync cart buyerIdentity on cart action:', e);
    }
  }

  const attributionAttrs = getAttributionAttributes(request);
  if (attributionAttrs.length > 0 && result.cart.id) {
    try {
      await cart.updateAttributes(attributionAttrs, {cartId: result.cart.id});
    } catch {
      // non-fatal
    }
  }

  const headers = cart.setCartId(result.cart.id);
  const fullCart = result.cart?.lines?.nodes
    ? result.cart
    : await cart.get({cartId: result.cart.id});

  return Response.json(
    {
      cart: fullCart || result.cart,
      userErrors: result.userErrors,
    },
    {status: 200, headers},
  );
}

export default function CartRoute() {
  const {cart: initialCart, recommendedProducts = []} =
    useLoaderData<typeof loader>();
  const fetcher = useFetcher<{cart?: CartApiQueryFragment}>();

  // Optimistic cart state: prefer fetcher response if available, else loader cart
  const cart: CartApiQueryFragment | null =
    fetcher.data?.cart || initialCart || null;

  const lines = cart?.lines?.nodes || [];
  const totalQuantity = cart?.totalQuantity || 0;
  const subtotalAmount = cart?.cost?.subtotalAmount?.amount
    ? parseFloat(cart.cost.subtotalAmount.amount)
    : 0;
  const currencyCode = cart?.cost?.subtotalAmount?.currencyCode || 'USD';
  const checkoutUrl = cart?.checkoutUrl;

  const isMutating = fetcher.state === 'submitting';

  // Handle quantity stepper
  const handleUpdateQuantity = (lineId: string, quantity: number) => {
    fetcher.submit(
      {
        action: 'LinesUpdate',
        lines: JSON.stringify([{id: lineId, quantity}]),
      },
      {action: '/cart', method: 'POST'},
    );
  };

  // Handle remove line item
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

  const t = useStorefrontTranslations().cart;
  const inCart = new Set(
    lines.map((line) => ('product' in line.merchandise ? line.merchandise.product.handle : '')),
  );
  const pairings = recommendedProducts.filter((p: any) => !inCart.has(p.handle));
  const shippingIsFree = subtotalAmount >= useMilestoneThresholds(currencyCode).tier2Shipping;

  // Synchronize cart with header and drawer
  React.useEffect(() => {
    if (fetcher.data?.cart && typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('cart-updated', {detail: {cart: fetcher.data.cart}}),
      );
    }
  }, [fetcher.data?.cart]);

  const recommendationGrid = (items: any[]) => (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
      {items.slice(0, 4).map((product: any) => (
        <ProductCard key={product.id} product={product as ProductCardFragment} />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-neutral-900 py-8 sm:py-14">
      <Analytics.CartView />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb className="mb-6 sm:mb-8" items={[{label: t.pageTitle}]} />

        <header className="mb-8 sm:mb-12 border-b border-[#C29B4A]/25 pb-6 sm:pb-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-mono font-medium tracking-[0.28em] text-[#8F6A2A] uppercase mb-3">
                {t.pageKicker}
              </p>
              <h1 className="font-serif text-3xl sm:text-5xl text-neutral-900 font-normal tracking-tight leading-tight flex items-baseline gap-3">
                <span>{t.pageTitle}</span>
                {totalQuantity > 0 && (
                  <span className="text-base sm:text-xl font-mono text-[#8F4820] font-medium">
                    ({totalQuantity})
                  </span>
                )}
              </h1>
            </div>

            {lines.length > 0 && (
              <Link
                to="/collections/all"
                className="inline-flex items-center gap-1.5 text-xs font-mono tracking-wider uppercase text-neutral-600 hover:text-neutral-900 underline underline-offset-4 transition-colors shrink-0"
              >
                <span>{t.continueShopping}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
              </Link>
            )}
          </div>
        </header>

        {lines.length === 0 ? (
          <div className="space-y-16 sm:space-y-24 py-8">
            <div className="max-w-xl mx-auto text-center space-y-6">
              <div className="w-16 h-16 border border-neutral-300 bg-[#C29B4A]/10 text-[#8F4820] flex items-center justify-center mx-auto">
                <AtelierBagIcon className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h2 className="font-serif text-2xl sm:text-3xl text-neutral-900 font-normal">
                  {t.emptyBagTitle}
                </h2>
                <p className="text-sm text-neutral-600 leading-relaxed">{t.emptyPageBody}</p>
              </div>
              <Link
                to="/collections/all"
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#1A1614] hover:bg-[#8F4820] text-white text-xs font-mono tracking-[0.2em] uppercase transition-colors"
              >
                <span>{t.exploreArchive}</span>
                <ArrowRight className="w-4 h-4 text-[#C29B4A] rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>

            {recommendedProducts.length > 0 && (
              <section className="border-t border-[#E8E2D8] pt-12 sm:pt-16 space-y-8">
                <div className="text-center sm:text-start space-y-1">
                  <p className="text-[11px] font-mono tracking-[0.25em] text-[#8F6A2A] uppercase font-semibold">
                    {t.recommendationsKicker}
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl text-neutral-900 font-normal">
                    {t.recommendationsTitle}
                  </h2>
                </div>
                {recommendationGrid(recommendedProducts)}
              </section>
            )}
          </div>
        ) : (
          <div className="space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-7 space-y-6">
                <CartMilestoneBar subtotal={subtotalAmount} currencyCode={currencyCode} isDark={false} />

                <ul className="divide-y divide-[#E8E2D8] border-y border-[#E8E2D8]">
                  {lines.map((line) => (
                    <li key={line.id} className="py-4">
                      <CartLineItem
                        line={line}
                        onUpdateQuantity={handleUpdateQuantity}
                        onRemove={handleRemoveLine}
                        isUpdating={isMutating}
                        isDark={false}
                      />
                    </li>
                  ))}
                </ul>

                <div className="border-b border-[#E8E2D8] pb-4">
                  <OrderNotes
                    initialNote={cart?.note || ''}
                    onSaveNote={handleSaveNote}
                    isSaving={isMutating}
                    isDark={false}
                  />
                </div>

                <Link
                  to="/collections/all"
                  className="inline-flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-neutral-600 hover:text-neutral-900 transition-colors"
                >
                  <ArrowRight className="w-3.5 h-3.5 rotate-180 rtl:rotate-0" aria-hidden="true" />
                  <span>{t.returnToCatalog}</span>
                </Link>
              </div>

              <aside
                aria-labelledby="order-summary-title"
                className="lg:col-span-5 lg:sticky lg:top-24 border border-[#E8E2D8] bg-white/60 p-6 sm:p-8 space-y-6"
              >
                <h2
                  id="order-summary-title"
                  className="font-serif text-xl sm:text-2xl text-neutral-900 font-normal border-b border-[#E8E2D8] pb-4"
                >
                  {t.orderSummary}
                </h2>

                <dl className="space-y-3.5 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-neutral-600">{t.itemSubtotal}</dt>
                    <dd className="font-mono font-semibold text-neutral-900">
                      {formatMoney(subtotalAmount, currencyCode)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-neutral-600">{t.estimatedShipping}</dt>
                    <dd className={shippingIsFree ? 'font-mono font-medium text-emerald-700' : 'text-neutral-500'}>
                      {shippingIsFree ? t.freeShipping : t.calculatedAtCheckout}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-neutral-600">{t.warrantyLine}</dt>
                    <dd className="font-mono text-emerald-700">{t.complimentary}</dd>
                  </div>
                  <div className="border-t border-[#E8E2D8] pt-4 flex items-start justify-between gap-4">
                    <dt>
                      <span className="font-serif text-base text-neutral-900 block font-medium">{t.totalDue}</span>
                      <span className="text-[11px] text-neutral-500 block">{t.totalNote}</span>
                    </dt>
                    <dd className="font-mono text-xl sm:text-2xl font-bold text-neutral-900 whitespace-nowrap">
                      {formatMoney(subtotalAmount, currencyCode)}
                    </dd>
                  </div>
                </dl>

                <CheckoutButton checkoutUrl={checkoutUrl} disabled={isMutating || !checkoutUrl} />

                <ul className="border-t border-[#E8E2D8] pt-5 space-y-2.5 text-xs text-neutral-600">
                  <li className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#C29B4A] shrink-0" aria-hidden="true" />
                    <span>{t.trustAuthenticity}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#C29B4A] shrink-0" aria-hidden="true" />
                    <span>{t.trustWarranty}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-[#C29B4A] shrink-0" aria-hidden="true" />
                    <span>{t.trustDispatch}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                    <span>{t.trustConcierge}</span>
                  </li>
                </ul>
              </aside>
            </div>

            {pairings.length > 0 && (
              <section className="border-t border-[#E8E2D8] pt-14 sm:pt-20 space-y-8">
                <div className="text-center sm:text-start space-y-1">
                  <p className="text-[11px] font-mono tracking-[0.25em] text-[#8F6A2A] uppercase font-semibold">
                    {t.pairingsKicker}
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl text-neutral-900 font-normal">
                    {t.pairingsTitle}
                  </h2>
                </div>
                {recommendationGrid(pairings)}
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
