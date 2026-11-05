import React from 'react';
import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {useLoaderData, redirect} from 'react-router';
import {Link} from '~/components/ui/LocaleLink';
import {ArrowRight} from 'lucide-react';

import {StructuredData} from '~/components/seo/StructuredData';
import {Breadcrumb} from '~/components/ui/Breadcrumb';
import {generateBreadcrumbSchema, generateWebPageSchema} from '~/lib/seo';
import {getBaseUrl, getHreflangLinks} from '~/lib/domain';

const LEGACY_PAGE_REDIRECTS: Record<string, string> = {
  'tentang-kami': 'about-us',
  'kisah-kami': 'our-heritage',
  'keahlian-dan-material': 'materials-craftsmanship',
  'garansi-resmi': 'warranty',
  'hubungi-kami': 'contact-us',
  'perawatan-kulit': 'leather-care',
  'layanan-kustom': 'bespoke-corporate',
  'pesanan-custom-b2b': 'bespoke-corporate',
  'pengiriman': 'shipping',
  'informasi-pengiriman': 'shipping',
};

export const meta: MetaFunction<typeof loader> = ({data}) => {
  if (!data?.handle) {
    return [
      {title: 'Page Not Found - Reven Leather'},
      {name: 'description', content: 'The page you are looking for could not be found.'},
      {name: 'robots', content: 'noindex, nofollow'},
    ];
  }
  const handle = data.handle;
  const isID = data?.locale?.language === 'ID';
  const isAR = data?.locale?.language === 'AR';
  const rawTitle = data?.title || (isID ? 'Halaman' : isAR ? 'صفحة' : 'Page');
  const adminSeoTitle = data?.seo?.title?.trim().replace(/\s*\|\s*/g, ' - ');
  const title =
    adminSeoTitle ||
    (isID
      ? `${rawTitle} - Kerajinan Kulit Sapi Asli - Reven Leather`
      : isAR
        ? `${rawTitle} - مشغولات جلدية طبيعية فاخرة - ريفين ليزر`
        : `${rawTitle} - Handcrafted Leather Atelier - Reven Leather`);
  const adminSeoDesc = data?.seo?.description?.trim();
  const description =
    adminSeoDesc ||
    (isID
      ? `${rawTitle} Reven Leather. Karya kerajinan tangan dari 100% kulit sapi asli full-grain Malang dengan garansi resmi pengrajin 1 tahun.`
      : isAR
        ? `${rawTitle} لدى ريفين ليزر. مشغولات جلدية فاخرة مصنوعة يدوياً من الجلد البقري الطبيعي الأصلي 100% مع ضمان الحرفية لمدة عام.`
        : 'Handcrafted 100% full-grain Indonesian cowhide leather goods backed by an official 1-year craftsman warranty from Reven Leather.');
  const baseUrl = getBaseUrl(undefined, data?.locale?.country, data?.locale?.language);
  const canonicalUrl = `${baseUrl}/pages/${handle}`;
  const ogImage = `${baseUrl}/logo.webp`;

  return [
    {title},
    {name: 'description', content: description},
    {tagName: 'link', rel: 'canonical', href: canonicalUrl},
    ...getHreflangLinks(`/pages/${handle}`),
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

const PAGE_QUERY = `#graphql
  query Page(
    $handle: String!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    page(handle: $handle) {
      id
      title
      body
      seo {
        title
        description
      }
    }
  }
` as const;

export async function loader({request, params, context}: LoaderFunctionArgs) {
  const {handle} = params;
  const {storefront} = context;

  if (!handle) {
    throw new Response('Page handle required', {status: 400});
  }

  // 301 Permanent Redirect for legacy Indonesian handles
  if (LEGACY_PAGE_REDIRECTS[handle]) {
    const pathname = new URL(request.url).pathname;
    const prefix = pathname === '/ar' || pathname.startsWith('/ar/') ? '/ar' : '';
    return redirect(`${prefix}/pages/${LEGACY_PAGE_REDIRECTS[handle]}`, 301);
  }

  const data = await storefront.query(PAGE_QUERY, {
    variables: {
      handle,
      country: storefront.i18n.country,
      language: storefront.i18n.language,
    },
    cache: storefront.CacheLong(),
  });

  if (!data?.page) {
    throw new Response('Page not found', {status: 404});
  }

  return {
    title: data.page.title,
    body: data.page.body,
    handle,
    seo: data.page.seo,
    locale: storefront.i18n,
  };
}

export default function PageRoute() {
  const {title, body, handle, seo, locale} = useLoaderData<typeof loader>();
  const baseUrl = getBaseUrl(undefined, locale?.country, locale?.language);

  const isID = locale?.language === 'ID';
  const isAR = locale?.language === 'AR';
  const breadcrumbSchema = generateBreadcrumbSchema([
    {name: isID ? 'Beranda' : isAR ? 'الرئيسية' : 'Home', url: baseUrl},
    {name: title, url: `${baseUrl}/pages/${handle}`},
  ]);
  const pageSchema = generateWebPageSchema({
    title,
    description: seo?.description || undefined,
    url: `${baseUrl}/pages/${handle}`,
  });

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-neutral-900 py-8 sm:py-14 select-none">
      <StructuredData schema={[pageSchema as any, breadcrumbSchema as any]} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb className="mb-6 sm:mb-8" items={[{label: title}]} />

        <header className="mb-12 sm:mb-16 text-center sm:text-left border-b border-[#C29B4A]/25 pb-8 sm:pb-12">
          <div className="text-[11px] font-mono font-medium tracking-[0.28em] text-[#8F4820] uppercase mb-3">
            REVEN LEATHER ATELIER // EST. 2014
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-neutral-900 font-normal tracking-tight leading-[1.08]">
            {title}
          </h1>
        </header>

        <article
          className="prose prose-neutral max-w-none leading-relaxed prose-headings:font-serif prose-headings:font-normal prose-h2:text-2xl prose-h3:text-xl prose-p:text-neutral-700 prose-p:font-light"
          dangerouslySetInnerHTML={{__html: body}}
        />

        {/* Editorial Trust Hallmarks */}
        <section className="mt-20 sm:mt-24 pt-10 sm:pt-14 border-t border-[#C29B4A]/25">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center sm:text-left">
            <div className="space-y-1">
              <div className="text-[10px] font-mono tracking-[0.2em] text-[#8F4820] uppercase font-semibold">
                AUTHENTICITY
              </div>
              <div className="font-serif text-base text-neutral-900 font-normal">
                100% Full-Grain Cowhide
              </div>
              <div className="text-xs text-neutral-600 font-light">
                10x money-back guarantee
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-[10px] font-mono tracking-[0.2em] text-[#8F4820] uppercase font-semibold">
                WARRANTY PROMISE
              </div>
              <div className="font-serif text-base text-neutral-900 font-normal">
                1-Year Craftsman Warranty
              </div>
              <div className="text-xs text-neutral-600 font-light">
                Physical guarantee card included
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-[10px] font-mono tracking-[0.2em] text-[#8F4820] uppercase font-semibold">
                GLOBAL LOGISTICS
              </div>
              <div className="font-serif text-base text-neutral-900 font-normal">
                Worldwide Priority Shipping
              </div>
              <div className="text-xs text-neutral-600 font-light">
                Free shipping on orders over $85
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-[10px] font-mono tracking-[0.2em] text-[#8F4820] uppercase font-semibold">
                ATELIER CARE
              </div>
              <div className="font-serif text-base text-neutral-900 font-normal">
                Direct Concierge Desk
              </div>
              <div className="text-xs text-neutral-600 font-light">
                Dedicated WhatsApp &amp; email
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Catalog Invitation */}
        <section className="mt-16 sm:mt-20 pt-10 border-t border-[#E8E2D8] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left space-y-1">
            <div className="font-serif italic text-xl sm:text-2xl text-neutral-900 font-normal">
              Handcrafted with purpose, passed down with pride.
            </div>
            <div className="text-xs text-neutral-600 font-light">
              Explore all artisan leather creations from our Malang workshop.
            </div>
          </div>
          <Link
            to="/collections/all"
            className="group inline-flex items-center gap-2 text-xs font-mono tracking-[0.2em] uppercase text-[#1A1614] hover:text-[#8F4820] font-medium transition-colors shrink-0"
          >
            <span>View All Collections</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C29B4A] transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
        </section>
      </div>
    </div>
  );
}
