import {WHATSAPP_NUMBER, getBrandLogoUrl} from '~/lib/domain';

export interface OrganizationSchema {
  '@context': string;
  '@type': string;
  name: string;
  url: string;
  logo: string;
  description: string;
  address?: {
    '@type': string;
    streetAddress?: string;
    addressLocality: string;
    postalCode?: string;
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

export function generateOrganizationSchema(
  baseUrl = 'https://revenleather.com',
  language?: string,
): OrganizationSchema {
  const lang = language?.toUpperCase();
  const description =
    lang === 'ID'
      ? 'Karya tas, dompet, ransel, dan aksesoris kulit sapi asli 100% full-grain buatan tangan pengrajin Malang dengan garansi resmi 1 tahun.'
      : lang === 'AR'
        ? 'صناع الحقائب والمحافظ والإكسسوارات الفاخرة المصنوعة يدوياً من الجلد الطبيعي الأصلي 100% في مالانج بإندونيسيا مع ضمان الحرفي المعتمد لمدة عام كامل.'
        : 'Handcrafted 100% full-grain cowhide leather bags, wallets, and accessories backed by a 1-year master craftsman warranty.';
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Reven Leather',
    url: baseUrl,
    logo: getBrandLogoUrl(baseUrl),
    description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Jl. Pahlawan I Kav. No. 9, Karang Rejo, Bululawang',
      addressLocality: 'Kabupaten Malang',
      addressRegion: 'Jawa Timur',
      postalCode: '65171',
      addressCountry: 'ID',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: `+${WHATSAPP_NUMBER}`,
      contactType: 'customer service',
      areaServed: 'Worldwide',
      availableLanguage: ['English', 'Indonesian', 'Arabic'],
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

export interface ProductSchemaVariant {
  sku?: string | null;
  title: string;
  price: number;
  currency: string;
  availableForSale: boolean;
  url: string;
  image?: string;
  color?: string;
}

export interface ProductSchemaProps {
  title: string;
  description?: string;
  url: string;
  images?: string[];
  productGroupId: string;
  category?: string;
  material?: string;
  variants: ProductSchemaVariant[];
  /** ISO 3166 country of the market this page renders (offer shipping/returns). */
  country: string;
  /** Market shipping rule: flat rate and the free-shipping minimum, in the offer currency. */
  shipping?: {rate: number; freeFrom: number};
}

const BRAND = {'@type': 'Brand', name: 'Reven Leather'} as const;

/**
 * Merchant-listing Product markup (Google: name, image, offers required; brand, sku,
 * shipping and return policy recommended). One Product per variant inside a
 * ProductGroup when the product has several variants. Prices and availability come
 * from Shopify, the return policy mirrors /pages/returns (30 days).
 */
export function generateProductSchema({
  title,
  description,
  url,
  images = [],
  productGroupId,
  category,
  material,
  variants,
  country,
  shipping,
}: ProductSchemaProps) {
  const returnPolicy = {
    '@type': 'MerchantReturnPolicy',
    applicableCountry: country,
    returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
    merchantReturnDays: 30,
    returnMethod: 'https://schema.org/ReturnByMail',
    returnFees: 'https://schema.org/ReturnFeesCustomerResponsibility',
  };
  const offerFor = (v: ProductSchemaVariant) => ({
    '@type': 'Offer',
    url: v.url,
    priceCurrency: v.currency,
    price: v.price.toFixed(2),
    availability: v.availableForSale ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    itemCondition: 'https://schema.org/NewCondition',
    seller: {'@type': 'Organization', name: 'Reven Leather'},
    hasMerchantReturnPolicy: returnPolicy,
    ...(shipping
      ? {
          shippingDetails: {
            '@type': 'OfferShippingDetails',
            shippingDestination: {'@type': 'DefinedRegion', addressCountry: country},
            shippingRate: {
              '@type': 'MonetaryAmount',
              value: v.price >= shipping.freeFrom ? 0 : shipping.rate,
              currency: v.currency,
            },
          },
        }
      : {}),
  });
  const base = {
    name: title,
    description:
      description ||
      `Handcrafted ${title} fashioned from 100% full-grain cowhide leather with a 1-year warranty by Reven Leather.`,
    brand: BRAND,
    ...(category ? {category} : {}),
    ...(material ? {material} : {}),
  };

  if (variants.length <= 1) {
    const v = variants[0];
    return {
      '@context': 'https://schema.org',
      '@type': 'Product',
      ...base,
      url,
      image: images.length ? images : undefined,
      sku: v?.sku || undefined,
      ...(v?.color ? {color: v.color} : {}),
      offers: v ? offerFor(v) : undefined,
    };
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'ProductGroup',
    ...base,
    url,
    image: images.length ? images : undefined,
    productGroupID: productGroupId,
    ...(variants.some((v) => v.color) ? {variesBy: ['https://schema.org/color']} : {}),
    hasVariant: variants.map((v) => ({
      '@type': 'Product',
      name: `${title} - ${v.title}`,
      sku: v.sku || undefined,
      image: v.image || images[0],
      ...(v.color ? {color: v.color} : {}),
      offers: offerFor(v),
    })),
  };
}

export function generateFaqSchema(items: {q: string; a: string}[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({q, a}) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: {'@type': 'Answer', text: a},
    })),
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
