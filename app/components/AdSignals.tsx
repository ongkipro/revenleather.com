import {useEffect, useRef} from 'react';
import {flattenConnection, useAnalytics, type CartLineUpdatePayload} from '@shopify/hydrogen';
import {
  CONTACT_LINK_SELECTOR,
  captureAttribution,
  clearAdCookies,
  dataSaleOptedOut,
  ensureGoogleTag,
  ensureMetaPixel,
  googleItemId,
  gtag,
  loadedPrivacyApi,
  marketingAllowed,
  metaContentId,
  metaTrack,
  OPT_OUT_KEY,
  rememberLanding,
  updateAdConsent,
} from '~/lib/analytics';
import {engravingFor, isEngravingLine} from '~/lib/engraving';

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
    rememberLanding();

    // A page restored by Back (usually from checkout), or left open in another tab, still holds
    // the consent and the bag it loaded with, and fbevents sends its own PageView (no event ID)
    // on restore. Silence the tags and load the page again. Registered before fbevents loads,
    // so this listener runs first.
    const startOver = () => {
      updateAdConsent(false);
      window.location.reload();
    };
    window.addEventListener('pageshow', (event) => {
      if (event.persisted) startOver();
    });
    window.addEventListener('storage', (event) => {
      if (event.key === OPT_OUT_KEY) startOver();
    });

    // Pixels load lazily on the first consented event; the bus only delivers
    // events once Shopify's Customer Privacy API allows analytics processing.
    /** Runs send once the pixel is ready; keeps bus order and skips without consent. */
    const meta = (send: () => void) => {
      if (marketingAllowed()) void ensureMetaPixel(metaPixelId).then((ok) => ok && send());
    };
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
      meta(() => metaTrack('PageView'));
      if (google()) googleEvent('page_view', {page_location: payload.url});
    });

    subscribe('product_viewed', (payload) => {
      const product = payload.products?.[0];
      if (!product) return;
      const value = Number(product.price) || 0;
      const currency = payload.shop?.currency;
      meta(() =>
        metaTrack('ViewContent', {
          content_ids: [metaContentId(product.variantId)],
          contents: [{id: metaContentId(product.variantId), quantity: 1}],
          content_type: 'product',
          content_name: product.title,
          value,
          currency,
        }),
      );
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
      meta(() => metaTrack('Search', {search_string: payload.searchTerm}));
      if (google()) googleEvent('search', {search_term: payload.searchTerm});
    });

    subscribe('product_added_to_cart', (payload: CartLineUpdatePayload) => {
      const line = payload.currentLine as any;
      const merchandise = line?.merchandise;
      // Paid engraving is a line of its own; its fee counts in the value of the piece it belongs to.
      if (!merchandise?.id || isEngravingLine(line)) return;
      const added = (line.quantity || 0) - ((payload.prevLine as any)?.quantity || 0);
      if (added <= 0) return;
      const engraving: any = engravingFor<any>(flattenConnection(payload.cart?.lines as any), line.id);
      const price = (Number(merchandise.price?.amount) || 0) + (Number(engraving?.merchandise.price?.amount) || 0);
      const currency = merchandise.price?.currencyCode;
      const value = price * added;

      meta(() =>
        metaTrack(
          'AddToCart',
          {
            content_ids: [metaContentId(merchandise.id)],
            content_type: 'product',
            content_name: merchandise.product?.title,
            contents: [{id: metaContentId(merchandise.id), quantity: added}],
            value,
            currency,
          },
          // Deterministic ID: a replayed bus event dedupes with its first copy.
          `atc_${metaContentId(line.id)}_${payload.cart?.updatedAt || ''}`,
        ),
      );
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

    // Consent can arrive before the next page_viewed; capture the landing click IDs now.
    // The bus itself delivers the queued PageView, so sending one here would double it.
    const onConsent = () => {
      const allowed = marketingAllowed();
      updateAdConsent(allowed);
      if (!allowed) return clearAdCookies();
      captureAttribution();
    };
    // Page-lifetime listeners, registered once like the subscriptions above.
    document.addEventListener('visitorConsentCollected', onConsent);
    // A returning visitor may have turned on Global Privacy Control since the last visit;
    // no consent event fires then, so check once when the privacy API is ready.
    const onPrivacyReady = () => {
      const privacy = loadedPrivacyApi();
      if (privacy && dataSaleOptedOut(privacy)) clearAdCookies();
    };
    onPrivacyReady();
    document.addEventListener('shopifyCustomerPrivacyApiLoaded', onPrivacyReady);
    // Contact = a real WhatsApp/phone tap (CMS pages render these links), not a CTA view.
    document.addEventListener('click', (event) => {
      if ((event.target as Element | null)?.closest?.(CONTACT_LINK_SELECTOR)) {
        meta(() => metaTrack('Contact'));
      }
    });

    ready();
  }, [subscribe, ready, metaPixelId, googleTagIds, googleAdsLabels]);

  return null;
}
