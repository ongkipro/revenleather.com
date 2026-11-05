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

// Localized policy titles/descriptions (Shopify does not translate policy titles via the Storefront API).
const POLICY_META: Record<'ID' | 'AR', Record<string, {title: string; description: string}>> = {
  ID: {
    'privacy-policy': {title: 'Kebijakan Privasi', description: 'Pelajari cara Reven Leather melindungi data pribadi, transaksi terenkripsi, dan informasi pesanan Anda.'},
    'terms-of-service': {title: 'Syarat & Ketentuan', description: 'Syarat dan ketentuan resmi berbelanja produk kulit sapi asli di Reven Leather, termasuk pemesanan dan pembayaran.'},
    'refund-policy': {title: 'Kebijakan Pengembalian & Garansi', description: 'Ketentuan pengembalian, penukaran, dan klaim garansi resmi 1 tahun untuk setiap produk Reven Leather.'},
    'shipping-policy': {title: 'Kebijakan Pengiriman', description: 'Informasi ekspedisi, estimasi waktu pengiriman ke seluruh Indonesia, dan pelacakan nomor resi pesanan Anda.'},
  },
  AR: {
    'privacy-policy': {title: 'سياسة الخصوصية', description: 'تعرّف على كيفية حماية ريفين ليزر لبياناتك الشخصية ومعاملاتك المشفرة ومعلومات طلباتك.'},
    'terms-of-service': {title: 'الشروط والأحكام', description: 'الشروط والأحكام الرسمية للشراء من ريفين ليزر، بما في ذلك الطلب والدفع.'},
    'refund-policy': {title: 'سياسة الاسترجاع والضمان', description: 'شروط الإرجاع والاستبدال ومطالبات الضمان الرسمي لمدة عام على جميع منتجات ريفين ليزر.'},
    'shipping-policy': {title: 'سياسة الشحن', description: 'معلومات الشحن الدولي ومدة التوصيل المتوقعة وتتبع شحنتك.'},
  },
};

const POLICY_SEO_TITLES: Record<string, string> = {
  'privacy-policy': 'Privacy Policy & Patron Data Protection Standards - Reven Leather',
  'terms-of-service': 'Official Terms of Service & Atelier Conditions - Reven Leather',
  'refund-policy': 'Refund, Return & 1-Year Craftsman Warranty Policy - Reven Leather',
  'shipping-policy': 'Worldwide Shipping, Dispatch & Delivery Policy - Reven Leather',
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
  const isID = data?.locale?.country === 'ID' || data?.locale?.language === 'ID';
  const isAR = data?.locale?.language === 'AR';
  const rawTitle = data?.title || 'Policy';
  const title =
    !isID && !isAR && POLICY_SEO_TITLES[handle]
      ? POLICY_SEO_TITLES[handle]
      : `${rawTitle} - Reven Leather`;
  const description =
    data?.description ||
    'Official atelier policies, 1-year master craftsman warranty standards, and global terms of service for handcrafted leather goods from Reven Leather.';
  const baseUrl = getBaseUrl(undefined, data?.locale?.country, data?.locale?.language);
  const canonicalUrl = `${baseUrl}/policies/${handle}`;
  const ogImage = `${baseUrl}/logo.webp`;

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

  let title = 'Atelier Policy';
  let body = '';
  let description =
    'Official policies, 1-year craftsman warranty standards, and terms of service from Reven Leather.';

  try {
    const data = await storefront.query(POLICIES_QUERY, {
      variables: {
        country: storefront.i18n.country,
        language: storefront.i18n.language,
      },
      cache: storefront.CacheLong(),
    });

    const shop = data?.shop;

    if (handle === 'privacy-policy') {
      title = shop?.privacyPolicy?.title || 'Privacy Policy';
      description =
        'Understand how Reven Leather protects your personal information, 256-bit SSL encrypted transactions, and international order fulfillment data.';
      body =
        shop?.privacyPolicy?.body ||
        `<h3>1. Privacy Commitment & Scope</h3>
<p>CV Reven Kreatif Industri ("Reven Leather") is deeply committed to upholding and safeguarding the personal privacy of our patrons worldwide. This Privacy Policy details how your personal data is collected, handled, and securely stored when you browse or make a purchase from revenleather.com.</p>

<h3>2. Information We Collect</h3>
<p>When you place an order or create an atelier account with Reven Leather, we collect the necessary information required for fulfillment and warranty registration:</p>
<ul>
  <li><strong>Contact Details:</strong> Full name, telephone number (for courier dispatch), and email address.</li>
  <li><strong>Shipping Destination:</strong> Complete delivery address including city, postal code, and country.</li>
  <li><strong>Transaction Ledger:</strong> Purchased pieces, order amount, and payment authorization timestamps issued by our certified payment partners.</li>
  <li><strong>Bespoke Monogramming Data:</strong> Names, initials, or bespoke coordinates submitted for precision laser personalization.</li>
</ul>

<h3>3. Purpose of Data Processing</h3>
<p>Your information is utilized solely for operational excellence:</p>
<ul>
  <li>Accurately preparing, inspecting, and dispatching your leather goods through trusted international courier services.</li>
  <li>Transmitting real-time tracking numbers and registering your physical 1-Year Craftsman Warranty.</li>
  <li>Providing dedicated concierge support, hardware repairs, and product maintenance assistance.</li>
</ul>
<p>We <strong>never</strong> sell, rent, or trade your personal data to any external parties.</p>

<h3>4. Payment Security & Encryption</h3>
<p>All payments are processed through official 256-bit SSL encrypted Shopify checkout gateways complying with PCI-DSS Level 1 security standards. We do not store raw credit card numbers or banking credentials on our servers.</p>

<h3>5. Data Rights & Concierge Contact</h3>
<p>You maintain the right to inspect, update, or request deletion of your personal account information at any time by contacting our atelier concierge at <strong>revenleather@gmail.com</strong>.</p>`;
    } else if (handle === 'terms-of-service') {
      title = shop?.termsOfService?.title || 'Terms of Service';
      description =
        'Official terms of service, natural 100% full-grain cowhide leather characteristics, bespoke monogramming rules, and ordering policies at Reven Leather.';
      body =
        shop?.termsOfService?.body ||
        `<h3>1. Agreement to Terms</h3>
<p>Welcome to the official digital atelier of Reven Leather, operated by <strong>CV Reven Kreatif Industri</strong> based in Malang, East Java, Indonesia. By accessing our platform and placing an order, you agree to these Terms of Service in their entirety.</p>

<h3>2. Natural Leather Characteristics</h3>
<p>Every piece crafted by Reven Leather is shaped from <strong>100% genuine full-grain cowhide</strong> (including Waxed Crazy Horse, Pull-Up, and Milled Nappa). Natural surface markings, subtle grain shifts, and organic pull-up color tones are hallmarks of genuine full-grain leather, not manufacturing defects.</p>

<h3>3. Pricing & Currency</h3>
<p>All catalog prices are listed in United States Dollars (USD) and represent net prices at the time of purchase. Applicable taxes and shipping fees are calculated transparently at checkout.</p>

<h3>4. Bespoke Laser Monogramming</h3>
<p>Orders customized with personalized laser initials or names are crafted permanently to customer specifications. Patrons are responsible for reviewing correct spelling before final submission. Personalized items cannot be returned due to change of preference unless structural defects are present.</p>

<h3>5. Intellectual Property</h3>
<p>The trademarks "Reven Leather", associated atelier emblems, product photography, editorial prose, and design blueprints remain the exclusive intellectual property of CV Reven Kreatif Industri.</p>

<h3>6. Governing Jurisdiction</h3>
<p>These terms are governed by the commercial laws of the Republic of Indonesia. Any disputes arising shall be resolved via mutual consultation and amicable mediation.</p>`;
    } else if (handle === 'refund-policy') {
      title = shop?.refundPolicy?.title || 'Refund & Warranty Policy';
      description =
        'Our 30-day structural defect exchange policy, 10x full-grain leather authenticity guarantee, and official 1-year master craftsman warranty coverage.';
      body =
        shop?.refundPolicy?.body ||
        `<h3>1. 10x Leather Authenticity Guarantee</h3>
<p>Reven Leather stands unequivocally behind our materials. If any piece is verified through accredited testing not to be 100% genuine cowhide, we provide an immediate 1000% refund (10 times the purchase value) with zero hesitation.</p>

<h3>2. 30-Day Defect Exchange Policy</h3>
<p>Should your piece arrive with an unexpected structural flaw (such as loose seam stitching, non-functional zipper mechanisms, or compromised hardware), you are entitled to a <strong>complimentary brand-new replacement</strong> subject to the following criteria:</p>
<ul>
  <li>Defect notification must be submitted within <strong>30 calendar days</strong> of parcel delivery.</li>
  <li>Photo or video documentation of the issue must be provided to our concierge team.</li>
  <li>The item must remain in unused condition with its original dustbag and presentation box.</li>
  <li>All replacement shipping expenses are fully absorbed by Reven Leather.</li>
</ul>

<h3>3. 1-Year Comprehensive Craftsman Warranty</h3>
<p>Every piece is protected by our official 1-Year Warranty covering complimentary repairs for seam stitching, zipper sliders, and metal hardware under normal everyday use.</p>

<h3>4. Warranty Exclusions</h3>
<p>Warranty coverage does not extend to damage resulting from extreme misuse (such as sharp knife lacerations, open flame exposure, corrosive acid spills, or excessive moisture neglect resulting from improper storage).</p>`;
    } else if (handle === 'shipping-policy') {
      title = shop?.shippingPolicy?.title || 'Worldwide Shipping Policy';
      description =
        'Worldwide shipping information, complimentary priority delivery over $85 USD, rigid hardbox packaging standards, and 100% transit loss insurance.';
      body =
        shop?.shippingPolicy?.body ||
        `<h3>1. Atelier Dispatch & Fulfillment Center</h3>
<p>All orders are inspected, finished, and dispatched directly from our dedicated workshop in <strong>Bululawang, Malang Regency, East Java 65171, Indonesia</strong>. Fulfillment operates Monday through Saturday (08:00 – 17:00 GMT+7).</p>

<h3>2. Dispatch Timelines</h3>
<ul>
  <li><strong>Standard Catalog Pieces:</strong> Hand-packed and dispatched within 24 to 48 business hours.</li>
  <li><strong>Bespoke Laser Monogramming:</strong> Requires 1 additional business day for precision calibration and quality control.</li>
</ul>

<h3>3. Free Worldwide Shipping Milestone</h3>
<p>We are pleased to provide <strong>Complimentary Worldwide Priority Shipping</strong> on all orders totaling <strong>$85 USD or greater</strong>. For orders below $85 USD, a flat global shipping fee of $15 USD is applied at checkout.</p>

<h3>4. Estimated Transit Durations</h3>
<ul>
  <li><strong>Southeast Asia (Singapore, Malaysia, Thailand):</strong> 3 – 5 business days.</li>
  <li><strong>East Asia & Oceania (Japan, South Korea, Australia):</strong> 4 – 7 business days.</li>
  <li><strong>North America (United States, Canada):</strong> 5 – 9 business days.</li>
  <li><strong>Europe & Rest of World:</strong> 6 – 10 business days.</li>
</ul>

<h3>5. Insured Packaging & Parcel Tracking</h3>
<p>Every order is wrapped in an unbleached cotton dustbag and presented inside a rigid cardboard unboxing box. Parcels include full transit loss insurance and real-time end-to-end international tracking dispatched to your email upon fulfillment.</p>`;
    }
  } catch (e) {
    console.error(e);
  }

  const localized = POLICY_META[storefront.i18n.language as 'ID' | 'AR']?.[handle];
  if (localized) {
    title = localized.title;
    description = localized.description;
  }

  return {title, body, handle, description, locale: storefront.i18n};
}

export default function PolicyRoute() {
  const {title, body, handle, description, locale} = useLoaderData<typeof loader>();
  const baseUrl = getBaseUrl(undefined, locale?.country, locale?.language);

  const breadcrumbSchema = generateBreadcrumbSchema([
    {name: 'Home', url: baseUrl},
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
