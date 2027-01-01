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

/**
 * Generates a 1200x630 JPEG Open Graph image URL on Shopify CDN
 * (works on both cdn.shopify.com/s/files/ and cdn.shopify.com/oxygen-v2/).
 */
export function getOgImageUrl(url?: string | null): string {
  if (!url) return '';
  if (!url.includes('cdn.shopify.com')) return url;

  try {
    const parsed = new URL(url);
    parsed.searchParams.set('width', '1200');
    parsed.searchParams.set('height', '630');
    parsed.searchParams.set('crop', 'center');
    parsed.searchParams.set('format', 'jpg');
    return parsed.toString();
  } catch {
    const sep = url.includes('?') ? '&' : '?';
    return `${url}${sep}width=1200&height=630&crop=center&format=jpg`;
  }
}

/** Product photos with the chosen variant's own photo first, the rest in their Admin order (REQ-16). */
export function leadWithVariantPhoto<T extends {id?: string | null}>(
  photos: T[],
  variantPhotoId?: string | null,
): T[] {
  const lead = variantPhotoId ? photos.find((photo) => photo?.id === variantPhotoId) : undefined;
  return lead ? [lead, ...photos.filter((photo) => photo !== lead)] : photos;
}

/**
 * Variants without a photo of their own (Admin, 2026-12-30). The Storefront API answers with the
 * product's first photo for them, exactly as it does for a variant that really owns that photo,
 * so the API alone cannot tell them apart.
 * lazy: hand-kept list. An entry stops counting once the variant gets another photo; add new
 * variants here only when they are published without one.
 */
const VARIANTS_WITHOUT_PHOTO = new Set([
  // alw: Brown Woven
  '47810894823478',
  // arcen-multi-pocket-totebag: Brown, Walnut Brown
  '47810896855094', '47810896920630',
  // asgard-tas-laptop: Brown / 13 Inch, Brown / 15 Inch, Dark Tan / 13 Inch, Dark Tan / 15 Inch
  '47810897707062', '47810897739830', '47810897772598', '47810897805366',
  // aslan-wallet: Dark Tan, Woxy Walnut, Woxy Brown
  '47810898001974', '47810898034742', '47810898067510',
  // bilfold-wallet: Cattivo Brown, Cattivo Black, Cattivo Tan
  '47810899050550', '47810899083318', '47810899116086',
  // bima-slingbag: Dark Tan
  '47810899214390',
  // darius-clucth-bag: Black
  '47810899935286',
  // dewa-exclusive-handbag: Brown
  '47810900066358',
  // gatot-kaca-belt: Dark Tan
  '47810901213238',
  // gerald-wallet: Tan, Brown
  '47810901606454', '47810901639222',
  // glory: Woxy Walnut, Woxy Brown
  '47810902097974', '47810902130742',
  // helsinki-tas-laptop: Tan, Brown
  '47810903048246', '47810903081014',
  // idcard: Tan Natural, Tan Crazy Horse
  '47810903212086', '47810903277622',
  // lisbon-handbag: Dark Tan
  '47810905014326',
  // marque-slingbag: Grey
  '47810905997366',
  // mattew-handbag: Black
  '47810906193974',
  // sayekti-belt: Dark Tan
  '47810913042486',
]);

/** Is the photo shown for this variant only the product's fallback, probably in another colour? */
export function lacksOwnPhoto(
  variant?: {id: string; image?: {id?: string | null} | null} | null,
  featuredImageId?: string | null,
): boolean {
  if (!variant || !VARIANTS_WITHOUT_PHOTO.has(variant.id.split('/').pop() || '')) return false;
  return !variant.image?.id || variant.image.id === featuredImageId;
}
