/**
 * Every address that moved, in one place. server.ts answers these with a single 301;
 * the route loaders use the same list for navigation inside the app.
 */

/** Old page and policy handles (Shopify's own and the earlier Indonesian ones) -> page handle. */
const PAGES: Record<string, string> = {
  'privacy-policy': 'privacy',
  'terms-of-service': 'terms',
  'refund-policy': 'returns',
  'shipping-policy': 'shipping',
  'contact-information': 'contact-us',
  'kebijakan-privasi': 'privacy',
  'syarat-ketentuan': 'terms',
  'terms-and-conditions': 'terms',
  'kebijakan-pengembalian': 'returns',
  'kebijakan-pengiriman': 'shipping',
  'tentang-kami': 'about-us',
  'kisah-kami': 'our-heritage',
  'keahlian-dan-material': 'materials-craftsmanship',
  'garansi-resmi': 'warranty',
  'hubungi-kami': 'contact-us',
  'perawatan-kulit': 'leather-care',
  'layanan-kustom': 'bespoke-corporate',
  'pesanan-custom-b2b': 'bespoke-corporate',
  pengiriman: 'shipping',
  'informasi-pengiriman': 'shipping',
};

/** Retired or duplicate collections -> collection handle. */
const COLLECTIONS: Record<string, string> = {
  'layanan-kustom': 'name-engraving',
  'gratis-grafir': 'name-engraving',
  'semua-produk': 'all',
  frontpage: 'all',
};

/** Info pages people type without /pages. */
const SHORT = new Set([
  'about-us',
  'bespoke-corporate',
  'contact-us',
  'faq',
  'leather-care',
  'materials-craftsmanship',
  'our-heritage',
  'privacy',
  'returns',
  'shipping',
  'terms',
  'warranty',
]);

const lookup = (map: Record<string, string>, handle: string) =>
  Object.hasOwn(map, handle) ? map[handle] : undefined;

/** The address a path should have today; the same path when nothing moved. Keeps /ar. */
export function currentPath(pathname: string): string {
  const [, ar = '', rest] = pathname.match(/^(\/ar(?=\/|$))?(.*)$/)!;
  const path = rest.replace(/\/+$/, '');
  const [, first, handle, sub, product, extra] = path.split('/');

  if (first === 'collections' && sub === 'products' && product && !extra) return `${ar}/products/${product}`;
  if (first === 'products' && handle === 'grafir-nama') return `${ar}/collections/name-engraving`;
  if (first === 'products' && !handle) return `${ar}/collections/all`;
  if (!sub) {
    if (first === 'pages' || first === 'policies') {
      const page = lookup(PAGES, handle);
      if (page) return `${ar}/pages/${page}`;
    }
    if (first === 'collections') {
      const collection = lookup(COLLECTIONS, handle);
      if (collection) return `${ar}/collections/${collection}`;
    }
    if (!handle && SHORT.has(first)) return `${ar}/pages/${first}`;
  }
  return ar + path || '/';
}

/** Same for a link inside Shopify text, which may carry a query or an anchor. */
export function currentLink(link: string): string {
  const [, path, tail] = link.match(/^([^?#]*)(.*)$/)!;
  return currentPath(path) + tail;
}

/** For route loaders: where a moved address went, or null. In-app data requests end in .data. */
export function movedTo(requestUrl: string): string | null {
  const url = new URL(requestUrl);
  const pathname = url.pathname.replace(/\.data$/, '');
  const current = currentPath(pathname);
  if (current === pathname) return null;
  url.searchParams.delete('_routes');
  return current + url.search;
}
