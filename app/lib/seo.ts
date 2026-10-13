export interface OrganizationSchema {
  '@context': string;
  '@type': string;
  name: string;
  url: string;
  logo: string;
  description: string;
  address?: {
    '@type': string;
    addressLocality: string;
    addressRegion: string;
    addressCountry: string;
  };
  contactPoint?: {
    '@type': string;
    telephone: string;
    contactType: string;
    areaServed: string;
    availableLanguage: string[];
  };
  sameAs?: string[];
}

export function generateOrganizationSchema(baseUrl = 'https://revenleather.com'): OrganizationSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Reven Leather',
    url: baseUrl,
    logo: 'https://cdn.shopify.com/s/files/1/0951/4172/4454/files/reven-leather-logo.png',
    description:
      'Handcrafted 100% full-grain cowhide leather bags, wallets, and accessories backed by a 1-year master craftsman warranty.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Malang',
      addressRegion: 'East Java',
      addressCountry: 'ID',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+62-812-3344-5636',
      contactType: 'customer service',
      areaServed: 'Worldwide',
      availableLanguage: ['English', 'Indonesian'],
    },
    sameAs: [
      'https://www.instagram.com/revenleather',
      'https://www.facebook.com/revenleather',
      'https://www.tiktok.com/@revenleather',
    ],
  };
}

export function generateWebSiteSchema(baseUrl = 'https://revenleather.com') {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Reven Leather',
    url: baseUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${baseUrl}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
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
  currency = 'USD',
  availableForSale = true,
}: ProductSchemaProps) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: title,
    description:
      description ||
      `Handcrafted ${title} fashioned from 100% full-grain cowhide leather with a 1-year master craftsman warranty by Reven Leather.`,
    image: images.length > 0 ? images : undefined,
    sku: sku || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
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

export interface CollectionPageSchemaProps {
  name: string;
  description?: string;
  url: string;
  products?: Array<{
    name: string;
    url: string;
    image?: string;
    price?: number;
  }>;
}

export function generateCollectionPageSchema({
  name,
  description,
  url,
  products = [],
}: CollectionPageSchemaProps) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description:
      description ||
      `Discover the ${name} collection: handcrafted 100% full-grain cowhide leather pieces by Reven Leather.`,
    url,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: products.length,
      itemListElement: products.map((prod, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: prod.name,
        url: prod.url,
        ...(prod.image ? {image: prod.image} : {}),
      })),
    },
  };
}

export interface ArticleSchemaProps {
  title: string;
  description?: string;
  url: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  authorName?: string;
}

export function generateArticleSchema({
  title,
  description,
  url,
  image,
  datePublished,
  dateModified,
  authorName = 'Reven Leather',
}: ArticleSchemaProps) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description:
      description ||
      'Craftsmanship insights, full-grain leather heritage, and leather care guides from Reven Leather Atelier.',
    url,
    ...(image ? {image: [image]} : {}),
    ...(datePublished ? {datePublished} : {}),
    dateModified: dateModified || datePublished,
    author: {
      '@type': 'Person',
      name: authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Reven Leather',
      logo: {
        '@type': 'ImageObject',
        url: 'https://cdn.shopify.com/s/files/1/0951/4172/4454/files/reven-leather-logo.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  };
}

export interface WebPageSchemaProps {
  title: string;
  description?: string;
  url: string;
}

export function generateWebPageSchema({
  title,
  description,
  url,
}: WebPageSchemaProps) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description:
      description ||
      'Official atelier information, heritage craftsmanship, and customer care from Reven Leather.',
    url,
  };
}

/**
 * Ensures clean title format with hyphen separator (no pipes)
 */
export function formatSeoTitle(title: string): string {
  if (title.toLowerCase().includes('reven leather')) {
    return title;
  }
  return `${title} - Reven Leather Genuine Cowhide`;
}
