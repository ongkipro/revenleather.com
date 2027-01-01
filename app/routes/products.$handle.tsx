import React, {useState, useEffect, useRef} from 'react';
import type {MetaFunction, LoaderFunctionArgs, ActionFunctionArgs} from 'react-router';
import {useLoaderData, useFetcher, useLocation, useSearchParams} from 'react-router';
import {Analytics} from '@shopify/hydrogen';
import {Link} from '~/components/ui/LocaleLink';
import {ProductGallery} from '~/components/product/ProductGallery';
import {VariantSelector} from '~/components/product/VariantSelector';
import {LaserEngravingCustomizer} from '~/components/product/LaserEngravingCustomizer';
import {ENGRAVING_SECTION, EngravingShowcase} from '~/components/product/EngravingShowcase';
import {ObjectionBadges, GIFT_KEYS} from '~/components/product/ObjectionBadges';
import {ProductAccordions} from '~/components/product/ProductAccordions';
import {Price} from '~/components/ui/Price';
import {Button} from '~/components/ui/Button';
import {Breadcrumb} from '~/components/ui/Breadcrumb';
import {
  Check,
  Minus,
  Plus,
  ArrowRight,
  Lock,
} from 'lucide-react';
import {AtelierBagIcon} from '~/components/ui/AtelierBagIcon';
import {PRODUCT_CARD_FRAGMENT} from '~/lib/fragments';
import {StructuredData} from '~/components/seo/StructuredData';
import {generateProductSchema, generateBreadcrumbSchema} from '~/lib/seo';
import {getShippingRule} from '~/lib/shipping';
import {getAttributionAttributes, withCheckoutClickId} from '~/lib/analytics';
import {acceptReplacementCart, cartClientAction, hasCartError} from '~/lib/cart-result';
import {announceCart} from '~/lib/use-cart';
import {CartError} from '~/components/cart/CartError';
import {cleanEngraving, engravingOffer} from '~/lib/engraving';
import {giftPackingNote} from '~/lib/packing';
import {formatMoney} from '~/lib/currency';
import {ProductCard} from '~/components/product/ProductCard';
import {formatCheckoutUrl} from '~/lib/checkout-url';
import {throwMissing, throwOutage} from '~/lib/storefront-errors';
import {getBaseUrl, getBrandLogoUrl, getHreflangLinks} from '~/lib/domain';
import {StickyMobileBuyBar} from '~/components/product/StickyMobileBuyBar';
import {getOptimizedShopifyImage, getShopifySrcSet, lacksOwnPhoto, leadWithVariantPhoto} from '~/lib/images';
import {getTranslations} from '~/lib/translations';
import {useUi} from '~/lib/ui-strings';
import type {LanguageCode} from '~/lib/i18n';
import type {CartLineInput} from '@shopify/hydrogen/storefront-api-types';
import type {ProductCardFragment} from 'storefrontapi.generated';

/** The variant named in ?variant=, by full or numeric ID. */
const findVariant = (variants: any[], param?: string | null) =>
  param ? variants.find((v) => v.id === param || v.id.endsWith(`/${param}`)) : undefined;

export const meta: MetaFunction<typeof loader> = ({data, location}) => {
  if (!data?.product) {
    return [
      {title: 'Product Not Found - Reven Leather'},
      {name: 'description', content: 'Handcrafted leather piece could not be found.'},
      {name: 'robots', content: 'noindex, nofollow'},
    ];
  }

  const {product} = data;
  const isID = data?.locale?.language === 'ID';
  const isAR = data?.locale?.language === 'AR';
  const rawTitle = product.title.replace(/^Reven\s+/i, '');
  const adminSeoTitle = product.seo?.title?.trim().replace(/\s*\|\s*/g, ' - ');
  const adminSeoDesc = product.seo?.description?.trim();
  const seoTitle =
    adminSeoTitle ||
    (isID
      ? `${rawTitle} - Kulit Sapi Asli Full-Grain - Reven Leather`
      : isAR
        ? `${rawTitle} - جلد بقري طبيعي كامل الحبيبات - ريفين ليذر`
        : `${rawTitle} - Handcrafted Full-Grain Leather - Reven Leather`);

  const seoDesc =
    adminSeoDesc ||
    (isID
      ? `Miliki ${rawTitle} buatan tangan dari 100% kulit sapi asli full-grain oleh pengrajin Malang. Dilengkapi garansi resmi 1 tahun dan kotak eksklusif.`
      : isAR
        ? `اكتشف ${rawTitle} المصنوع يدوياً من جلد البقر الطبيعي كامل الحبيبات 100% لدى ريفين ليذر مع ضمان الحرفية الرسمي لمدة عام وصندوق هدايا فاخر.`
        : `Discover the ${rawTitle} handcrafted from 100% full-grain cowhide leather by Reven Leather. Includes a 1-year warranty and complimentary gift box.`);

  const baseUrl = getBaseUrl(undefined, data?.locale?.country, data?.locale?.language);
  const canonicalUrl = `${baseUrl}/products/${product.handle}`;
  const ogImage =
    product.featuredImage?.url ||
    product.images?.nodes?.[0]?.url ||
    getBrandLogoUrl(baseUrl);
  // The gallery opens on this photo, so it is the one worth preloading.
  const variants = product.variants?.nodes || [];
  const leadPhoto =
    (findVariant(variants, new URLSearchParams(location.search).get('variant')) || variants[0])?.image?.url ||
    ogImage;
  const minPrice = product.priceRange?.minVariantPrice?.amount;
  const currencyCode =
    product.priceRange?.minVariantPrice?.currencyCode || 'USD';

  return [
    {title: seoTitle},
    {name: 'description', content: seoDesc},
    {tagName: 'link', rel: 'canonical', href: canonicalUrl},
    ...getHreflangLinks(`/products/${product.handle}`),
    {name: 'robots', content: 'index, follow, max-image-preview:large'},
    {property: 'og:title', content: seoTitle},
    {property: 'og:description', content: seoDesc},
    {property: 'og:type', content: 'product'},
    {property: 'og:url', content: canonicalUrl},
    {property: 'og:image', content: ogImage},
    {property: 'og:image:alt', content: product.featuredImage?.altText || rawTitle},
    {property: 'og:site_name', content: 'Reven Leather'},
    {property: 'og:locale', content: isID ? 'id_ID' : isAR ? 'ar_AR' : 'en_US'},
    ...(minPrice
      ? [
          {property: 'product:price:amount', content: minPrice},
          {property: 'product:price:currency', content: currencyCode},
        ]
      : []),
    {
      property: 'product:availability',
      content: product.availableForSale ? 'in stock' : 'out of stock',
    },
    {property: 'product:condition', content: 'new'},
    {name: 'twitter:card', content: 'summary_large_image'},
    {name: 'twitter:title', content: seoTitle},
    {name: 'twitter:description', content: seoDesc},
    {name: 'twitter:image', content: ogImage},
    ...(leadPhoto.includes('cdn.shopify.com')
      ? [
          {
            tagName: 'link' as const,
            rel: 'preload',
            as: 'image',
            href: getOptimizedShopifyImage(leadPhoto, 720),
            // Same widths as the gallery, or a sharp phone screen downloads the photo twice.
            imageSrcSet: getShopifySrcSet(leadPhoto, [360, 540, 720, 960]),
            imageSizes: '(min-width: 1024px) 30vw, 100vw',
            fetchPriority: 'high',
            type: 'image/webp',
          },
        ]
      : []),
  ];
};

const PRODUCT_DETAIL_QUERY = `#graphql
  query ProductDetail(
    $handle: String!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      id
      title
      handle
      tags
      vendor
      productType
      category {
        name
      }
      descriptionHtml
      availableForSale
      collections(first: 5) {
        nodes {
          id
          title
          handle
        }
      }
      priceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
      compareAtPriceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
      featuredImage {
        id
        url
        altText
        width
        height
      }
      images(first: 20) {
        nodes {
          id
          url
          altText
          width
          height
        }
      }
      variants(first: 20) {
        nodes {
          id
          title
          sku
          availableForSale
          price {
            amount
            currencyCode
          }
          compareAtPrice {
            amount
            currencyCode
          }
          selectedOptions {
            name
            value
          }
          image {
            id
            url
            altText
            width
            height
          }
        }
      }
      seo {
        title
        description
      }
      freeGift: metafield(namespace: "reven", key: "free_gift") {
        value
      }
      freeEngraving: metafield(namespace: "reven", key: "free_engraving") {
        value
      }
    }
    engraving: product(handle: "grafir-nama") {
      variants(first: 1) {
        nodes {
          id
          availableForSale
          price {
            amount
            currencyCode
          }
        }
      }
    }
    recommendedProducts: products(first: 8, sortKey: BEST_SELLING, query: "tag_not:addon") {
      nodes {
        ...ProductCard
      }
    }
  }
  ${PRODUCT_CARD_FRAGMENT}
` as const;

export async function loader({params, context}: LoaderFunctionArgs) {
  const {handle} = params;
  const {storefront} = context;

  if (!handle) {
    throw new Response('Product handle required', {status: 400});
  }

  const variables = {
    handle,
    country: storefront.i18n.country,
    language: storefront.i18n.language,
  };
  let data = await storefront
    .query(PRODUCT_DETAIL_QUERY, {variables, cache: storefront.CacheLong()})
    .catch(throwOutage);
  // A cached miss would hide a new or renamed product for hours: ask Shopify again.
  if (!data?.product) {
    data = await storefront
      .query(PRODUCT_DETAIL_QUERY, {variables, cache: storefront.CacheNone()})
      .catch(throwOutage);
  }

  const product = data?.product;

  if (!product) throwMissing(data, 'Product not found');

  const rawRecommendations = (data?.recommendedProducts?.nodes || []) as ProductCardFragment[];
  const relatedProducts = rawRecommendations
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return {
    product,
    engraving: data.engraving?.variants.nodes.find((v) => v.availableForSale) ?? null,
    relatedProducts,
    locale: storefront.i18n,
  };
}

const ADD_CONTEXT_QUERY = `#graphql
  query AddToCartContext($variantId: ID!, $country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    variant: node(id: $variantId) {
      ... on ProductVariant {
        product {
          tags
          freeGift: metafield(namespace: "reven", key: "free_gift") {
            value
          }
          freeEngraving: metafield(namespace: "reven", key: "free_engraving") {
            value
          }
        }
      }
    }
    engraving: product(handle: "grafir-nama") {
      variants(first: 1) {
        nodes {
          id
          availableForSale
          price {
            amount
            currencyCode
          }
        }
      }
    }
  }
` as const;


export async function action({request, context}: ActionFunctionArgs) {
  const {cart, storefront} = context;
  const formData = await request.formData();

  const intent = (formData.get('intent') as string) || 'add_to_cart';
  const merchandiseId = formData.get('merchandiseId') as string;
  const quantity = parseInt((formData.get('quantity') as string) || '1', 10);
  const engravingName = formData.get('engravingName') as string;
  if (!/^gid:\/\/shopify\/ProductVariant\/\d+$/.test(merchandiseId || '') || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
    return Response.json({cart: null, success: false, userErrors: [{message: 'Invalid item'}]}, {status: 400});
  }

  const engraving = cleanEngraving(engravingName?.trim() ?? '').trim();

  // Gift and engraving eligibility come from the product metafields (server-side), so the
  // order tells the packing team exactly what to do whatever the client sent.
  // Engraving is offered only on the 33 models with a validated engraving position; free or paid
  // follows engravingOffer().
  const {variant, engraving: engravingProduct} = await storefront.query(ADD_CONTEXT_QUERY, {
    variables: {
      variantId: merchandiseId,
      country: storefront.i18n.country,
      language: storefront.i18n.language,
    },
    cache: storefront.CacheShort(),
  });
  const productRules = variant && 'product' in variant ? variant.product : null;
  const giftNote = giftPackingNote(productRules?.freeGift?.value);
  const offer = engravingOffer(productRules);

  // Resolved here, so the client cannot send another variant or skip the fee.
  const engravingVariant =
    offer === 'paid' ? engravingProduct?.variants.nodes.find((v) => v.availableForSale) : undefined;

  if (engraving && offer !== 'free' && !engravingVariant) {
    return Response.json(
      {cart: null, success: false, userErrors: [{message: 'Engraving is not available for this product'}]},
      {status: 400},
    );
  }
  const attributes: Array<{key: string; value: string}> = [];
  if (giftNote) attributes.push({key: '_bonus', value: giftNote});
  if (engraving) {
    attributes.push({key: '_grafir_nama', value: engraving}, {key: '_grafir', value: engravingVariant ? 'Berbayar' : 'Gratis'});
    // Without a fee line, this is what shows the shopper the name at checkout.
    if (!engravingVariant) attributes.push({key: storefront.i18n.language === 'ID' ? 'Gratis grafir nama' : 'Free name engraving', value: engraving});
  }

  const lines: CartLineInput[] = [{merchandiseId, quantity, attributes}];
  if (engraving && engravingVariant) {
    lines.push({
      merchandiseId: engravingVariant.id,
      quantity,
      parent: {merchandiseId},
      attributes: [{key: storefront.i18n.language === 'ID' ? 'Nama' : 'Name', value: engraving}],
    });
  }

  // The buy sheet pays for this item alone: a cart of its own, no cookie, the shopper's bag stays as it is.
  if (intent === 'checkout_only') {
    const direct = await cart.create({
      lines,
      buyerIdentity: {countryCode: storefront.i18n.country},
      attributes: getAttributionAttributes(request),
    });
    const created = direct?.cart?.lines?.nodes ?? [];
    if (!direct?.cart?.checkoutUrl || created.length !== lines.length || created.some((line) => line.quantity !== quantity) || direct.userErrors?.length) {
      console.error('Direct checkout cart failed:', JSON.stringify(direct?.userErrors));
      return Response.json({success: false, userErrors: direct?.userErrors ?? []}, {status: 400});
    }
    return Response.json({
      success: true,
      redirectTo: withCheckoutClickId(formatCheckoutUrl(direct.cart.checkoutUrl), request.headers.get('cookie')),
    });
  }

  const result = acceptReplacementCart(
    await cart.addLines(lines),
  );

  if (!result?.cart?.id) {
    console.error('cart.addLines failed or returned null cart:', JSON.stringify(result));
    return Response.json(
      {
        cart: null,
        userErrors: result?.userErrors || [{message: 'Unable to add piece to bag'}],
        success: false,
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
      console.error('Failed to sync cart buyerIdentity on PDP action:', e);
    }
  }

  const attributionAttrs = getAttributionAttributes(request);
  if (attributionAttrs.length > 0 && result.cart.id) {
    try {
      const saved = await cart.updateAttributes(attributionAttrs, {cartId: result.cart.id});
      if (saved.userErrors?.length) console.error('Cart attribution rejected:', saved.userErrors);
    } catch (e) {
      // Non-fatal: the shopper's cart is already saved.
      console.error('Failed to save cart attribution:', e);
    }
  }

  const headers = cart.setCartId(result.cart.id);
  const fullCart = result.cart?.lines?.nodes
    ? result.cart
    : await cart.get({cartId: result.cart.id});

  if (intent === 'buy_now' && !result.userErrors?.length) {
    const checkoutUrl = withCheckoutClickId(
      formatCheckoutUrl(result.cart.checkoutUrl),
      request.headers.get('cookie'),
    );
    return Response.json(
      {
        cart: fullCart || result.cart,
        userErrors: result.userErrors,
        success: !result.userErrors || result.userErrors.length === 0,
        redirectTo: checkoutUrl,
      },
      {status: 200, headers},
    );
  }

  return Response.json(
    {
      cart: fullCart || result.cart,
      userErrors: result.userErrors,
      success: !result.userErrors || result.userErrors.length === 0,
    },
    {status: 200, headers},
  );
}

export const clientAction = cartClientAction;

export function resolveProductCollection(product: {
  title?: string;
  handle?: string;
  productType?: string;
  collections?: {nodes?: Array<{title: string; handle: string}>};
}) {
  // 1. If product has explicit collections from Shopify, pick the specific one
  if (product.collections?.nodes?.length) {
    const specific = product.collections.nodes.find(
      (c) =>
        c.handle !== 'all' &&
        c.handle !== 'frontpage' &&
        c.handle !== 'semua-produk' &&
        !c.title.toLowerCase().includes('all') &&
        !c.title.toLowerCase().includes('semua'),
    );
    if (specific) {
      return {title: specific.title, handle: specific.handle};
    }
  }

  // 2. Resolve matching category collection based on keywords
  const text = `${product.title || ''} ${product.handle || ''} ${product.productType || ''}`.toLowerCase();

  if (text.includes('clutch') || text.includes('handbag') || text.includes('hand bag')) {
    return {title: 'Clutches & Daily Pouches', handle: 'handbag-clutch'};
  }
  if (text.includes('sling') || text.includes('selempang') || text.includes('crossbody')) {
    return {title: 'Crossbody & Sling Bags', handle: 'sling-bag'};
  }
  if (text.includes('dompet') || text.includes('wallet') || text.includes('bifold') || text.includes('card holder') || text.includes('cardholder')) {
    return {title: 'Wallets & Cardholders', handle: 'dompet-wallet'};
  }
  if (text.includes('ransel') || text.includes('backpack') || text.includes('carrier') || text.includes('osiris') || text.includes('daypack')) {
    return {title: 'Backpacks & Rucksacks', handle: 'backpack-tas-ransel'};
  }
  if (text.includes('waist') || text.includes('tas pinggang') || text.includes('chest bag')) {
    return {title: 'Waist & Hip Packs', handle: 'waist-bag'};
  }
  if (text.includes('ikat pinggang') || text.includes('belt') || text.includes('gesper') || text.includes('sabuk')) {
    return {title: 'Full-Grain Leather Belts', handle: 'ikat-pinggang-belt'};
  }
  if (text.includes('laptop') || text.includes('sleeve') || text.includes('macbook')) {
    return {title: 'Leather Laptop Sleeves', handle: 'laptop-sleeve'};
  }
  if (text.includes('tote') || text.includes('totebag')) {
    return {title: 'Leather Totes & Carryalls', handle: 'totebag'};
  }
  if (text.includes('id card') || text.includes('gantungan') || text.includes('balm') || text.includes('perawatan') || text.includes('care')) {
    return {title: 'Leather Accessories & Care', handle: 'aksesoris-kulit'};
  }

  return {title: 'All Collections', handle: 'all'};
}

export default function ProductDetailRoute() {
  const {product, engraving, relatedProducts = [], locale} = useLoaderData<typeof loader>();
  const offer = engravingOffer(product);
  const engravingFee =
    offer === 'paid' && engraving ? formatMoney(engraving.price.amount, engraving.price.currencyCode) : null;
  const canEngrave = offer === 'free' || engravingFee !== null;
  const rawLang = locale?.language ? String(locale.language).toUpperCase() : 'EN';
  const currentLanguage: LanguageCode =
    rawLang === 'ID' ? 'ID' : rawLang === 'AR' ? 'AR' : 'EN';
  const t = getTranslations(currentLanguage);
  const ui = useUi();
  const fetcher = useFetcher<{
    success?: boolean;
    cart?: any;
    redirectTo?: string;
    userErrors?: unknown[];
  }>();

  const relatedCollection = resolveProductCollection(product as any);

  const [searchParams] = useSearchParams();
  const variantParam = searchParams.get('variant');
  // Changes on every link click. Picking a colour rewrites ?variant= outside React Router,
  // so a link back to the first variant would otherwise look like no change.
  const {key: locationKey} = useLocation();

  const [quantity, setQuantity] = useState(1);

  const variants = product.variants?.nodes || [];
  const resolveInitialVariant = () => {
    return (
      findVariant(variants, variantParam) ||
      variants[0] || {
        id: '',
        title: 'Default',
        availableForSale: true,
        price: {amount: '0', currencyCode: 'USD'},
      }
    );
  };

  const [selectedVariant, setSelectedVariant] = useState(resolveInitialVariant);

  // The chosen colour's photo leads the phone slider and the desktop grid, so index 0 is always that photo.
  const productImages = product.images?.nodes || [];
  const images = leadWithVariantPhoto(productImages, selectedVariant?.image?.id);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Laser Engraving State
  const [engravingEnabled, setEngravingEnabled] = useState(false);
  const [engravedName, setEngravedName] = useState('');
  const [engravingError, setEngravingError] = useState<string | null>(null);

  const [showAddedFeedback, setShowAddedFeedback] = useState(false);
  const [addFailed, setAddFailed] = useState(false);

  // Gallery Expand state
  const [isGalleryExpanded, setIsGalleryExpanded] = useState(false);

  // Sticky Mobile Buy Bar: show only after main buy box scrolls above top of viewport
  const buyBoxRef = useRef<HTMLDivElement>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [isInputFocused, setIsInputFocused] = useState(false);

  // Reset product-specific state on client-side navigation while respecting ?variant=
  useEffect(() => {
    const initialVariant = resolveInitialVariant();
    setSelectedVariant(initialVariant);
    setQuantity(1);
    setActiveImageIndex(0);
    setIsGalleryExpanded(false);
    setEngravingEnabled(false);
    setEngravedName('');
    setEngravingError(null);
    setShowAddedFeedback(false);
    setAddFailed(false);
    setShowStickyBar(false);
    window.scrollTo(0, 0);
  }, [product.id]);

  // Synchronize selectedVariant when ?variant= changes via client-side link on the same PDP
  useEffect(() => {
    const matched = findVariant(variants, variantParam);
    if (matched && matched.id !== selectedVariant?.id) {
      setSelectedVariant(matched);
      setActiveImageIndex(0);
    }
  }, [variantParam, product.id, locationKey]);

  useEffect(() => {
    const el = buyBoxRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => {
      setShowStickyBar(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [product.id]);

  // Hide the sticky bottom bar while a text input has focus (iOS virtual keyboard).
  useEffect(() => {
    const isTextEntry = (el: EventTarget | null) =>
      el instanceof HTMLTextAreaElement ||
      (el instanceof HTMLInputElement &&
        !['checkbox', 'radio', 'button', 'submit', 'reset', 'range'].includes(el.type));
    const onFocusIn = (e: FocusEvent) => {
      if (isTextEntry(e.target)) setIsInputFocused(true);
    };
    const onFocusOut = (e: FocusEvent) => {
      if (!isTextEntry(e.target)) return;
      queueMicrotask(() => setIsInputFocused(isTextEntry(document.activeElement)));
    };
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    return () => {
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  // Variant switching: update active photo & ?variant= query parameter cleanly
  const handleSelectVariant = (variant: typeof selectedVariant) => {
    setSelectedVariant(variant);
    setActiveImageIndex(0);

    if (typeof window !== 'undefined' && variant.id) {
      const shortId = variant.id.split('/').pop() || variant.id;
      const url = new URL(window.location.href);
      url.searchParams.set('variant', shortId);
      window.history.replaceState(null, '', `${url.pathname}${url.search}`);
    }
  };

  // Redirect to checkout when Buy Now completes, or open Cart Drawer on Add to Cart
  useEffect(() => {
    const failed = hasCartError(fetcher.data);
    setAddFailed(failed);
    if (failed) setShowAddedFeedback(false);
    if (fetcher.data?.redirectTo) {
      window.location.href = fetcher.data.redirectTo;
    } else if (fetcher.data?.success && fetcher.data?.cart) {
      setShowAddedFeedback(true);
      announceCart(fetcher.data.cart);
      window.dispatchEvent(new Event('open-cart'));
      const timer = setTimeout(() => {
        setShowAddedFeedback(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [fetcher.data]);

  const isBuyingNow =
    fetcher.state === 'submitting' &&
    fetcher.formData?.get('intent') === 'buy_now';
  const isAdding =
    fetcher.state === 'submitting' &&
    fetcher.formData?.get('intent') !== 'buy_now';
  const isAvailable = selectedVariant.availableForSale;

  const emptyEngravingMessage =
    currentLanguage === 'ID'
      ? 'Masukkan nama atau inisial untuk grafir, atau matikan opsi grafir.'
      : currentLanguage === 'AR'
        ? 'يرجى إدخال الاسم أو الحروف للنقش، أو إلغاء تفعيل خيار النقش.'
        : 'Please enter the name or initials to engrave, or untick engraving.';

  const validateEngravingBeforeSubmit = () => {
    if (engravingEnabled && !engravedName.trim()) {
      setEngravingError(emptyEngravingMessage);
      const inputEl = document.getElementById('engraving-name');
      inputEl?.scrollIntoView({behavior: 'smooth', block: 'center'});
      inputEl?.focus();
      return false;
    }
    setEngravingError(null);
    return true;
  };

  const handleAddToCart = () => {
    if (!isAvailable || !selectedVariant.id) return;
    if (!validateEngravingBeforeSubmit()) return;

    fetcher.submit(
      {
        intent: 'add_to_cart',
        merchandiseId: selectedVariant.id,
        quantity: quantity.toString(),
        engravingName: engravingEnabled ? engravedName : '',
      },
      {method: 'POST'},
    );
  };

  const handleBuyNow = () => {
    if (!isAvailable || !selectedVariant.id) return;
    if (!validateEngravingBeforeSubmit()) return;

    fetcher.submit(
      {
        intent: 'buy_now',
        merchandiseId: selectedVariant.id,
        quantity: quantity.toString(),
        engravingName: engravingEnabled ? engravedName : '',
      },
      {method: 'POST'},
    );
  };

  const priceAmount = parseFloat(selectedVariant.price.amount);
  const compareAtPriceAmount = selectedVariant.compareAtPrice
    ? parseFloat(selectedVariant.compareAtPrice.amount)
    : undefined;

  const baseUrl = getBaseUrl(undefined, locale?.country, locale?.language);

  const productUrl = `${baseUrl}/products/${product.handle}`;
  const productSchema = generateProductSchema({
    title: product.title.replace(/^Reven\s+/i, ''),
    description: product.seo?.description || undefined,
    url: productUrl,
    images: productImages.map((img: any) => img?.url || '').filter(Boolean),
    productGroupId: product.id.split('/').pop() || product.handle,
    category: product.category?.name || undefined,
    country: locale?.country || 'US',
    shipping: getShippingRule(selectedVariant.price.currencyCode),
    variants: (product.variants?.nodes || []).map((v: any) => ({
      sku: v.sku,
      title: v.title,
      price: parseFloat(v.price.amount),
      currency: v.price.currencyCode,
      availableForSale: v.availableForSale,
      url: `${productUrl}?variant=${v.id.split('/').pop()}`,
      image: v.image?.url,
      color: v.selectedOptions?.find((o: any) => /^(colou?r|warna|اللون|لون)$/i.test(o.name))?.value,
    })),
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    {
      name: currentLanguage === 'ID' ? 'Beranda' : currentLanguage === 'AR' ? 'الرئيسية' : 'Home',
      url: baseUrl,
    },
    {
      name: relatedCollection.title,
      url: `${baseUrl}/collections/${relatedCollection.handle}`,
    },
    {
      name: product.title.replace(/^Reven\s+/i, ''),
      url: `${baseUrl}/products/${product.handle}`,
    },
  ]);

  return (
    <div className="min-h-screen bg-canvas">
      <Analytics.ProductView
        data={{
          products: [
            {
              id: product.id,
              title: product.title,
              price: selectedVariant.price.amount || '0',
              vendor: product.vendor,
              variantId: selectedVariant.id || '',
              variantTitle: selectedVariant.title || '',
              quantity: 1,
            },
          ],
        }}
      />
      <StructuredData schema={[productSchema as any, breadcrumbSchema as any]} />
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-2.5 sm:py-5">
        <Breadcrumb
          items={[
            {
              label: relatedCollection.title,
              to: `/collections/${relatedCollection.handle}`,
            },
            {
              label: product.title.replace(/^Reven\s+/i, ''),
            },
          ]}
        />
      </div>

      {/* Main PDP Grid: Gallery (Left) & Buy Box (Right) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-12 items-start relative">
          {/* Left Column: Gallery (7 cols on lg) */}
          <div className="lg:col-span-7 flex flex-col relative">
            <ProductGallery
              images={images}
              title={product.title.replace(/^Reven\s+/i, '')}
              activeImageIndex={activeImageIndex}
              onSelectImage={setActiveImageIndex}
              isExpanded={isGalleryExpanded}
              onToggleExpand={setIsGalleryExpanded}
              colorNotPictured={
                lacksOwnPhoto(selectedVariant, product.featuredImage?.id)
                  ? selectedVariant.title
                  : undefined
              }
            />
          </div>

          {/* Right Column: Product Info & Commerce Controls (5 cols on lg - CSS Sticky) */}
          <div className="lg:col-span-5 flex flex-col space-y-5 pt-1 lg:pt-0 lg:sticky lg:top-24 lg:self-start">
            {/* Brand Heritage Kicker */}
            <div className="flex items-center gap-2 mb-1 whitespace-nowrap overflow-hidden">
              <span className="hidden sm:inline text-xs font-sans tracking-[0.14em] uppercase text-accent-cognac font-semibold shrink-0">
                {ui.pdpKicker}
              </span>
              <span className="hidden sm:inline text-border-strong shrink-0" aria-hidden="true">
                •
              </span>
              <span className="text-xs font-sans tracking-[0.12em] uppercase font-semibold sm:font-normal text-accent-cognac sm:text-text-muted shrink-0 truncate">
                {ui.pdpOrigin}
              </span>
            </div>

            {/* Product Title */}
            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-text-primary font-normal tracking-[-0.015em] leading-tight mb-2">
              {product.title.replace(/^Reven\s+/i, '')}
            </h1>

            {/* Pricing Matrix */}
            <div className="flex items-center gap-3 mb-3">
              <Price
                amount={priceAmount}
                compareAtAmount={compareAtPriceAmount}
                currencyCode={selectedVariant.price?.currencyCode || 'USD'}
                size="xl"
              />
            </div>

            {/* Variant Selector */}
            <VariantSelector
              variants={variants}
              selectedVariant={selectedVariant}
              onSelectVariant={handleSelectVariant}
              labels={{
                select: t.product.selectColor,
                inStock: t.product.inStock,
                soldOut: t.product.soldOut,
              }}
            />

            {/* Laser Name Engraving Customizer */}
            {canEngrave && (
              <div id="engraving-option" className="my-2 scroll-mt-24">
                <LaserEngravingCustomizer
                  fee={engravingFee}
                  enabled={engravingEnabled}
                  onToggle={(next) => {
                    setEngravingEnabled(next);
                    if (!next) setEngravingError(null);
                  }}
                  engravedName={engravedName}
                  onNameChange={(val) => {
                    setEngravedName(val);
                    if (val.trim()) setEngravingError(null);
                  }}
                  error={engravingError}
                  language={currentLanguage}
                  onSeeExample={
                    offer === 'free'
                      ? () => document.getElementById(ENGRAVING_SECTION)?.scrollIntoView()
                      : undefined
                  }
                />
              </div>
            )}

            {/* Primary Buy Box Container */}
            <div id="main-buy-box" ref={buyBoxRef} className="pt-3 space-y-3">
              {/* Row 1: Quantity Capsule + Add to Bag */}
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="flex items-center justify-between w-32 sm:w-36 h-12 sm:h-13 px-1 rounded-none border border-border-strong bg-white text-text-primary select-none shrink-0">
                  <button
                    type="button"
                    disabled={quantity <= 1 || !isAvailable}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label={ui.decreaseQty}
                    className="w-11 h-11 rounded-none flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-surface transition-colors disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-semibold text-sm sm:text-base font-mono tabular-nums w-8 text-center">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    disabled={quantity >= 99 || !isAvailable}
                    onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                    aria-label={ui.increaseQty}
                    className="w-11 h-11 rounded-none flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-surface transition-colors disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to Bag Button */}
                <Button
                  type="button"
                  disabled={!isAvailable}
                  isLoading={isAdding}
                  onClick={handleAddToCart}
                  variant="outline"
                  size="lg"
                  className="group flex-1 h-12 sm:h-13 px-2 sm:px-8 rounded-none border border-[#1A1614] bg-transparent text-[#1A1614] hover:bg-[#1A1614] hover:text-canvas font-sans font-medium tracking-[0.06em] sm:tracking-[0.12em] text-xs uppercase flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <AtelierBagIcon className="w-4 h-4 hidden sm:block" />
                  <span>
                    {isAdding
                      ? t.product.addingToBag
                      : isAvailable
                        ? t.product.addToBag
                        : t.product.soldOut}
                  </span>
                </Button>
              </div>

              {/* Row 2: Buy Now (Direct Checkout Full-Width) */}
              <Button
                type="button"
                disabled={!isAvailable}
                isLoading={isBuyingNow}
                onClick={handleBuyNow}
                variant="primary"
                size="lg"
                className="w-full h-12 sm:h-13 bg-accent-cognac hover:bg-accent-cognac-hover text-white font-sans font-medium tracking-[0.12em] text-xs uppercase rounded-none flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Lock className="w-4 h-4 text-[#E5BA82]" />
                <span>
                  {isBuyingNow
                    ? t.product.addingToBag
                    : isAvailable
                      ? currentLanguage === 'ID'
                        ? 'Beli Sekarang'
                        : currentLanguage === 'AR'
                          ? 'الشراء الآن'
                          : 'Buy Now'
                      : t.product.soldOut}
                </span>
                <ArrowRight className="w-4 h-4 rtl:-scale-x-100" />
              </Button>

              <CartError show={addFailed && fetcher.state === 'idle'} />

              {showAddedFeedback && (
                <div className="py-2.5 px-0 flex items-center justify-between text-xs font-sans text-text-primary">
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-none bg-accent-cognac/15 text-accent-cognac flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[2.5]" />
                    </span>
                    <span className="text-text-secondary">
                      {selectedVariant.title &&
                      !selectedVariant.title.toLowerCase().includes('default')
                        ? `${selectedVariant.title} • `
                        : ''}
                      {currentLanguage === 'ID'
                        ? 'Berhasil ditambahkan ke keranjang'
                        : currentLanguage === 'AR'
                          ? 'تمت الإضافة إلى حقيبة التسوق'
                          : 'Added to your bag'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => window.dispatchEvent(new Event('open-cart'))}
                    className="min-h-7 text-xs font-sans uppercase tracking-[0.1em] text-text-primary hover:text-accent-cognac underline underline-offset-4 cursor-pointer font-medium"
                  >
                    {t.cart.bagTitle}{' '}
                    <span
                      aria-hidden="true"
                      className="inline-block rtl:-scale-x-100"
                    >
                      →
                    </span>
                  </button>
                </div>
              )}
            </div>

            {/* In-Place Objection Snapping Badges */}
            <ObjectionBadges
              currencyCode={selectedVariant.price?.currencyCode || 'USD'}
              language={currentLanguage}
              freeGift={product.freeGift?.value}
            />

            {/* Collapsible Accordions (Specs, Capacity, Free Gift, Warranty) */}
            <ProductAccordions
              descriptionHtml={product.descriptionHtml}
              language={currentLanguage}
              giftLabel={
                product.freeGift?.value && product.freeGift.value in GIFT_KEYS
                  ? ui[GIFT_KEYS[product.freeGift.value as keyof typeof GIFT_KEYS]]
                  : undefined
              }
            />

            {/* Product meta: facts already in Shopify, same values as the Product JSON-LD */}
            <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 pt-2 text-xs text-text-secondary">
              {selectedVariant.sku ? (
                <>
                  <dt className="font-sans font-medium uppercase tracking-[0.12em] text-text-muted">
                    {ui.metaSku}
                  </dt>
                  <dd
                    className="font-mono tabular-nums text-text-primary"
                    translate="no"
                  >
                    {selectedVariant.sku}
                  </dd>
                </>
              ) : null}
              <dt className="font-sans font-medium uppercase tracking-[0.12em] text-text-muted">
                {ui.metaCategory}
              </dt>
              <dd>
                <Link
                  to={`/collections/${relatedCollection.handle}`}
                  className="text-text-primary underline underline-offset-4 hover:text-accent-cognac"
                >
                  {relatedCollection.title}
                </Link>
              </dd>
              <dt className="font-sans font-medium uppercase tracking-[0.12em] text-text-muted">
                {ui.metaBrand}
              </dt>
              <dd className="text-text-primary" translate="no">
                Reven Leather
              </dd>
              <dt className="font-sans font-medium uppercase tracking-[0.12em] text-text-muted">
                {ui.metaAvailability}
              </dt>
              <dd className="text-text-primary">
                {selectedVariant.availableForSale
                  ? ui.metaInStock
                  : ui.metaOutOfStock}
              </dd>
              {canEngrave ? (
                <>
                  <dt className="font-sans font-medium uppercase tracking-[0.12em] text-text-muted">
                    {ui.metaEngraving}
                  </dt>
                  <dd>
                    <Link
                      to="/collections/name-engraving"
                      className="text-text-primary underline underline-offset-4 hover:text-accent-cognac"
                    >
                      {engravingFee ? ui.metaEngravingPaid.replace('{fee}', engravingFee) : ui.metaEngravingFree}
                    </Link>
                  </dd>
                </>
              ) : null}
            </dl>
          </div>
        </div>
      </div>

      {offer === 'free' && (
        <EngravingShowcase
          name={engravedName}
          onNameChange={(value) => {
            setEngravedName(value);
            setEngravingEnabled(Boolean(value.trim()));
            setEngravingError(null);
          }}
          onContinue={() => document.getElementById('engraving-option')?.scrollIntoView()}
          className="scroll-mt-16 md:scroll-mt-18"
        />
      )}

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="bg-surface-warm py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto mb-10 sm:mb-14 px-4">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-normal tracking-[-0.015em] text-text-primary">
                {t.product.relatedCreationsTitle}
              </h2>
              <p className="text-base font-sans text-text-secondary mt-2 leading-relaxed">
                {ui.pagesClosingBody}
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              {relatedProducts.map((relProduct) => (
                <ProductCard key={relProduct.id} product={relProduct} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Sticky Mobile Buy Bar — appears when buy box scrolls out of view */}
      <StickyMobileBuyBar
        product={product}
        selectedVariant={selectedVariant}
        isVisible={showStickyBar && !isInputFocused}
        onAddToCart={handleAddToCart}
        isLoading={isAdding}
        language={currentLanguage}
      />
    </div>
  );
}
