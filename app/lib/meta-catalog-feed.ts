/**
 * Pure Meta Commerce Catalog CSV builder for country-specific scheduled feeds.
 * Keeps `id` equal to the numeric Shopify Variant ID so catalog items match
 * storefront Pixel/CAPI `content_ids` 1:1.
 */

export interface MetaFeedMoney {
  amount: string;
  currencyCode: string;
}

export interface MetaFeedVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  price: MetaFeedMoney;
  compareAtPrice?: MetaFeedMoney | null;
  image?: {url: string} | null;
  selectedOptions?: Array<{name: string; value: string}> | null;
}

export interface MetaFeedProduct {
  id: string;
  handle: string;
  title: string;
  description?: string | null;
  vendor?: string | null;
  productType?: string | null;
  tags?: string[] | null;
  seo?: {description?: string | null} | null;
  featuredImage?: {url: string} | null;
  images?: {nodes: Array<{url: string}>} | null;
  collections?: {nodes: Array<{handle: string; title: string}>} | null;
  variants: {nodes: MetaFeedVariant[]};
}

export interface BuildMetaCatalogCsvOptions {
  baseUrl: string;
  expectedCurrency: string;
  defaultBrand?: string;
}

export interface BuildMetaCatalogCsvResult {
  csv: string;
  rowCount: number;
  skippedCount: number;
}

export const META_CATALOG_HEADERS = [
  'id',
  'item_group_id',
  'title',
  'description',
  'availability',
  'condition',
  'price',
  'sale_price',
  'link',
  'image_link',
  'additional_image_link',
  'brand',
  'color',
  'size',
  'product_type',
  'custom_label_0',
] as const;

/** Numeric ID from a Shopify GID (gid://shopify/ProductVariant/123 -> 123). */
export function numericShopifyId(gid: string): string {
  const match = /(\d+)$/.exec(gid.trim());
  return match ? match[1] : '';
}

/** Formats money into Meta Commerce CSV format (`175.00 MYR`). */
export function formatMetaPrice(amount: string | number, currencyCode: string): string | null {
  const numeric = typeof amount === 'number' ? amount : Number(amount);
  const currency = currencyCode.trim().toUpperCase();
  if (!Number.isFinite(numeric) || numeric <= 0 || !/^[A-Z]{3}$/.test(currency)) {
    return null;
  }
  return `${numeric.toFixed(2)} ${currency}`;
}

export function cleanFeedText(raw: string | null | undefined, maxLength = 5000): string {
  if (!raw) return '';
  const plain = raw
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
  return plain.length > maxLength ? `${plain.slice(0, maxLength - 1).trimEnd()}…` : plain;
}

/** RFC 4180 CSV cell escaping with spreadsheet formula neutralization. */
export function csvCell(value: string): string {
  const normalized = value.replace(/\r\n|\r|\n/g, ' ').trim();
  const safe = /^[=+\-@]/.test(normalized) ? `'${normalized}` : normalized;
  if (/[",]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

function pickOption(
  options: Array<{name: string; value: string}> | null | undefined,
  pattern: RegExp,
): string {
  if (!options?.length) return '';
  for (const opt of options) {
    if (!pattern.test(opt.name)) continue;
    const val = opt.value.trim();
    if (val && val.toLowerCase() !== 'default title') return val;
  }
  return '';
}

function primaryCollectionLabel(
  collections: Array<{handle: string; title: string}> | null | undefined,
): string {
  if (!collections?.length) return '';
  const match = collections.find((c) => c.handle && c.handle !== 'frontpage' && c.title);
  return match?.title?.trim() ?? '';
}

export function buildMetaCatalogCsv(
  products: MetaFeedProduct[],
  options: BuildMetaCatalogCsvOptions,
): BuildMetaCatalogCsvResult {
  const origin = options.baseUrl.replace(/\/+$/, '');
  const expectedCurrency = options.expectedCurrency.trim().toUpperCase();
  const defaultBrand = options.defaultBrand ?? 'Reven Leather';

  const lines: string[] = [META_CATALOG_HEADERS.join(',')];
  let rowCount = 0;
  let skippedCount = 0;

  for (const product of products) {
    const tags = (product.tags ?? []).map((t) => t.trim().toLowerCase());
    if (tags.includes('addon') || !product.handle) {
      skippedCount += product.variants?.nodes?.length ?? 0;
      continue;
    }

    const itemGroupId = numericShopifyId(product.id);
    if (!itemGroupId) {
      skippedCount += product.variants?.nodes?.length ?? 0;
      continue;
    }

    const title = cleanFeedText(product.title, 200);
    const description =
      cleanFeedText(product.description, 5000) ||
      cleanFeedText(product.seo?.description, 5000) ||
      title;
    const baseLink = `${origin}/products/${encodeURIComponent(product.handle)}`;
    const hasMultipleVariants = (product.variants?.nodes?.length ?? 0) > 1;
    const brand = cleanFeedText(product.vendor, 100) || defaultBrand;
    const productType = cleanFeedText(product.productType, 200);
    const customLabel0 = cleanFeedText(primaryCollectionLabel(product.collections?.nodes), 100);
    const productImages = (product.images?.nodes ?? []).map((img) => img.url).filter(Boolean);

    for (const variant of product.variants?.nodes ?? []) {
      const variantId = numericShopifyId(variant.id);
      if (!variantId) {
        skippedCount++;
        continue;
      }

      const variantCurrency = variant.price?.currencyCode?.trim().toUpperCase();
      if (variantCurrency !== expectedCurrency) {
        skippedCount++;
        continue;
      }

      const sellingPrice = formatMetaPrice(variant.price.amount, variantCurrency);
      if (!sellingPrice) {
        skippedCount++;
        continue;
      }

      const imageLink = variant.image?.url || product.featuredImage?.url || productImages[0] || '';
      if (!imageLink) {
        skippedCount++;
        continue;
      }

      let regularPrice = sellingPrice;
      let salePrice = '';
      if (
        variant.compareAtPrice &&
        variant.compareAtPrice.currencyCode?.trim().toUpperCase() === expectedCurrency &&
        Number(variant.compareAtPrice.amount) > Number(variant.price.amount)
      ) {
        const formattedCompareAt = formatMetaPrice(
          variant.compareAtPrice.amount,
          variant.compareAtPrice.currencyCode,
        );
        if (formattedCompareAt) {
          regularPrice = formattedCompareAt;
          salePrice = sellingPrice;
        }
      }

      const additionalImages = productImages
        .filter((url) => url !== imageLink)
        .slice(0, 10)
        .join(',');

      const color = pickOption(variant.selectedOptions, /^(color|colour|warna)$/i);
      const size = pickOption(variant.selectedOptions, /^(size|ukuran)$/i);

      const link = hasMultipleVariants ? `${baseLink}?variant=${variantId}` : baseLink;
      const row = [
        variantId,
        itemGroupId,
        title,
        description,
        variant.availableForSale ? 'in stock' : 'out of stock',
        'new',
        regularPrice,
        salePrice,
        link,
        imageLink,
        additionalImages,
        brand,
        color,
        size,
        productType,
        customLabel0,
      ];

      lines.push(row.map(csvCell).join(','));
      rowCount++;
    }
  }

  return {
    csv: `${lines.join('\n')}\n`,
    rowCount,
    skippedCount,
  };
}
