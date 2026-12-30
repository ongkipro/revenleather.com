import type {LoaderFunctionArgs} from 'react-router';
import {throwMissing, throwOutage} from '~/lib/storefront-errors';

/**
 * Legal pages live at /pages/<slug>, like every other info page. Their text stays in
 * Shopify Admin > Settings > Policies, which checkout needs; /policies/* redirects here (redirects.ts).
 * Do not create Shopify pages with these handles: they would never show.
 */
const LEGAL_FIELDS = {
  privacy: 'privacyPolicy',
  terms: 'termsOfService',
  returns: 'refundPolicy',
} as const;

export type LegalSlug = keyof typeof LEGAL_FIELDS;

export const isLegalSlug = (handle: string): handle is LegalSlug => Object.hasOwn(LEGAL_FIELDS, handle);

const SEO: Record<'ID' | 'AR' | 'EN', Record<LegalSlug, {title: string; description: string}>> = {
  EN: {
    privacy: {
      title: 'Privacy Policy & Patron Data Protection Standards - Reven Leather',
      description:
        'Understand how Reven Leather protects your personal information, 256-bit SSL encrypted transactions, and international order fulfillment data.',
    },
    terms: {
      title: 'Official Terms of Service & Atelier Conditions - Reven Leather',
      description:
        'Official terms of service, natural 100% full-grain cowhide leather characteristics, bespoke monogramming rules, and ordering policies at Reven Leather.',
    },
    returns: {
      title: 'Refund, Return & 1-Year Usage Warranty Policy - Reven Leather',
      description:
        'Returns within 30 days of delivery, how to request one on WhatsApp, non-returnable engraved items, refunds and the 1-year usage warranty at Reven Leather.',
    },
  },
  ID: {
    privacy: {
      title: 'Kebijakan Privasi & Perlindungan Data Pelanggan - Reven Leather',
      description:
        'Pelajari cara Reven Leather melindungi data pribadi, keamanan transaksi terenkripsi, dan kerahasiaan informasi pengiriman pesanan Anda.',
    },
    terms: {
      title: 'Syarat & Ketentuan Resmi Pembelian Produk - Reven Leather',
      description:
        'Syarat dan ketentuan resmi berbelanja produk kulit sapi asli 100% full-grain di Reven Leather, termasuk pemesanan, pembayaran, dan grafir.',
    },
    returns: {
      title: 'Kebijakan Pengembalian & Garansi Resmi 1 Tahun - Reven Leather',
      description:
        'Ketentuan pengembalian 30 hari, cara mengajukan lewat WhatsApp, produk grafir yang tidak bisa dikembalikan, dan garansi pemakaian 1 tahun Reven Leather.',
    },
  },
  AR: {
    privacy: {
      title: 'سياسة الخصوصية ومعايير حماية بيانات العملاء - ريفين ليذر',
      description:
        'تعرّف على كيفية حماية ريفين ليذر لبياناتك الشخصية ومعاملاتك المشفرة ومعلومات شحن طلباتك الدولية بأعلى معايير الأمان والخصوصية.',
    },
    terms: {
      title: 'الشروط والأحكام الرسمية للشراء والطلبات عبر المتجر - ريفين ليذر',
      description:
        'الشروط والأحكام الرسمية للشراء من ريفين ليذر، بما في ذلك خصائص الجلد الطبيعي الأصلي 100% وخدمات النقش بالليزر المخصصة والمدفوعات.',
    },
    returns: {
      title: 'سياسة الإرجاع والاستبدال وضمان الاستخدام لمدة عام - ريفين ليذر',
      description:
        'شروط الإرجاع خلال 30 يومًا، وطريقة طلبه عبر واتساب، والمنتجات المنقوشة غير القابلة للإرجاع، والمبالغ المستردة وضمان الاستخدام لمدة عام لدى ريفين ليذر.',
    },
  },
};

/** Page headings; Shopify returns its built-in policy titles in English for every market. */
const HEADINGS: Record<'ID' | 'AR' | 'EN', Record<LegalSlug, string>> = {
  EN: {
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    returns: 'Refund Policy',
  },
  ID: {
    privacy: 'Kebijakan Privasi',
    terms: 'Syarat & Ketentuan',
    returns: 'Kebijakan Pengembalian',
  },
  AR: {
    privacy: 'سياسة الخصوصية',
    terms: 'الشروط والأحكام',
    returns: 'سياسة الإرجاع والاسترداد',
  },
};

const POLICIES_QUERY = `#graphql
  query ShopPolicies(
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    shop {
      privacyPolicy {
        body
      }
      refundPolicy {
        body
      }
      termsOfService {
        body
      }
    }
  }
` as const;

/** A policy in the shape of a Shopify page. */
export async function loadLegalPage(storefront: LoaderFunctionArgs['context']['storefront'], slug: LegalSlug) {
  const data = await storefront
    .query(POLICIES_QUERY, {
      variables: {country: storefront.i18n.country, language: storefront.i18n.language},
      cache: storefront.CacheLong(),
    })
    .catch(throwOutage);

  const body = data?.shop?.[LEGAL_FIELDS[slug]]?.body;
  if (!body) throwMissing(data, 'Policy not found');

  const {language} = storefront.i18n;
  const lang = language === 'ID' || language === 'AR' ? language : 'EN';
  return {title: HEADINGS[lang][slug], body: body as string, seo: SEO[lang][slug]};
}
