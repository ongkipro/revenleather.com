import React, {useState, useEffect} from 'react';
import type {MetaFunction, LoaderFunctionArgs, ActionFunctionArgs} from 'react-router';
import {useLoaderData, useFetcher} from 'react-router';
import {Analytics} from '@shopify/hydrogen';
import {Link} from '~/components/ui/LocaleLink';
import {
  Lock,
  ArrowRight,
  ShieldCheck,
  Award,
  Truck,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import {Breadcrumb} from '~/components/ui/Breadcrumb';
import {AtelierBagIcon} from '~/components/ui/AtelierBagIcon';
import {CartLineItem} from '~/components/cart/CartLineItem';
import {
  CartMilestoneBar,
  getMilestoneThresholds,
} from '~/components/cart/CartMilestoneBar';
import {OrderNotes} from '~/components/cart/OrderNotes';
import {CheckoutButton} from '~/components/cart/CheckoutButton';
import {ProductCard} from '~/components/product/ProductCard';
import {formatMoney} from '~/lib/currency';
import {formatCheckoutUrl} from '~/lib/domain';
import {extractMetaAttributesFromRequest} from '~/lib/analytics';
import {PRODUCT_CARD_FRAGMENT} from '~/lib/fragments';
import {localizeProducts} from '~/lib/pricing';
import type {CartApiQueryFragment, ProductCardFragment} from 'storefrontapi.generated';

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
    products(first: 4, sortKey: BEST_SELLING) {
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
    recommendedProducts: localizeProducts(
      recommendedData?.products?.nodes || [],
      storefront.i18n.country,
    ),
    locale: storefront.i18n,
  };
}

export async function action({request, context}: ActionFunctionArgs) {
  const {cart, storefront} = context;
  const formData = await request.formData();
  const actionType = formData.get('action');

  let result;

  switch (actionType) {
    case 'LinesAdd': {
      const linesJson = formData.get('lines') as string;
      const lines = linesJson ? JSON.parse(linesJson) : [];
      result = await cart.addLines(lines);
      break;
    }
    case 'LinesUpdate': {
      const linesJson = formData.get('lines') as string;
      const lines = linesJson ? JSON.parse(linesJson) : [];
      result = await cart.updateLines(lines);
      break;
    }
    case 'LinesRemove': {
      const lineIdsJson = formData.get('lineIds') as string;
      const lineIds = lineIdsJson ? JSON.parse(lineIdsJson) : [];
      result = await cart.removeLines(lineIds);
      break;
    }
    case 'UpdateNote': {
      const note = (formData.get('note') as string) || '';
      result = await cart.updateNote(note);
      break;
    }
    case 'UpdateDiscount': {
      const discountCodesJson = formData.get('discountCodes') as string;
      const discountCodes = discountCodesJson ? JSON.parse(discountCodesJson) : [];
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

  const metaAttrs = extractMetaAttributesFromRequest(request);
  if (metaAttrs.length > 0 && result.cart.id) {
    try {
      await cart.updateAttributes(metaAttrs, {cartId: result.cart.id});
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

  // Handle quick add from recommendations
  const handleQuickAdd = (variantId: string) => {
    fetcher.submit(
      {
        action: 'LinesAdd',
        lines: JSON.stringify([
          {
            merchandiseId: variantId,
            quantity: 1,
          },
        ]),
      },
      {action: '/cart', method: 'POST'},
    );
  };

  const formattedCheckoutUrl = formatCheckoutUrl(checkoutUrl);

  // Synchronize cart with header and drawer
  React.useEffect(() => {
    if (fetcher.data?.cart && typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('cart-updated', {detail: {cart: fetcher.data.cart}}),
      );
    }
  }, [fetcher.data?.cart]);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-neutral-900 py-8 sm:py-14 select-none">
      <Analytics.CartView />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <Breadcrumb className="mb-6 sm:mb-8" items={[{label: 'Shopping Bag'}]} />

        {/* Editorial Cart Header - Pure Typography, No Frames */}
        <header className="mb-10 sm:mb-14 border-b border-[#C29B4A]/25 pb-8 sm:pb-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-[11px] font-mono font-medium tracking-[0.28em] text-[#C29B4A] uppercase mb-3">
                ATELIER SHOPPING BAG // RESERVATIONS
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-neutral-900 font-normal tracking-tight leading-tight flex items-center gap-3">
                <span>Your Shopping Bag</span>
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
                className="inline-flex items-center gap-1.5 text-xs font-mono tracking-wider uppercase text-neutral-500 hover:text-neutral-900 underline underline-offset-4 transition-colors shrink-0"
              >
                <span>Continue Exploring Collections</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </header>

        {/* CONDITION 1: EMPTY CART STATE */}
        {lines.length === 0 ? (
          <div className="space-y-16 sm:space-y-24 py-8">
            <div className="max-w-xl mx-auto text-center space-y-6">
              <div className="w-16 h-16 rounded-none border border-neutral-300 bg-[#C29B4A]/10 text-[#8F4820] flex items-center justify-center mx-auto">
                <AtelierBagIcon className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h2 className="font-serif text-2xl sm:text-3xl text-neutral-900 font-normal">
                  Your Shopping Bag is Empty
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                  You have not placed any handcrafted pieces into your shopping bag yet. Every hide in our workshop is waiting to accompany your daily journeys.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  to="/collections/all"
                  className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#1A1614] hover:bg-[#8F4820] text-white text-xs font-mono tracking-[0.2em] uppercase transition-all duration-300 rounded-none shadow-xs active:scale-[0.99]"
                >
                  <span>Explore Curated Collections</span>
                  <ArrowRight className="w-4 h-4 text-[#C29B4A]" />
                </Link>
              </div>
            </div>

            {/* Recommended Products for Empty State */}
            {recommendedProducts.length > 0 && (
              <div className="border-t border-[#E8E2D8] pt-12 sm:pt-16 space-y-8">
                <div className="text-center sm:text-left space-y-1">
                  <span className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold block">
                    ATELIER RECOMMENDATIONS // CURATED SELECTIONS
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-neutral-900 font-normal">
                    Most Coveted Leather Pieces
                  </h3>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
                  {recommendedProducts.map((product: any) => (
                    <ProductCard
                      key={product.id}
                      product={product as ProductCardFragment}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* CONDITION 2: ACTIVE CART STATE */
          <div className="space-y-16">
            {/* 2-Column Responsive Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              {/* LEFT COLUMN: Line Items & Notes (7 cols on lg) */}
              <div className="lg:col-span-7 space-y-8">
                {/* Milestone Bar Free Gift & Shipping */}
                <CartMilestoneBar
                  subtotal={subtotalAmount}
                  currencyCode={currencyCode}
                  isDark={false}
                />

                {/* Line Items List */}
                <div className="space-y-1 divide-y divide-[#E8E2D8] border-y border-[#E8E2D8]">
                  {lines.map((line) => (
                    <div key={line.id} className="py-4">
                      <CartLineItem
                        line={line}
                        onUpdateQuantity={handleUpdateQuantity}
                        onRemove={handleRemoveLine}
                        isUpdating={isMutating}
                        isDark={false}
                      />
                    </div>
                  ))}
                </div>

                {/* Order Notes & Gift Packaging Textarea */}
                <div className="border-b border-[#E8E2D8] pb-4">
                  <OrderNotes
                    initialNote={cart?.note || ''}
                    onSaveNote={handleSaveNote}
                    isSaving={isMutating}
                    isDark={false}
                  />
                </div>

                {/* Return to Catalog Link */}
                <div className="pt-2">
                  <Link
                    to="/collections/all"
                    className="inline-flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-neutral-600 hover:text-neutral-900 transition-colors"
                  >
                    <span>← Return to Catalog</span>
                  </Link>
                </div>
              </div>

              {/* RIGHT COLUMN: Order Summary & Checkout (5 cols on lg - Sticky) */}
              <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
                <div className="border border-[#E8E2D8] bg-white/60 p-6 sm:p-8 rounded-none space-y-6">
                  <h2 className="font-serif text-xl sm:text-2xl text-neutral-900 font-normal border-b border-[#E8E2D8] pb-4">
                    Order Summary
                  </h2>

                  {/* Summary Breakdown */}
                  <div className="space-y-3.5 text-xs sm:text-sm font-light">
                    <div className="flex items-center justify-between">
                      <span className="text-neutral-600">Item Subtotal</span>
                      <span className="font-mono font-semibold text-neutral-900">
                        {formatMoney(subtotalAmount, currencyCode)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-neutral-600">1-Year Craftsman Warranty</span>
                      <span className="font-mono font-medium text-emerald-700">
                        COMPLIMENTARY
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-neutral-600">Estimated Shipping</span>
                      <span className="font-mono text-neutral-500">
                        {subtotalAmount >=
                        getMilestoneThresholds(currencyCode).tier2Shipping ? (
                          <span className="text-emerald-700 font-medium">
                            Free Worldwide Shipping
                          </span>
                        ) : (
                          'Calculated at checkout'
                        )}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-neutral-600">Transit Loss Insurance</span>
                      <span className="font-mono text-neutral-500">
                        100% Covered
                      </span>
                    </div>

                    <div className="border-t border-[#E8E2D8] pt-4 flex items-center justify-between">
                      <div>
                        <span className="font-serif text-base text-neutral-900 block font-medium">
                          Total Due
                        </span>
                        <span className="text-[11px] text-neutral-400 font-light block">
                          Includes all taxes &amp; signature unboxing packaging
                        </span>
                      </div>
                      <span className="font-mono text-xl sm:text-2xl font-bold text-neutral-900">
                        {formatMoney(subtotalAmount, currencyCode)}
                      </span>
                    </div>
                  </div>

                  {/* Primary Checkout Button Hand-off */}
                  <div className="pt-2 space-y-3">
                    <a
                      href={formattedCheckoutUrl || '#'}
                      onClick={(e) => {
                        if (!formattedCheckoutUrl || isMutating) {
                          e.preventDefault();
                        }
                      }}
                      className={`w-full h-14 bg-[#8F4820] hover:bg-[#783915] text-white font-mono tracking-[0.2em] uppercase rounded-none shadow-xs text-xs sm:text-sm flex items-center justify-center gap-2.5 transition-all duration-300 cursor-pointer ${
                        isMutating || !formattedCheckoutUrl
                          ? 'opacity-40 pointer-events-none'
                          : 'active:scale-[0.98]'
                      }`}
                    >
                      <Lock className="w-4 h-4 text-[#C29B4A]" />
                      <span>Proceed to Secure Checkout</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>

                    <div className="flex items-center justify-center gap-1.5 text-[11px] font-mono text-neutral-500 text-center">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Official 256-Bit SSL Encrypted Shopify Checkout</span>
                    </div>
                  </div>

                  {/* Trust Guarantees Checklist */}
                  <div className="border-t border-[#E8E2D8] pt-5 space-y-2.5 text-xs text-neutral-600 font-light">
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#C29B4A] shrink-0" />
                      <span>100% Full-Grain Natural Leather Authenticity Guarantee</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#C29B4A] shrink-0" />
                      <span>1-Year Comprehensive Stitching &amp; Hardware Warranty</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-[#C29B4A] shrink-0" />
                      <span>Fully Insured Worldwide Priority Dispatch</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Atelier Concierge &amp; Customer Care Support</span>
                    </div>
                  </div>

                  {/* Payment Badges Monochromatic */}
                  <div className="border-t border-[#E8E2D8] pt-4 text-center space-y-2">
                    <span className="text-[10px] font-mono tracking-wider text-neutral-400 uppercase block">
                      Guaranteed Safe Checkout
                    </span>
                    <div className="flex flex-wrap items-center justify-center gap-1.5 text-[10px] font-mono text-neutral-600">
                      {['Visa', 'Mastercard', 'AMEX', 'Apple Pay', 'Google Pay', 'Shop Pay', 'PayPal'].map((method) => (
                        <span key={method} className="px-2 py-0.5 rounded-none font-mono text-[9px] uppercase tracking-wider bg-black/[0.04]">
                          {method}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recommended Pairings at Bottom of Active Cart */}
            {recommendedProducts.length > 0 && (
              <div className="border-t border-[#E8E2D8] pt-14 sm:pt-20 space-y-8">
                <div className="text-center sm:text-left space-y-1">
                  <span className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold block">
                    COMPLEMENTARY PIECES // ATELIER PAIRINGS
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-neutral-900 font-normal">
                    Complete Your Carry Collection
                  </h3>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
                  {recommendedProducts.map((product: any) => (
                    <ProductCard
                      key={product.id}
                      product={product as ProductCardFragment}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
