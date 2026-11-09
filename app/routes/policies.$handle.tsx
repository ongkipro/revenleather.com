import React from 'react';
import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {useLoaderData, redirect} from 'react-router';
import {ShieldCheck} from 'lucide-react';

import {StructuredData} from '~/components/seo/StructuredData';
import {Breadcrumb} from '~/components/ui/Breadcrumb';
import {generateBreadcrumbSchema, generateWebPageSchema} from '~/lib/seo';
import {getBaseUrl, getHreflangLinks} from '~/lib/domain';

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
      title: 'Refund, Return & 1-Year Craftsman Warranty Policy - Reven Leather',
      description:
        'Our 30-day structural defect exchange policy, 10x full-grain leather authenticity guarantee, and official 1-year master craftsman warranty coverage.',
    },
    'shipping-policy': {
      title: 'Worldwide Shipping, Dispatch & Delivery Policy - Reven Leather',
      description:
        'Worldwide shipping information, complimentary priority delivery over $85 USD, rigid hardbox packaging standards, and 100% transit loss insurance.',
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
        'Ketentuan pengembalian, penukaran produk cacat produksi, dan klaim garansi resmi pengrajin 1 tahun untuk setiap karya Reven Leather.',
    },
    'shipping-policy': {
      title: 'Kebijakan Pengiriman & Standar Pengemasan Resmi - Reven Leather',
      description:
        'Informasi ekspedisi pengiriman, standar kemasan kotak eksklusif, estimasi waktu tiba, dan pelacakan nomor resi pesanan Reven Leather.',
    },
  },
  AR: {
    'privacy-policy': {
      title: 'سياسة الخصوصية ومعايير حماية بيانات العملاء - ريفين ليزر',
      description:
        'تعرّف على كيفية حماية ريفين ليزر لبياناتك الشخصية ومعاملاتك المشفرة ومعلومات شحن طلباتك الدولية بأعلى معايير الأمان والخصوصية.',
    },
    'terms-of-service': {
      title: 'الشروط والأحكام الرسمية للشراء والطلبات - ريفين ليزر',
      description:
        'الشروط والأحكام الرسمية للشراء من ريفين ليزر، بما في ذلك خصائص الجلد الطبيعي الأصلي 100% وخدمات النقش بالليزر المخصصة والمدفوعات.',
    },
    'refund-policy': {
      title: 'سياسة الاسترجاع والاستبدال والضمان الرسمي - ريفين ليزر',
      description:
        'شروط الإرجاع والاستبدال ومطالبات الضمان الرسمي للحرفيين لمدة عام كامل على جميع منتجات الجلد الطبيعي لدى ريفين ليزر.',
    },
    'shipping-policy': {
      title: 'سياسة الشحن الدولي السريع والتوصيل المؤمّن - ريفين ليزر',
      description:
        'معلومات الشحن الدولي السريع ومدة التوصيل المتوقعة ومعايير التغليف الفاخر وتتبع شحنتك المؤمّنة بالكامل لدى ريفين ليزر.',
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
  const ogImage = `${baseUrl.replace(/\/ar$/, "")}/logo.webp`;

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
    {name: 'author', content: 'Reven Leather'},
    {name: 'publisher', content: 'Reven Leather'},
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
  });

  const shop = data?.shop;
  const policyNode =
    handle === 'privacy-policy'
      ? shop?.privacyPolicy
      : handle === 'terms-of-service'
        ? shop?.termsOfService
        : handle === 'refund-policy'
          ? shop?.refundPolicy
          : shop?.shippingPolicy || data?.shippingPage;

  if (!policyNode?.body) {
    throw new Response('Policy not found', {status: 404});
  }

  const langKey = (storefront.i18n.language === 'ID' || storefront.i18n.language === 'AR'
    ? storefront.i18n.language
    : 'EN') as 'ID' | 'AR' | 'EN';
  const seoMeta = POLICY_META[langKey][handle] || POLICY_META.EN[handle];

  return {
    title: policyNode.title,
    body: policyNode.body,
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
    <div className="min-h-screen bg-canvas py-8 md:py-14 select-none">
      <StructuredData schema={[pageSchema as any, breadcrumbSchema as any]} />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb className="mb-6 sm:mb-8" items={[{label: title}]} />
        <div className="text-center mb-10">
          <div className="w-12 h-12 rounded-none bg-[#FAF8F5] border border-[#DCD5C8] flex items-center justify-center mx-auto mb-4 text-[#8F4820]">
            <ShieldCheck className="w-6 h-6 text-[#C29B4A]" />
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#1A1614] font-normal">
            {title}
          </h1>
          <div className="w-12 h-px bg-[#C29B4A]/60 mx-auto mt-3" />
        </div>

        <div
          className="prose prose-sm sm:prose max-w-none text-[#5E564E] leading-relaxed bg-[#FAF8F5] p-6 sm:p-10 rounded-none border border-[#DCD5C8] space-y-4"
          dangerouslySetInnerHTML={{__html: body}}
        />
      </div>
    </div>
  );
}
