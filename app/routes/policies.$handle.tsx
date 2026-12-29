import React from 'react';
import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {useLoaderData, redirect} from 'react-router';
import {ShieldCheck} from 'lucide-react';

import {StructuredData} from '~/components/seo/StructuredData';
import {Breadcrumb} from '~/components/ui/Breadcrumb';
import {generateBreadcrumbSchema, generateWebPageSchema} from '~/lib/seo';
import {getBaseUrl, getBrandLogoUrl, getHreflangLinks} from '~/lib/domain';
import {throwMissing, throwOutage} from '~/lib/storefront-errors';
import {normalizeCmsHtml} from '~/lib/cms-html';
import {localizePath} from '~/components/ui/LocaleLink';

const LEGACY_POLICY_REDIRECTS: Record<string, string> = {
  'kebijakan-privasi': 'privacy-policy',
  'syarat-ketentuan': 'terms-of-service',
  'terms-and-conditions': 'terms-of-service',
  'kebijakan-pengembalian': 'refund-policy',
  'kebijakan-pengiriman': 'shipping-policy',
};

const POLICY_META: Record<'ID' | 'AR' | 'EN', Record<string, {title: string; description: string}>> = {
  EN: {
    'privacy-policy': {
      title: 'Privacy Policy & Patron Data Protection Standards - Reven Leather',
      description:
        'Understand how Reven Leather protects your personal information, 256-bit SSL encrypted transactions, and international order fulfillment data.',
    },
    'terms-of-service': {
      title: 'Official Terms of Service & Atelier Conditions - Reven Leather',
      description:
        'Official terms of service, natural 100% full-grain cowhide leather characteristics, bespoke monogramming rules, and ordering policies at Reven Leather.',
    },
    'refund-policy': {
      title: 'Refund, Return & 1-Year Usage Warranty Policy - Reven Leather',
      description:
        'Returns within 30 days of delivery, how to request one on WhatsApp, non-returnable engraved items, refunds and the 1-year usage warranty at Reven Leather.',
    },
    'shipping-policy': {
      title: 'International Shipping, Duties & Delivery Policy - Reven Leather',
      description:
        'Shipping rates, free delivery from USD 85 or Rp 1.300.000, US orders shipped duties-paid, and import duties for other countries at Reven Leather.',
    },
  },
  ID: {
    'privacy-policy': {
      title: 'Kebijakan Privasi & Perlindungan Data Pelanggan - Reven Leather',
      description:
        'Pelajari cara Reven Leather melindungi data pribadi, keamanan transaksi terenkripsi, dan kerahasiaan informasi pengiriman pesanan Anda.',
    },
    'terms-of-service': {
      title: 'Syarat & Ketentuan Resmi Pembelian Produk - Reven Leather',
      description:
        'Syarat dan ketentuan resmi berbelanja produk kulit sapi asli 100% full-grain di Reven Leather, termasuk pemesanan, pembayaran, dan grafir.',
    },
    'refund-policy': {
      title: 'Kebijakan Pengembalian & Garansi Resmi 1 Tahun - Reven Leather',
      description:
        'Ketentuan pengembalian 30 hari, cara mengajukan lewat WhatsApp, produk grafir yang tidak bisa dikembalikan, dan garansi pemakaian 1 tahun Reven Leather.',
    },
    'shipping-policy': {
      title: 'Kebijakan Pengiriman, Ongkir & Bea Masuk - Reven Leather',
      description:
        'Ongkos kirim Rp 20.000 ke seluruh Indonesia, gratis mulai Rp 1.300.000, pengiriman internasional, serta bea masuk dan pajak pesanan Reven Leather.',
    },
  },
  AR: {
    'privacy-policy': {
      title: 'سياسة الخصوصية ومعايير حماية بيانات العملاء - ريفين ليذر',
      description:
        'تعرّف على كيفية حماية ريفين ليذر لبياناتك الشخصية ومعاملاتك المشفرة ومعلومات شحن طلباتك الدولية بأعلى معايير الأمان والخصوصية.',
    },
    'terms-of-service': {
      title: 'الشروط والأحكام الرسمية للشراء والطلبات عبر المتجر - ريفين ليذر',
      description:
        'الشروط والأحكام الرسمية للشراء من ريفين ليذر، بما في ذلك خصائص الجلد الطبيعي الأصلي 100% وخدمات النقش بالليزر المخصصة والمدفوعات.',
    },
    'refund-policy': {
      title: 'سياسة الإرجاع والاستبدال وضمان الاستخدام لمدة عام - ريفين ليذر',
      description:
        'شروط الإرجاع خلال 30 يومًا، وطريقة طلبه عبر واتساب، والمنتجات المنقوشة غير القابلة للإرجاع، والمبالغ المستردة وضمان الاستخدام لمدة عام لدى ريفين ليذر.',
    },
    'shipping-policy': {
      title: 'سياسة الشحن الدولي والرسوم الجمركية والتوصيل - ريفين ليذر',
      description:
        'تكلفة الشحن الدولي والشحن المجاني من 85 دولارًا، وشحن طلبات الولايات المتحدة مع دفع الرسوم مسبقًا، والرسوم الجمركية لبقية الدول لدى ريفين ليذر.',
    },
  },
};

export const meta: MetaFunction<typeof loader> = ({data}) => {
  if (!data?.handle) {
    return [
      {title: 'Policy Not Found - Reven Leather'},
      {name: 'description', content: 'The policy you are looking for could not be found.'},
      {name: 'robots', content: 'noindex, nofollow'},
    ];
  }
  const handle = data.handle;
  const isID = data?.locale?.language === 'ID';
  const isAR = data?.locale?.language === 'AR';
  const langKey: 'ID' | 'AR' | 'EN' = isID ? 'ID' : isAR ? 'AR' : 'EN';
  const seoMeta = POLICY_META[langKey][handle] || POLICY_META.EN[handle];
  const title = seoMeta?.title || `${data.title} - Reven Leather`;
  const description =
    seoMeta?.description ||
    'Official atelier policies, 1-year master craftsman warranty standards, and global terms of service for handcrafted leather goods from Reven Leather.';
  const baseUrl = getBaseUrl(undefined, data?.locale?.country, data?.locale?.language);
  const canonicalUrl = `${baseUrl}/policies/${handle}`;
  const ogImage = getBrandLogoUrl(baseUrl);

  return [
    {title},
    {name: 'description', content: description},
    {tagName: 'link', rel: 'canonical', href: canonicalUrl},
    ...getHreflangLinks(`/policies/${handle}`),
    {name: 'robots', content: 'index, follow, max-image-preview:large'},
    {property: 'og:title', content: title},
    {property: 'og:description', content: description},
    {property: 'og:type', content: 'article'},
    {property: 'og:url', content: canonicalUrl},
    {property: 'og:image', content: ogImage},
    {property: 'og:image:alt', content: title},
    {property: 'og:site_name', content: 'Reven Leather'},
    {property: 'og:locale', content: isID ? 'id_ID' : isAR ? 'ar_AR' : 'en_US'},
    {name: 'twitter:card', content: 'summary_large_image'},
    {name: 'twitter:title', content: title},
    {name: 'twitter:description', content: description},
    {name: 'twitter:image', content: ogImage},
    {name: 'twitter:image:alt', content: title},
  ];
};

const POLICIES_QUERY = `#graphql
  query ShopPolicies(
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    shop {
      privacyPolicy {
        id
        title
        body
      }
      refundPolicy {
        id
        title
        body
      }
      termsOfService {
        id
        title
        body
      }
      shippingPolicy {
        id
        title
        body
      }
    }
    shippingPage: page(handle: "shipping") {
      id
      title
      body
    }
  }
` as const;

/** Page headings; Shopify returns its built-in policy titles in English for every market. */
const POLICY_HEADINGS: Record<'ID' | 'AR' | 'EN', Record<string, string>> = {
  EN: {
    'privacy-policy': 'Privacy Policy',
    'terms-of-service': 'Terms of Service',
    'refund-policy': 'Refund Policy',
    'shipping-policy': 'Shipping Policy',
  },
  ID: {
    'privacy-policy': 'Kebijakan Privasi',
    'terms-of-service': 'Syarat & Ketentuan',
    'refund-policy': 'Kebijakan Pengembalian',
    'shipping-policy': 'Kebijakan Pengiriman',
  },
  AR: {
    'privacy-policy': 'سياسة الخصوصية',
    'terms-of-service': 'الشروط والأحكام',
    'refund-policy': 'سياسة الإرجاع والاسترداد',
    'shipping-policy': 'سياسة الشحن',
  },
};

const VALID_POLICY_HANDLES = new Set([
  'privacy-policy',
  'terms-of-service',
  'refund-policy',
  'shipping-policy',
]);

export async function loader({request, params, context}: LoaderFunctionArgs) {
  const {handle} = params;
  const {storefront} = context;

  if (!handle) {
    throw new Response('Policy handle required', {status: 400});
  }

  // Linked from Shopify's generated privacy policy.
  if (handle === 'contact-information') {
    return redirect(localizePath('/pages/contact-us', new URL(request.url).pathname), 301);
  }

  // 301 Permanent Redirect for legacy Indonesian handles
  if (LEGACY_POLICY_REDIRECTS[handle]) {
    const pathname = new URL(request.url).pathname;
    const prefix = pathname === '/ar' || pathname.startsWith('/ar/') ? '/ar' : '';
    return redirect(`${prefix}/policies/${LEGACY_POLICY_REDIRECTS[handle]}`, 301);
  }

  if (!VALID_POLICY_HANDLES.has(handle)) {
    throw new Response('Policy not found', {status: 404});
  }

  const data = await storefront.query(POLICIES_QUERY, {
    variables: {
      country: storefront.i18n.country,
      language: storefront.i18n.language,
    },
    cache: storefront.CacheLong(),
  }).catch(throwOutage);

  const shop = data?.shop;
  const policyNode =
    handle === 'privacy-policy'
      ? shop?.privacyPolicy
      : handle === 'terms-of-service'
        ? shop?.termsOfService
        : handle === 'refund-policy'
          ? shop?.refundPolicy
          : shop?.shippingPolicy || data?.shippingPage;

  if (!policyNode?.body) throwMissing(data, 'Policy not found');

  const langKey = (storefront.i18n.language === 'ID' || storefront.i18n.language === 'AR'
    ? storefront.i18n.language
    : 'EN') as 'ID' | 'AR' | 'EN';
  const seoMeta = POLICY_META[langKey][handle] || POLICY_META.EN[handle];

  return {
    title: POLICY_HEADINGS[langKey][handle],
    body: normalizeCmsHtml(policyNode.body, (path) => localizePath(path, new URL(request.url).pathname)),
    handle,
    description: seoMeta.description,
    locale: storefront.i18n,
  };
}

export default function PolicyRoute() {
  const {title, body, handle, description, locale} = useLoaderData<typeof loader>();
  const baseUrl = getBaseUrl(undefined, locale?.country, locale?.language);

  const isID = locale?.language === 'ID';
  const isAR = locale?.language === 'AR';
  const breadcrumbSchema = generateBreadcrumbSchema([
    {name: isID ? 'Beranda' : isAR ? 'الرئيسية' : 'Home', url: baseUrl},
    {name: title, url: `${baseUrl}/policies/${handle}`},
  ]);
  const pageSchema = generateWebPageSchema({
    title,
    description,
    url: `${baseUrl}/policies/${handle}`,
  });

  return (
    <div className="min-h-screen bg-canvas py-8 md:py-14">
      <StructuredData schema={[pageSchema as any, breadcrumbSchema as any]} />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb className="mb-6 sm:mb-8" items={[{label: title}]} />
        <div className="text-center mb-10">
          <div className="w-12 h-12 rounded-none bg-surface-warm flex items-center justify-center mx-auto mb-4 text-accent-cognac">
            <ShieldCheck className="w-6 h-6 text-accent-cognac" />
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-text-primary font-normal tracking-[-0.015em]">
            {title}
          </h1>
        </div>

        <div
          className="prose max-w-none text-text-secondary prose-p:text-base leading-relaxed bg-white p-6 sm:p-10 rounded-none space-y-4"
          dangerouslySetInnerHTML={{__html: body}}
        />
      </div>
    </div>
  );
}
