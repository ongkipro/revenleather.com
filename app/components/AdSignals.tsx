import {useEffect, useRef} from 'react';
import {useAnalytics, type CartLineUpdatePayload} from '@shopify/hydrogen';
import {
  captureAttribution,
  ensureGoogleTag,
  ensureMetaPixel,
  fbq,
  googleItemId,
  gtag,
  marketingAllowed,
  metaContentId,
} from '~/lib/analytics';

interface AdSignalsProps {
  metaPixelId: string;
  /** Google tag IDs; the first loads gtag.js, all are configured. */
  googleTagIds: string[];
  /** Google Ads conversion labels per gtag event, mirroring the Google & YouTube app. */
  googleAdsLabels: Record<string, string>;
  /** Shopify market country, used for Google Merchant Center item IDs. */
  country: string;
}

/**
 * Storefront-only ad events, delivered through Hydrogen's analytics bus so they
 * share Shopify's consent gate. Checkout and purchase events belong to the Shopify
 * sales-channel apps on checkout.revenleather.com (see ~/lib/analytics).
 */
export function AdSignals({metaPixelId, googleTagIds, googleAdsLabels, country}: AdSignalsProps) {
  const {subscribe, register} = useAnalytics();
  const {ready} = register('Reven_Ad_Signals');
  const subscribed = useRef(false);
  // Subscriptions are registered once; read the current market through a ref.
  const countryRef = useRef(country);
  countryRef.current = country;

  useEffect(() => {
    if (subscribed.current) return;
    subscribed.current = true;

    // Pixels load lazily on the first consented event; the bus only delivers
    // events once Shopify's Customer Privacy API allows analytics processing.
    const meta = () => marketingAllowed() && ensureMetaPixel(metaPixelId);
    const google = () => marketingAllowed() && ensureGoogleTag(googleTagIds);
    /** gtag event plus the matching Ads conversion label, when the app defines one. */
    const googleEvent = (name: string, params: Record<string, unknown>) => {
      gtag('event', name, params);
      const sendTo = googleAdsLabels[name];
      if (sendTo) {
        gtag('event', 'conversion', {send_to: sendTo, value: params.value, currency: params.currency});
      }
    };

    subscribe('page_viewed', (payload) => {
      captureAttribution();
      if (meta()) fbq('track', 'PageView');
      if (google()) googleEvent('page_view', {page_location: payload.url});
    });

    subscribe('product_viewed', (payload) => {
      const product = payload.products?.[0];
      if (!product) return;
      const value = Number(product.price) || 0;
      const currency = payload.shop?.currency;
      if (meta()) {
        fbq('track', 'ViewContent', {
          content_ids: [metaContentId(product.variantId)],
          content_type: 'product',
          content_name: product.title,
          value,
          currency,
        });
      }
      if (google()) {
        googleEvent('view_item', {
          currency,
          value,
          items: [
            {
              id: googleItemId(countryRef.current, product.id, product.variantId),
              item_id: googleItemId(countryRef.current, product.id, product.variantId),
              item_name: product.title,
              item_variant: product.variantTitle,
              price: value,
              quantity: 1,
              google_business_vertical: 'retail',
            },
          ],
        });
      }
    });

    subscribe('search_viewed', (payload) => {
      if (!payload.searchTerm) return;
      if (meta()) fbq('track', 'Search', {search_string: payload.searchTerm});
      if (google()) googleEvent('search', {search_term: payload.searchTerm});
    });

    subscribe('product_added_to_cart', (payload: CartLineUpdatePayload) => {
      const line = payload.currentLine as any;
      const merchandise = line?.merchandise;
      if (!merchandise?.id) return;
      const added = (line.quantity || 0) - ((payload.prevLine as any)?.quantity || 0);
      if (added <= 0) return;
      const price = Number(merchandise.price?.amount) || 0;
      const currency = merchandise.price?.currencyCode;
      const value = price * added;

      if (meta()) {
        fbq(
          'track',
          'AddToCart',
          {
            content_ids: [metaContentId(merchandise.id)],
            content_type: 'product',
            content_name: merchandise.product?.title,
            contents: [{id: metaContentId(merchandise.id), quantity: added}],
            value,
            currency,
          },
          // Deterministic ID so a future server-side AddToCart can deduplicate.
          {eventID: `atc_${metaContentId(line.id)}_${payload.cart?.updatedAt || ''}`},
        );
      }
      if (google()) {
        const items = [
          {
            id: googleItemId(countryRef.current, merchandise.product?.id, merchandise.id),
            item_id: googleItemId(countryRef.current, merchandise.product?.id, merchandise.id),
            item_name: merchandise.product?.title,
            item_variant: merchandise.title,
            price,
            quantity: added,
            google_business_vertical: 'retail',
          },
        ];
        googleEvent('add_to_cart', {currency, value, items});
      }
    });

    // Banner consent arrives after the first page_viewed; capture the landing click IDs
    // and send the PageView the bus could not deliver.
    const onConsent = () => {
      if (!marketingAllowed()) return;
      captureAttribution();
      if (meta()) fbq('track', 'PageView');
    };
    // Page-lifetime listener, registered once like the subscriptions above.
    document.addEventListener('visitorConsentCollected', onConsent);

    ready();
  }, [subscribe, ready, metaPixelId, googleTagIds, googleAdsLabels]);

  return null;
}
