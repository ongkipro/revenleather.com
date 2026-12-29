/**
 * Utility for optimizing Shopify CDN image delivery.
 * Automatically injects responsive widths and WebP format query parameters.
 */

export function getOptimizedShopifyImage(
  url?: string | null,
  width = 500,
): string {
  if (!url) return '';
  if (!url.includes('cdn.shopify.com')) return url;

  try {
    const parsed = new URL(url);
    parsed.searchParams.set('width', String(width));
    parsed.searchParams.set('format', 'webp');
    return parsed.toString();
  } catch {
    const sep = url.includes('?') ? '&' : '?';
    return `${url}${sep}width=${width}&format=webp`;
  }
}

export function getShopifySrcSet(
  url?: string | null,
  widths: number[] = [300, 500, 800],
): string {
  if (!url || !url.includes('cdn.shopify.com')) return '';
  return widths
    .map((w) => `${getOptimizedShopifyImage(url, w)} ${w}w`)
    .join(', ');
}

/** Product photos with the chosen variant's own photo first, the rest in their Admin order (REQ-16). */
export function leadWithVariantPhoto<T extends {id?: string | null}>(
  photos: T[],
  variantPhotoId?: string | null,
): T[] {
  const lead = variantPhotoId ? photos.find((photo) => photo?.id === variantPhotoId) : undefined;
  return lead ? [lead, ...photos.filter((photo) => photo !== lead)] : photos;
}
