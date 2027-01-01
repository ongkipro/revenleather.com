import React, {useState, useEffect} from 'react';
import {
  Outlet,
  type ShouldRevalidateFunction,
  Links,
  Meta,
  Scripts,
  ScrollRestoration,
  useLoaderData,
  useRouteLoaderData,
  useLocation,
} from 'react-router';
import {useNonce, getShopAnalytics, Analytics} from '@shopify/hydrogen';
import appStyles from '~/styles/app.css?inline';
import interLatinFontUrl from '~/assets/fonts/inter-v20-400-700-latin.woff2?url';
import cormorantLatinFontUrl from '~/assets/fonts/cormorant-garamond-v21-400-600-latin.woff2?url';
import cairoArabicFontUrl from '~/assets/fonts/cairo-v31-400-700-arabic.woff2?url';
import cairoLatinFontUrl from '~/assets/fonts/cairo-v31-400-700-latin.woff2?url';
import amiriArabicFontUrl from '~/assets/fonts/amiri-v30-400-arabic.woff2?url';
import faviconIcoUrl from '~/assets/favicon.ico?url';
import faviconPngUrl from '~/assets/favicon.png?url';
import appleTouchIconUrl from '~/assets/apple-touch-icon.png?url';
import {PageLayout} from '~/components/layout/PageLayout';
import {isDevHost} from '~/lib/i18n';
import {countPieces} from '~/lib/engraving';
import {isLandingPath} from '~/lib/landing-pages';
import {AdSignals} from '~/components/AdSignals';
import {META_PIXEL_ID} from '~/lib/analytics';
import {useLatestCart} from '~/lib/use-cart';
import {RouteError} from '~/components/ui/RouteError';
import {HALF_MARKUP_COUNTRIES, seaUsdPrice} from '~/lib/shipping';

const CartDrawer = React.lazy(() =>
  import('~/components/cart/CartDrawer').then((m) => ({default: m.CartDrawer})),
);
const SearchModal = React.lazy(() =>
  import('~/components/search/SearchModal').then((m) => ({
    default: m.SearchModal,
  })),
);

export const shouldRevalidate: ShouldRevalidateFunction = ({
  formMethod,
  actionStatus,
  currentUrl,
  nextUrl,
}) => {
  // Offline or Shopify down: reloading would fail too and show the error screen.
  if (actionStatus && actionStatus >= 500) return false;
  if (formMethod && formMethod !== 'GET') return true;
  if (currentUrl.toString() === nextUrl.toString()) return true;
  if (isLandingPath(currentUrl.pathname) !== isLandingPath(nextUrl.pathname)) return true;
  return false;
};

export function links() {
  return [
    {rel: 'preconnect', href: 'https://cdn.shopify.com'},
    {rel: 'dns-prefetch', href: 'https://cdn.shopify.com'},
    {rel: 'icon', type: 'image/x-icon', href: faviconIcoUrl},
    {rel: 'icon', type: 'image/png', sizes: '32x32', href: faviconPngUrl},
    {rel: 'apple-touch-icon', sizes: '180x180', href: appleTouchIconUrl},
  ];
}

const ROOT_LANDING_LOCALIZATION_QUERY = `#graphql
  query RootLandingLocalization(
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    localization {
      country {
        isoCode
        name
        currency {
          isoCode
          name
          symbol
        }
      }
    }
  }
` as const;

const ROOT_LOCALIZATION_QUERY = `#graphql
  query RootLocalization(
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    localization {
      country {
        isoCode
        name
        currency {
          isoCode
          name
          symbol
        }
      }
    }
    headerMenu: menu(handle: "main-menu") {
      items {
        id
        title
        url
      }
    }
    collections(first: 20) {
      nodes {
        id
        handle
        title
        description
        image {
          url
          altText
        }
      }
    }
    recommendedProducts: products(first: 6, sortKey: BEST_SELLING, query: "tag_not:addon") {
      nodes {
        id
        title
        handle
        vendor
        productType
        availableForSale
        priceRange {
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
        variants(first: 1) {
          nodes {
            id
            title
            availableForSale
            price {
              amount
              currencyCode
            }
            image {
              url
            }
          }
        }
      }
    }
    spotlightProduct: product(handle: "osiris-backpack") {
      id
      title
      handle
      featuredImage {
        url
        altText
      }
      priceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
    }
  }
` as const;

// Kuwait sits in the Arabic market without a local currency, so it prices in the store's
// base USD. Comparing it with the buyer's market price gives Shopify's own FX + rounding,
// which is what checkout uses to convert the USD free-shipping minimum.
const BASE_USD_REFERENCE_QUERY = `#graphql
  query BaseUsdReference @inContext(country: KW) {
    product(handle: "osiris-backpack") {
      priceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
    }
  }
` as const;

// Malaysia/Singapore use a USD price list at IDR x 2 (PRICING.md). Their FX is the local
// price divided by that list's USD price, derived from the same variant's IDR price.
const IDR_REFERENCE_QUERY = `#graphql
  query IdrReference @inContext(country: ID) {
    product(handle: "osiris-backpack") {
      priceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
    }
  }
` as const;

export async function loader({request, context}: {request: Request; context: any}) {
  const {storefront, env, cart} = context;
  const landing = isLandingPath(new URL(request.url).pathname);

  const [cartData, localizationData, baseUsdData] = await Promise.all([
    // A failed cart read must not take the whole site down; the cookie keeps the cart for the next load.
    cart.get().catch((e: any) => {
      console.error('Failed to load cart:', e);
      return undefined;
    }),
    storefront
      .query(landing ? ROOT_LANDING_LOCALIZATION_QUERY : ROOT_LOCALIZATION_QUERY, {
        variables: {
          country: storefront.i18n.country,
          language: storefront.i18n.language,
        },
        cache: storefront.CacheLong(),
      })
      .catch((e: any) => {
        console.error('Failed to load root localization:', e);
        return null;
      }),
    landing
      ? Promise.resolve(null)
      : storefront
          .query(
            HALF_MARKUP_COUNTRIES.has(storefront.i18n.country) ? IDR_REFERENCE_QUERY : BASE_USD_REFERENCE_QUERY,
            {cache: storefront.CacheLong()},
          )
          .catch(() => null),
  ]);

  const refPrice = baseUsdData?.product?.priceRange?.minVariantPrice;
  const baseUsd =
    refPrice?.currencyCode === 'IDR'
      ? {amount: String(seaUsdPrice(Number(refPrice.amount))), currencyCode: 'USD'}
      : refPrice;
  const localRef = (localizationData as any)?.spotlightProduct?.priceRange?.minVariantPrice;
  // USD markets need no conversion (the US price list markup must not scale the threshold).
  const usdRate =
    !landing &&
    localRef?.currencyCode !== 'USD' &&
    baseUsd?.currencyCode === 'USD' &&
    localRef &&
    Number(baseUsd.amount) > 0
      ? Number(localRef.amount) / Number(baseUsd.amount)
      : 1;

  // Drift guard for the hand-mirrored SHOPIFY_MARKETS list in ~/lib/i18n.
  const resolvedCountry = localizationData?.localization?.country?.isoCode;
  if (resolvedCountry && resolvedCountry !== storefront.i18n.country) {
    console.warn(
      `[markets] Shopify resolved ${storefront.i18n.country} to ${resolvedCountry}; update SHOPIFY_MARKETS.`,
    );
  }

  let finalCart = cartData;
  if (
    cartData?.id &&
    cartData?.buyerIdentity?.countryCode &&
    cartData.buyerIdentity.countryCode !== storefront.i18n.country
  ) {
    try {
      const updated = await cart.updateBuyerIdentity({
        countryCode: storefront.i18n.country,
      });
      if (updated?.cart) {
        finalCart = updated.cart;
      }
    } catch (e) {
      console.error('Failed to sync cart buyer identity country:', e);
    }
  }

  const rawRecommended = landing ? [] : (((localizationData as any)?.recommendedProducts?.nodes || []) as any[]);
  const rawSpotlight = landing ? null : ((localizationData as any)?.spotlightProduct || null);
  const rawCollections = landing ? [] : (((localizationData as any)?.collections?.nodes || []) as any[]);
  const collections = rawCollections
    .filter((c) => c.handle && c.handle !== 'frontpage')
    .map((c) => ({
      handle: String(c.handle),
      title: String(c.title || ''),
      description: String(c.description || ''),
      image: String(c.image?.url || ''),
    }));

  return {
    publicStoreDomain: env.PUBLIC_STORE_DOMAIN,
    shop: getShopAnalytics({
      storefront,
      publicStorefrontId: env.PUBLIC_STOREFRONT_ID,
    }),
    consent: {
      checkoutDomain: env.PUBLIC_CHECKOUT_DOMAIN || 'checkout.revenleather.com',
      storefrontAccessToken: env.PUBLIC_STOREFRONT_API_TOKEN,
      // Shopify decides per visitor region whether the banner shows
      // (Admin > Settings > Customer privacy > Cookie banner regions).
      withPrivacyBanner: true,
      country: storefront.i18n.country,
      language: storefront.i18n.language,
    },
    cart: finalCart,
    country: storefront.i18n.country,
    previewCountry:
      (context.session.get(isDevHost(new URL(request.url).hostname) ? 'devCountry' : 'previewCountry') as string) ||
      null,
    locale: storefront.i18n,
    localization: localizationData?.localization || null,
    usdRate,
    collections,
    recommendedProducts: rawRecommended,
    spotlightProduct: rawSpotlight,
    headerMenu: landing ? null : ((localizationData as any)?.headerMenu?.items || null),
    // Public IDs already configured by the Shopify sales-channel apps (read from the
    // checkout webPixelConfigurations on 2026-11-09). Storefront events reuse the Google
    // & YouTube app's own conversion labels so Ads counts them like the app would.
    tracking: {
      metaPixelId: env.PUBLIC_META_PIXEL_ID || META_PIXEL_ID,
      googleTagIds: (env.PUBLIC_GOOGLE_TAG_ID || 'GT-MBGGB72P,AW-18289394255').split(','),
      googleAdsLabels: {
        page_view: 'AW-18289394255/bCSuCJuz34cdEM-EiJFE',
        view_item: 'AW-18289394255/qmPdCJ6z34cdEM-EiJFE',
        search: 'AW-18289394255/LUvKCKGz34cdEM-EiJFE',
        add_to_cart: 'AW-18289394255/zr7jCJiz34cdEM-EiJFE',
      },
    },
  };
}

export function Layout({children}: {children?: React.ReactNode}) {
  const nonce = useNonce();
  const rootData = useRouteLoaderData<typeof loader>('root');
  const lang = rootData?.locale?.language ? rootData.locale.language.toLowerCase() : 'en';
  const dir = rootData?.locale?.dir || (lang === 'ar' ? 'rtl' : 'ltr');

  return (
    <html lang={lang} dir={dir} className="scroll-smooth">
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, viewport-fit=cover"
        />
        <meta name="theme-color" content="#F8F5F0" />
        <meta
          name="google-site-verification"
          content="goxiTorTMqkyDYNupzpBKq-3x5kLOV4m4DCHO9rTH2A"
        />
        <meta name="format-detection" content="telephone=no" />
        <meta name="author" content="Reven Leather" />
        <meta name="publisher" content="Reven Leather" />
        <Meta />
        <Links />
        {lang === 'ar' ? (
          <>
            <link
              rel="preload"
              as="font"
              type="font/woff2"
              href={cairoArabicFontUrl}
              crossOrigin="anonymous"
            />
            <link
              rel="preload"
              as="font"
              type="font/woff2"
              href={cairoLatinFontUrl}
              crossOrigin="anonymous"
            />
            <link
              rel="preload"
              as="font"
              type="font/woff2"
              href={amiriArabicFontUrl}
              crossOrigin="anonymous"
            />
          </>
        ) : (
          <>
            <link
              rel="preload"
              as="font"
              type="font/woff2"
              href={interLatinFontUrl}
              crossOrigin="anonymous"
            />
            <link
              rel="preload"
              as="font"
              type="font/woff2"
              href={cormorantLatinFontUrl}
              crossOrigin="anonymous"
            />
          </>
        )}
        <style
          nonce={nonce}
          dangerouslySetInnerHTML={{__html: appStyles}}
        />
      </head>
      <body className="bg-canvas text-text-primary antialiased selection:bg-accent-cognac selection:text-white min-h-screen flex flex-col font-sans">
        {children}
        <ScrollRestoration nonce={nonce} />
        <Scripts nonce={nonce} />
      </body>
    </html>
  );
}

export default function App() {
  const data = useLoaderData<typeof loader>();
  const activeCart = useLatestCart(data?.cart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [hasOpenedCart, setHasOpenedCart] = useState(false);
  const [hasOpenedSearch, setHasOpenedSearch] = useState(false);

  const openCart = () => {
    setHasOpenedCart(true);
    setIsCartOpen(true);
  };
  const openSearch = () => {
    setHasOpenedSearch(true);
    setIsSearchOpen(true);
  };

  // Global listeners for openers outside this component (PDP) and the search shortcut
  useEffect(() => {
    const handleOpenSearch = () => {
      setHasOpenedSearch(true);
      setIsSearchOpen(true);
    };

    window.addEventListener('open-cart', openCart);
    window.addEventListener('open-search', handleOpenSearch);

    // Lives here because SearchModal is only mounted after its first opening.
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setHasOpenedSearch(true);
        setIsSearchOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', handleShortcut);

    return () => {
      window.removeEventListener('open-cart', openCart);
      window.removeEventListener('open-search', handleOpenSearch);
      window.removeEventListener('keydown', handleShortcut);
    };
  }, []);

  const cartQuantity = countPieces(activeCart);

  return (
    <Analytics.Provider
      cart={activeCart as any}
      shop={data?.shop}
      consent={data?.consent}
    >
      {/* A country preview is a check, not a visit from that country. */}
      {!data?.previewCountry && (
        <AdSignals
          metaPixelId={data?.tracking?.metaPixelId || ''}
          googleTagIds={data?.tracking?.googleTagIds || []}
          googleAdsLabels={data?.tracking?.googleAdsLabels || {}}
          country={data?.country || 'US'}
        />
      )}
      <PageLayout
        cartQuantity={cartQuantity}
        onOpenCart={openCart}
        onOpenSearch={openSearch}
        country={data?.country}
        bare={isLandingPath(useLocation().pathname)}
      >
        <Outlet />
        {hasOpenedCart && (
          <React.Suspense fallback={null}>
            <CartDrawer
              isOpen={isCartOpen}
              onOpenChange={setIsCartOpen}
              cart={activeCart}
              recommendedProducts={data?.recommendedProducts}
            />
          </React.Suspense>
        )}
        {hasOpenedSearch && (
          <React.Suspense fallback={null}>
            <SearchModal isOpen={isSearchOpen} onOpenChange={setIsSearchOpen} />
          </React.Suspense>
        )}
      </PageLayout>
    </Analytics.Provider>
  );
}

export const ErrorBoundary = RouteError;
