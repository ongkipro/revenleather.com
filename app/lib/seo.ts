export interface OrganizationSchema {
  '@context': string;
  '@type': string;
  name: string;
  url: string;
  logo: string;
  description: string;
  contactPoint?: {
    '@type': string;
    telephone: string;
    contactType: string;
    areaServed: string;
    availableLanguage: string[];
  };
  sameAs?: string[];
}

export function generateOrganizationSchema(): OrganizationSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Reven Leather',
    url: 'https://revenleather.com',
    logo: 'https://cdn.shopify.com/s/files/1/0951/4172/4454/files/reven-leather-logo.png',
    description:
      'Produsen mahakarya kerajinan 100% kulit sapi asli Indonesia bergaransi resmi 1 tahun.',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+62-812-3456-7890',
      contactType: 'customer service',
      areaServed: 'ID',
      availableLanguage: ['Indonesian', 'English'],
    },
    sameAs: [
      'https://www.instagram.com/revenleather',
      'https://www.facebook.com/revenleather',
      'https://www.tiktok.com/@revenleather',
    ],
  };
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export interface ProductSchemaProps {
  title: string;
  description?: string;
  url: string;
  images?: string[];
  sku?: string;
  price: number;
  currency?: string;
  availableForSale?: boolean;
}

export function generateProductSchema({
  title,
  description,
  url,
  images = [],
  sku,
  price,
  currency = 'IDR',
  availableForSale = true,
}: ProductSchemaProps) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: title,
    description:
      description ||
      `Mahakarya ${title} berbahan 100% kulit sapi asli pilihan bergaransi resmi 1 tahun dari Reven Leather.`,
    image: images,
    sku: sku || title.toLowerCase().replace(/[^a-z0-9]/g, '-'),
    brand: {
      '@type': 'Brand',
      name: 'Reven Leather',
    },
    offers: {
      '@type': 'Offer',
      url,
      priceCurrency: currency,
      price: price.toString(),
      availability: availableForSale
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@type': 'Organization',
        name: 'Reven Leather',
      },
    },
  };
}

/**
 * Ensures title uses hyphen separator instead of pipes
 */
export function formatSeoTitle(title: string): string {
  return `${title} - Reven Leather Genuine Cowhide`;
}
