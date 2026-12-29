import React from 'react';
import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {useLoaderData, redirect} from 'react-router';
import {Link, localizePath} from '~/components/ui/LocaleLink';
import {DataSaleOptOut} from '~/components/privacy/DataSaleOptOut';
import {ArrowRight} from 'lucide-react';

import {StructuredData} from '~/components/seo/StructuredData';
import {Breadcrumb} from '~/components/ui/Breadcrumb';
import {generateBreadcrumbSchema, generateWebPageSchema} from '~/lib/seo';
import {getBaseUrl, getBrandLogoUrl, getHreflangLinks} from '~/lib/domain';
import {useUi} from '~/lib/ui-strings';
import {fill} from '~/lib/translations';
import {useFreeShippingLabel} from '~/components/cart/CartMilestoneBar';
import {throwMissing, throwOutage} from '~/lib/storefront-errors';
import {normalizeCmsHtml} from '~/lib/cms-html';

const LEGACY_PAGE_REDIRECTS: Record<string, string> = {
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

export const meta: MetaFunction<typeof loader> = ({data}) => {
  if (!data?.handle) {
    return [
      {title: 'Page Not Found - Reven Leather'},
      {
        name: 'description',
        content: 'The page you are looking for could not be found.',
      },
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
        ? `${rawTitle} - مشغولات جلدية طبيعية فاخرة - ريفين ليذر`
        : `${rawTitle} - Handcrafted Leather Atelier - Reven Leather`);
  const adminSeoDesc = data?.seo?.description?.trim();
  const description =
    adminSeoDesc ||
    (isID
      ? `${rawTitle} Reven Leather. Karya kerajinan tangan dari 100% kulit sapi asli full-grain Malang dengan garansi resmi pengrajin 1 tahun.`
      : isAR
        ? `${rawTitle} لدى ريفين ليذر. مشغولات جلدية فاخرة مصنوعة يدوياً من الجلد البقري الطبيعي الأصلي 100% مع ضمان الحرفية لمدة عام.`
        : 'Handcrafted 100% full-grain Indonesian cowhide leather goods backed by an official 1-year craftsman warranty from Reven Leather.');
  const baseUrl = getBaseUrl(
    undefined,
    data?.locale?.country,
    data?.locale?.language,
  );
  const canonicalUrl = `${baseUrl}/pages/${handle}`;
  const ogImage = getBrandLogoUrl(baseUrl);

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
    {
      property: 'og:locale',
      content: isID ? 'id_ID' : isAR ? 'ar_AR' : 'en_US',
    },
    {name: 'twitter:card', content: 'summary_large_image'},
    {name: 'twitter:title', content: title},
    {name: 'twitter:description', content: description},
    {name: 'twitter:image', content: ogImage},
    {name: 'twitter:image:alt', content: title},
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

const OPT_OUT_HANDLE = 'data-sharing-opt-out';

/** Drops Shopify's embedded opt-out form; <DataSaleOptOut> replaces it. */
const stripOptOutEmbed = (html: string) =>
  html
    .replace(/<div id="pc--optOutFormContainer"[\s\S]*?<\/div>/i, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<link\b[^>]*>/gi, '');

export async function loader({request, params, context}: LoaderFunctionArgs) {
  const {handle} = params;
  const {storefront} = context;

  if (!handle) {
    throw new Response('Page handle required', {status: 400});
  }

  if (LEGACY_PAGE_REDIRECTS[handle]) {
    const pathname = new URL(request.url).pathname;
    const prefix =
      pathname === '/ar' || pathname.startsWith('/ar/') ? '/ar' : '';
    return redirect(`${prefix}/pages/${LEGACY_PAGE_REDIRECTS[handle]}`, 301);
  }

  const data = await storefront.query(PAGE_QUERY, {
    variables: {
      handle,
      country: storefront.i18n.country,
      language: storefront.i18n.language,
    },
    cache: storefront.CacheLong(),
  }).catch(throwOutage);

  if (!data?.page) throwMissing(data, 'Page not found');

  return {
    title: data.page.title,
    body: normalizeCmsHtml(
      handle === OPT_OUT_HANDLE ? stripOptOutEmbed(data.page.body) : data.page.body,
      (path) => localizePath(path, new URL(request.url).pathname),
    ),
    handle,
    seo: data.page.seo,
    locale: storefront.i18n,
  };
}

export default function PageRoute() {
  const {title, body, handle, seo, locale} = useLoaderData<typeof loader>();
  const ui = useUi();
  const shippingThreshold = useFreeShippingLabel();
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
    <div className="min-h-screen bg-canvas text-text-primary py-8 sm:py-14">
      <StructuredData schema={[pageSchema as any, breadcrumbSchema as any]} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb className="mb-6 sm:mb-8" items={[{label: title}]} />

        <header className="mb-10 sm:mb-14 text-center sm:text-start">
          <div className="text-xs font-sans font-semibold tracking-[0.16em] text-accent-cognac uppercase mb-3">
            {ui.pagesKicker}
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-text-primary font-normal tracking-[-0.015em] leading-[1.08]">
            {title}
          </h1>
        </header>

        <article
          className="prose prose-neutral max-w-none leading-relaxed prose-headings:font-serif prose-headings:font-normal prose-headings:tracking-[-0.015em] prose-h2:text-2xl prose-h3:text-xl prose-p:text-base prose-p:text-text-secondary"
          dangerouslySetInnerHTML={{__html: body}}
        />

        {handle === OPT_OUT_HANDLE && <DataSaleOptOut />}

        {/* Editorial Trust Hallmarks */}
        <section className="mt-14 sm:mt-18 p-6 sm:p-10 bg-surface-warm">
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center sm:text-start">
            {[
              [ui.pillarAuthKicker, ui.pillarAuthTitle, ui.pillarAuthBody],
              [
                ui.pillarWarrantyKicker,
                ui.pillarWarrantyTitle,
                ui.pillarWarrantyBody,
              ],
              [
                ui.pillarShipKicker,
                ui.pillarShipTitle,
                fill(ui.pillarShipBody, {amount: shippingThreshold}),
              ],
              [ui.pillarCareKicker, ui.pillarCareTitle, ui.pillarCareBody],
            ].map(([kicker, heading, desc]) => (
              <li key={kicker} className="space-y-1.5">
                <span className="block text-xs font-sans tracking-[0.14em] text-accent-cognac uppercase font-semibold">
                  {kicker}
                </span>
                <span className="block font-serif text-lg text-text-primary font-normal">
                  {heading}
                </span>
                <span className="block text-xs font-sans text-text-secondary leading-relaxed">
                  {desc}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Bottom Catalog Invitation */}
        <section className="mt-12 sm:mt-14 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-start space-y-1">
            <div className="font-serif italic text-xl sm:text-2xl text-text-primary font-normal">
              {ui.pagesClosingTitle}
            </div>
            <div className="text-sm font-sans text-text-secondary">
              {ui.pagesClosingBody}
            </div>
          </div>
          <Link
            to="/collections/all"
            className="group inline-flex items-center gap-2 min-h-11 text-xs font-sans tracking-[0.14em] uppercase text-text-primary hover:text-accent-cognac font-semibold transition-colors shrink-0"
          >
            <span>{ui.viewAllCollections}</span>
            <ArrowRight
              className="w-4 h-4 text-accent-cognac transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180"
              aria-hidden="true"
            />
          </Link>
        </section>
      </div>
    </div>
  );
}
