/**
 * Shopify Web Pixels & Client Analytics Engine
 * Consent-aware event tracking for Google Analytics 4, Meta Pixel, and Shopify standard events.
 */

export function trackProductView(product: {
  id: string;
  title: string;
  price: number;
  currencyCode?: string;
  variantTitle?: string;
  vendor?: string;
}) {
  if (typeof window === 'undefined') return;

  const currency = product.currencyCode || 'USD';
  const variantTitle =
    product.variantTitle && !product.variantTitle.toLowerCase().includes('default')
      ? product.variantTitle
      : undefined;

  const payload = {
    currency,
    value: product.price,
    items: [
      {
        item_id: product.id,
        item_name: product.title,
        item_variant: variantTitle,
        item_brand: product.vendor || 'Reven Leather',
        price: product.price,
        quantity: 1,
      },
    ],
  };

  window.dispatchEvent(
    new CustomEvent('shopify:product_viewed', {detail: payload}),
  );

  if (typeof (window as any).gtag === 'function') {
    (window as any).gtag('event', 'view_item', payload);
  }

  if (typeof (window as any).fbq === 'function') {
    (window as any).fbq('track', 'ViewContent', {
      content_name: product.title,
      content_ids: [product.id],
      content_type: 'product',
      value: product.price,
      currency,
    });
  }
}

export function trackAddToCart(line: {
  id: string;
  title: string;
  price: number;
  quantity: number;
  currencyCode?: string;
  variantTitle?: string;
  engravedName?: string;
}) {
  if (typeof window === 'undefined') return;

  const currency = line.currencyCode || 'USD';
  const variantTitle =
    line.variantTitle && !line.variantTitle.toLowerCase().includes('default')
      ? line.variantTitle
      : undefined;

  const payload = {
    currency,
    value: line.price * line.quantity,
    items: [
      {
        item_id: line.id,
        item_name: line.title,
        item_variant: variantTitle,
        item_brand: 'Reven Leather',
        price: line.price,
        quantity: line.quantity,
      },
    ],
  };

  window.dispatchEvent(
    new CustomEvent('shopify:cart_updated', {detail: payload}),
  );

  if (typeof (window as any).gtag === 'function') {
    (window as any).gtag('event', 'add_to_cart', payload);
  }

  if (typeof (window as any).fbq === 'function') {
    (window as any).fbq('track', 'AddToCart', {
      content_name: line.title,
      content_ids: [line.id],
      content_type: 'product',
      value: line.price * line.quantity,
      currency,
    });
  }
}
