import React from 'react';
import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {useLoaderData, redirect} from 'react-router';
import {Link, localizePath} from '~/components/ui/LocaleLink';
import {DataSaleOptOut} from '~/components/privacy/DataSaleOptOut';
import {ArrowRight, MessageCircle, Phone} from 'lucide-react';

import {StructuredData} from '~/components/seo/StructuredData';
import {Breadcrumb} from '~/components/ui/Breadcrumb';
import {generateBreadcrumbSchema, generateWebPageSchema} from '~/lib/seo';
import {PHONE_TEL, getBaseUrl, getBrandLogoUrl, getHreflangLinks, whatsappUrl} from '~/lib/domain';
import {useUi} from '~/lib/ui-strings';
import {fill} from '~/lib/translations';
import {useFreeShippingLabel} from '~/components/cart/CartMilestoneBar';
import {throwMissing, throwOutage} from '~/lib/storefront-errors';
import {normalizeCmsHtml, splitCmsIntro, structureLegalHtml} from '~/lib/cms-html';
import {isLegalSlug, loadLegalPage} from '~/lib/legal-pages';
import {currentLink, movedTo} from '~/lib/redirects';
import {LegalText} from '~/components/layout/LegalText';
import {PageIntro} from '~/components/layout/PageIntro';
import {InfoLinks, infoGroup} from '~/components/layout/InfoLinks';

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

  const moved = movedTo(request.url);
  if (moved) return redirect(moved, 301);
  const localize = (path: string) => localizePath(currentLink(path), new URL(request.url).pathname);

  if (isLegalSlug(handle)) {
    const {title, body, seo} = await loadLegalPage(storefront, handle);
    return {title, seo, handle, intro: null, ...structureLegalHtml(normalizeCmsHtml(body, localize)), locale: storefront.i18n};
  }

  const variables = {
    handle,
    country: storefront.i18n.country,
    language: storefront.i18n.language,
  };
  let data = await storefront
    .query(PAGE_QUERY, {variables, cache: storefront.CacheLong()})
    .catch(throwOutage);
  // A cached miss would hide a new or renamed page for hours: ask Shopify again.
  if (!data?.page) {
    data = await storefront
      .query(PAGE_QUERY, {variables, cache: storefront.CacheNone()})
      .catch(throwOutage);
  }

  if (!data?.page) throwMissing(data, 'Page not found');

  return {
    title: data.page.title,
    ...splitCmsIntro(
      normalizeCmsHtml(
        handle === OPT_OUT_HANDLE ? stripOptOutEmbed(data.page.body) : data.page.body,
        localize,
        {keepContactLinks: handle === 'contact-us'},
      ),
    ),
    headings: [],
    handle,
    seo: data.page.seo,
    locale: storefront.i18n,
  };
}

export default function PageRoute() {
  const {title, html, headings, intro, handle, seo, locale} = useLoaderData<typeof loader>();
  const ui = useUi();
  const shippingThreshold = useFreeShippingLabel();
  const baseUrl = getBaseUrl(undefined, locale?.country, locale?.language);

  const isBrandPage = infoGroup(handle) === 'brand';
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
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb className="mb-6 sm:mb-8" items={[{label: title}]} />

        <PageIntro title={title} kicker={intro?.kicker ?? (infoGroup(handle) === 'legal' ? ui.legalPolicies : ui.pagesKicker)} intro={intro}>
          {handle === 'contact-us' && (
            <div className="flex gap-3 pt-3">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 min-h-12 px-6 bg-accent-cognac hover:bg-accent-cognac-hover text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={PHONE_TEL}
                className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 min-h-12 px-6 border border-accent-cognac text-accent-cognac hover:bg-surface-warm text-sm font-semibold transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {ui.callUs}
              </a>
            </div>
          )}
        </PageIntro>

        {isLegalSlug(handle) ? (
          <LegalText html={html} headings={headings} />
        ) : (
          <article className="cms" dangerouslySetInnerHTML={{__html: html}} />
        )}

        {handle === OPT_OUT_HANDLE && <DataSaleOptOut />}

        <InfoLinks current={handle} />

        {/* Editorial Trust Hallmarks */}
        {isBrandPage && <section className="mt-14 sm:mt-18 p-6 sm:p-10 bg-surface-warm">
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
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
        </section>}

        {/* Bottom Catalog Invitation */}
        {isBrandPage && <section className="mt-12 sm:mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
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
        </section>}
      </div>
    </div>
  );
}
