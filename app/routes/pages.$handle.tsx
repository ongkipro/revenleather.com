import React, {useState} from 'react';
import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {useLoaderData, redirect} from 'react-router';
import {Link} from '~/components/ui/LocaleLink';
import {
  ShieldCheck,
  Award,
  Truck,
  MessageCircle,
  ArrowRight,
  MapPin,
  Clock,
  Mail,
  Sparkles,
  ExternalLink,
  Quote,
  Plus,
  Minus,
  PackageCheck,
  Droplets,
  Wind,
  SunMedium,
  PenTool,
  Briefcase,
} from 'lucide-react';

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
  const isID = data?.locale?.country === 'ID' || data?.locale?.language === 'ID';
  const isAR = data?.locale?.language === 'AR';
  const rawTitle = data?.title || 'Page';
  const adminSeoTitle = data?.seo?.title?.replace(/\s*\|\s*/g, ' - ');
  const title = adminSeoTitle || `${rawTitle} - Reven Leather`;
  const description =
    data?.seo?.description ||
    'Handcrafted 100% full-grain Indonesian cowhide leather goods backed by an official 1-year craftsman warranty from Reven Leather.';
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

  let title = 'Reven Leather';
  let body = '';
  let seo: {title?: string | null; description?: string | null} | null | undefined = undefined;

  try {
    const data = await storefront.query(PAGE_QUERY, {
      variables: {
        handle,
        country: storefront.i18n.country,
        language: storefront.i18n.language,
      },
      cache: storefront.CacheLong(),
    });

    if (data?.page) {
      title = data.page.title;
      body = data.page.body;
      seo = data.page.seo;
    }
  } catch (e) {
    console.error(e);
  }

  // Shopify (Translate & Adapt) owns localized page title/SEO; the English copy below is only a fallback.
  const shopifyTitle = title !== 'Reven Leather' ? title : undefined;
  const shopifySeo = seo;

  // Fallbacks and SEO for the 9 canonical English pages
  if (handle === 'about-us') {
    title = 'About the Atelier';
    seo = {
      title: 'About Our Malang Leather Atelier & Craftsmen - Reven Leather',
      description:
        'Discover the craftsmanship and dedication of Reven Leather in Malang, East Java. Creating 100% full-grain leather goods with a 1-year warranty.',
    };
  } else if (handle === 'our-heritage') {
    title = 'Our Heritage';
    seo = {
      title: 'Our Heritage & Artisanal Leathercraft Journey - Reven Leather',
      description:
        'The founding journey of Reven Leather since 2014 from Malang, East Java, empowering local artisans and shipping full-grain leather goods worldwide.',
    };
  } else if (handle === 'materials-craftsmanship') {
    title = 'Materials & Craftsmanship';
    seo = {
      title: 'Full-Grain Leather Materials & Craftsmanship - Reven Leather',
      description:
        'Explore our signature Crazy Horse, Pull-Up, and Milled Nappa leather hides, paired with bonded nylon stitching and solid antiqued brass hardware.',
    };
  } else if (handle === 'warranty') {
    title = '1-Year Official Warranty';
    seo = {
      title: 'Official 1-Year Master Craftsman Warranty - Reven Leather',
      description:
        'Official 1-year warranty coverage on all Reven Leather pieces: 10x leather authenticity guarantee, zipper repairs, and lifetime hardware servicing.',
    };
  } else if (handle === 'contact-us') {
    title = 'Contact Our Atelier';
    seo = {
      title: 'Contact Our Malang Atelier & Concierge Desk - Reven Leather',
      description:
        'Direct communication channels with the Reven Leather atelier in Malang. Inquire about product specifications, bespoke orders, and concierge support.',
    };
  } else if (handle === 'leather-care') {
    title = 'Leather Care Guide';
    seo = {
      title: 'Full-Grain Cowhide Leather Care & Maintenance - Reven Leather',
      description:
        'Comprehensive guide to caring for your full-grain Crazy Horse, Pull-Up, and Nappa leather goods to nurture a deep, timeless patina over decades.',
    };
  } else if (handle === 'faq') {
    title = 'Frequently Asked Questions';
    seo = {
      title: 'Frequently Asked Questions & Atelier Support - Reven Leather',
      description:
        'Answers regarding 100% full-grain leather authenticity, global shipping, 1-year warranty, custom laser monogramming, and ordering procedures.',
    };
  } else if (handle === 'bespoke-corporate') {
    title = 'Bespoke & Corporate Commissions';
    seo = {
      title: 'Bespoke Monogramming & Corporate Commissions - Reven Leather',
      description:
        'Precision laser monogramming and custom corporate leather gifts crafted from 100% genuine full-grain cowhide with official corporate invoice.',
    };
  } else if (handle === 'shipping') {
    title = 'Shipping & Delivery Policy';
    seo = {
      title: 'Worldwide Shipping & Atelier Delivery Protocol - Reven Leather',
      description:
        'Worldwide shipping information, complimentary delivery on orders over $85 USD, rigid hardbox packaging standards, and 100% transit loss insurance.',
    };
  } else if (!shopifyTitle) {
    throw new Response('Page not found', {status: 404});
  }

  if (storefront.i18n.language !== 'EN') {
    if (shopifyTitle) title = shopifyTitle;
    if (shopifySeo?.title || shopifySeo?.description) {
      seo = {
        title: shopifySeo.title || seo?.title,
        description: shopifySeo.description || seo?.description,
      };
    }
  }

  return {title, body, handle, seo, locale: storefront.i18n};
}

export default function PageRoute() {
  const {title, body, handle, seo, locale} = useLoaderData<typeof loader>();
  const baseUrl = getBaseUrl(undefined, locale?.country, locale?.language);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const getPageKicker = () => {
    switch (handle) {
      case 'about-us':
        return 'ATELIER MALANG // EST. 2014';
      case 'our-heritage':
        return 'FOUNDING CHRONICLES // FROM MALANG TO THE WORLD';
      case 'materials-craftsmanship':
        return 'ANATOMY OF LEATHER // ARTISANAL SPECIFICATIONS';
      case 'warranty':
        return 'ATELIER PROMISE // 365-DAY COVERAGE';
      case 'contact-us':
        return 'DIRECT CONCIERGE // ATELIER CONTACT';
      case 'leather-care':
        return 'ATELIER CARE GUIDE // PRESERVING THE GRAIN';
      case 'faq':
        return 'KNOWLEDGE BASE // FREQUENT INQUIRIES';
      case 'bespoke-corporate':
        return 'BESPOKE COMMISSIONS & CORPORATE ATELIER';
      case 'shipping':
        return 'GLOBAL LOGISTICS // DISPATCH & DELIVERY';
      default:
        return 'REVEN LEATHER ATELIER';
    }
  };

  const breadcrumbSchema = generateBreadcrumbSchema([
    {name: 'Home', url: baseUrl},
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
        {/* Breadcrumb Navigation */}
        <Breadcrumb className="mb-6 sm:mb-8" items={[{label: title}]} />

        {/* Editorial Page Header - Pure Typography */}
        <header className="mb-14 sm:mb-20 text-center sm:text-left border-b border-[#C29B4A]/25 pb-10 sm:pb-14">
          <div className="text-[11px] font-mono font-medium tracking-[0.28em] text-[#C29B4A] uppercase mb-4">
            {getPageKicker()}
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-neutral-900 font-normal tracking-tight leading-[1.08]">
            {title}
          </h1>
          <p className="mt-5 font-serif italic text-lg sm:text-2xl text-neutral-700 leading-relaxed max-w-2xl">
            {handle === 'about-us' &&
              'Dedicated to transforming 100% full-grain leather into timeless, character-rich everyday companions.'}
            {handle === 'our-heritage' &&
              'A journey begun in 2014, bridging traditional Indonesian saddlery craft with contemporary functional carry.'}
            {handle === 'materials-craftsmanship' &&
              'An intimate understanding of our signature hides: Crazy Horse, Pull-Up, and Milled Nappa.'}
            {handle === 'warranty' &&
              'A 10x authenticity guarantee and comprehensive physical 1-year warranty on every stitch and hardware element.'}
            {handle === 'contact-us' &&
              'Direct communication with our Malang workshop for product consultations, bespoke commissions, and care.'}
            {handle === 'leather-care' &&
              'Nurturing grain flexibility, organic aroma, and the classic patina of tropical full-grain leather.'}
            {handle === 'faq' &&
              'Transparent answers covering leather authenticity, international orders, warranty servicing, and bespoke engraving.'}
            {handle === 'bespoke-corporate' &&
              'Precision laser monogramming and tailor-made artisan leather collections for institutions and enterprises.'}
            {handle === 'shipping' &&
              'Secure packaging protocols, reliable global dispatch, and complete transit insurance on every order.'}
          </p>
        </header>

        {/* 1. ABOUT US */}
        {handle === 'about-us' && (
          <article className="space-y-16 sm:space-y-20">
            {/* Manifesto Section */}
            <section className="space-y-6">
              <p className="text-base sm:text-xl text-neutral-800 font-light leading-relaxed">
                In an era dominated by synthetic substitutes that peel and degrade within seasons,{' '}
                <strong className="font-medium text-neutral-900">Reven Leather</strong> was founded upon a singular conviction: discerning individuals deserve utilitarian heirlooms made from genuine, unadulterated full-grain cowhide that grow richer with age.
              </p>
              <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                Operating under <strong>CV Reven Kreatif Industri</strong> in Malang Regency, East Java, Indonesia, our atelier is dedicated exclusively to working with selected premium cowhide hides, refusing synthetic PU, PVC, or split-leather compromises.
              </p>
            </section>

            {/* 3 Pillars */}
            <section className="space-y-8 border-t border-[#E8E2D8] pt-12 sm:pt-16">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                THREE FOUNDATIONAL PILLARS // ATELIER ETHOS
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
                <div className="space-y-3">
                  <div className="font-serif text-3xl sm:text-4xl text-[#C29B4A]/80 font-light">
                    01
                  </div>
                  <h2 className="font-serif text-xl sm:text-2xl font-normal text-neutral-900">
                    100% Full-Grain Cowhide
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Pure, uncorrected natural leather selected for grain integrity. We reject artificial coatings or composite fillers that crack over time.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="font-serif text-3xl sm:text-4xl text-[#C29B4A]/80 font-light">
                    02
                  </div>
                  <h2 className="font-serif text-xl sm:text-2xl font-normal text-neutral-900">
                    Empowered Artisans
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Handcrafted directly by master leatherworkers in Bululawang and Dampit, Malang, fostering generational craftsmanship and economic autonomy.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="font-serif text-3xl sm:text-4xl text-[#C29B4A]/80 font-light">
                    03
                  </div>
                  <h2 className="font-serif text-xl sm:text-2xl font-normal text-neutral-900">
                    Natural Patina Evolution
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    <em>More Than Leather, It’s Character</em>. Through daily contact, full-grain leather absorbs organic oils, cultivating a lustrous patina unique to its owner.
                  </p>
                </div>
              </div>
            </section>

            {/* Dedication Statistics */}
            <section className="border-t border-[#E8E2D8] pt-12 sm:pt-16">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold mb-8">
                ATELIER RECORD // VERIFIED BENCHMARKS
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10">
                <div className="space-y-1.5">
                  <div className="font-serif text-4xl sm:text-5xl text-neutral-900 font-normal">
                    2014
                  </div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#C29B4A]">
                    Founded
                  </div>
                  <div className="text-xs text-neutral-500 font-light">
                    Began in a modest workshop in Malang
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="font-serif text-4xl sm:text-5xl text-neutral-900 font-normal">
                    100%
                  </div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#C29B4A]">
                    Genuine Cowhide
                  </div>
                  <div className="text-xs text-neutral-500 font-light">
                    Backed by a 10x money-back authenticity guarantee
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="font-serif text-4xl sm:text-5xl text-neutral-900 font-normal">
                    1 Year
                  </div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#C29B4A]">
                    Craftsman Warranty
                  </div>
                  <div className="text-xs text-neutral-500 font-light">
                    Physical guarantee card for complimentary servicing
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="font-serif text-4xl sm:text-5xl text-neutral-900 font-normal">
                    Global
                  </div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#C29B4A]">
                    Worldwide Delivery
                  </div>
                  <div className="text-xs text-neutral-500 font-light">
                    Delivered to collectors across Asia, America &amp; Europe
                  </div>
                </div>
              </div>
            </section>

            {/* Quality Standard */}
            <section className="border-t border-[#E8E2D8] pt-12 sm:pt-16 space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl text-neutral-900 font-normal">
                Uncompromising Construction Standards
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                Structural endurance is our benchmark. Every panel is assembled using bonded, wax-coated nylon threads engineered to withstand humid tropical climates and tension stress. Hardware is cast from solid anti-tarnish alloys, and raw edges are carefully burnished with pure organic beeswax.
              </p>
            </section>
          </article>
        )}

        {/* 2. OUR HERITAGE */}
        {handle === 'our-heritage' && (
          <article className="space-y-16 sm:space-y-20">
            <section className="space-y-6">
              <h2 className="font-serif text-2xl sm:text-3xl text-neutral-900 font-normal">
                A Journey Rooted in Craftsmanship
              </h2>
              <p className="text-base sm:text-lg text-neutral-700 font-light leading-relaxed">
                In 2014, in a quiet quarter of Bululawang, Malang, <strong>Galih Tri Pamungkas</strong> alongside <strong>Fajar Teguh Pribadi</strong> observed an urgent challenge: traditional master leatherworkers in their community were losing livelihood to cheap synthetic imports, forcing craftsmen to leave their ancestral villages.
              </p>
              <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                With humble resources, they began with a straightforward conviction: borrowing handmade leather wallet samples from local artisans, photographing them in natural morning light, and connecting traditional Indonesian leathercraft directly with discerning collectors.
              </p>
            </section>

            {/* Founder Quote */}
            <section className="border-y border-[#C29B4A]/30 py-8 sm:py-12 my-10 space-y-4">
              <Quote className="w-8 h-8 text-[#C29B4A]/50" />
              <p className="font-serif italic text-xl sm:text-2xl md:text-3xl text-neutral-900 leading-relaxed font-normal">
                “We did not begin with expansive factories. We began on a single motorcycle, carrying each finished package to nocturnal dispatch hubs with a clear promise to our craftsmen: that their handiwork was noble, durable, and worthy of global appreciation.”
              </p>
              <div className="text-xs font-mono font-medium text-[#C29B4A] tracking-[0.2em] uppercase pt-2">
                — Galih Tri Pamungkas, Founder of Reven Leather
              </div>
            </section>

            {/* Timeline */}
            <section className="space-y-10">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                MILESTONES // ATELIER CHRONICLES
              </div>
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 pb-8 border-b border-[#E8E2D8]">
                  <div className="md:col-span-3 font-mono text-sm font-semibold text-[#C29B4A] tracking-wider">
                    2014
                  </div>
                  <div className="md:col-span-9 space-y-1.5">
                    <h3 className="font-serif text-lg sm:text-xl font-normal text-neutral-900">
                      The First Pattern
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                      Founded in Bululawang, Malang. Handcrafted leather prototypes were shared across Indonesian collector communities, proving the enduring appeal of pure cowhide.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 pb-8 border-b border-[#E8E2D8]">
                  <div className="md:col-span-3 font-mono text-sm font-semibold text-[#C29B4A] tracking-wider">
                    2016
                  </div>
                  <div className="md:col-span-9 space-y-1.5">
                    <h3 className="font-serif text-lg sm:text-xl font-normal text-neutral-900">
                      Reviving Local Livelihoods
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                      As patronage solidified, veteran craftsmen were brought back to their hometowns, re-establishing independent artisan leather benches alongside their families.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 pb-8 border-b border-[#E8E2D8]">
                  <div className="md:col-span-3 font-mono text-sm font-semibold text-[#C29B4A] tracking-wider">
                    2019
                  </div>
                  <div className="md:col-span-9 space-y-1.5">
                    <h3 className="font-serif text-lg sm:text-xl font-normal text-neutral-900">
                      Integrated Workshop Atelier
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                      Incorporated as CV Reven Kreatif Industri, establishing our unified production and quality control atelier in Karangrejo, Bululawang.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8">
                  <div className="md:col-span-3 font-mono text-sm font-semibold text-[#8F4820] tracking-wider">
                    TODAY
                  </div>
                  <div className="md:col-span-9 space-y-1.5">
                    <h3 className="font-serif text-lg sm:text-xl font-normal text-neutral-900">
                      Worldwide Atelier Reach
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                      Empowering dozens of local artisans and dispatching handcrafted pieces to discerning clients across Southeast Asia, North America, and Europe.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </article>
        )}

        {/* 3. MATERIALS & CRAFTSMANSHIP */}
        {handle === 'materials-craftsmanship' && (
          <article className="space-y-16 sm:space-y-20">
            <section className="space-y-4">
              <p className="text-base sm:text-xl text-neutral-800 font-light leading-relaxed">
                Genuine leather is an organic, living medium. Every hide possesses its own natural fingerprint—subtle grain variations, breathability pores, and fiber density that no industrial polyurethane can ever reproduce.
              </p>
            </section>

            {/* 3 Leather Types */}
            <section className="space-y-10 border-t border-[#E8E2D8] pt-12 sm:pt-16">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                THREE SIGNATURE HIDES // ATELIER SELECTION
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
                <div className="space-y-3">
                  <span className="text-[10px] font-mono font-medium text-[#C29B4A] tracking-[0.2em] uppercase block">
                    ICONIC &amp; RUGGED
                  </span>
                  <h2 className="font-serif text-2xl font-normal text-neutral-900">
                    Waxed Crazy Horse Leather
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Infused with natural micro-waxes during hot-stuffing tannage. Displays striking pull-up highlights and character marks that soften when rubbed, building a rich antique luster over time.
                  </p>
                </div>

                <div className="space-y-3">
                  <span className="text-[10px] font-mono font-medium text-[#C29B4A] tracking-[0.2em] uppercase block">
                    SUPPLE &amp; DYNAMIC
                  </span>
                  <h2 className="font-serif text-2xl font-normal text-neutral-900">
                    Full-Grain Pull-Up Leather
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Enriched with natural oils for exceptional suppleness. When folded, dynamic color tones shift beneath the surface before gently settling, giving the hide unmistakable depth.
                  </p>
                </div>

                <div className="space-y-3">
                  <span className="text-[10px] font-mono font-medium text-[#C29B4A] tracking-[0.2em] uppercase block">
                    REFINED &amp; EXECUTIVE
                  </span>
                  <h2 className="font-serif text-2xl font-normal text-neutral-900">
                    Milled Nappa Leather
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Tumbled in rotating wooden drums to accentuate organic pebbled grain without heavy artificial pigment. Delivers an ultra-soft touch suited for executive bags and formal accessories.
                  </p>
                </div>
              </div>
            </section>

            {/* Hardware & Construction */}
            <section className="space-y-8 border-t border-[#E8E2D8] pt-12 sm:pt-16">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                ANATOMY OF ENDURANCE // CONSTRUCTION STANDARDS
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10">
                <div className="space-y-2">
                  <h3 className="font-serif text-lg text-neutral-900 font-normal">
                    Bonded Waxed Nylon Thread
                  </h3>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">
                    Tightly spun, moisture-resistant thread calibrated to endure tropical humidity and long-term tension stress without fraying.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-lg text-neutral-900 font-normal">
                    Solid Antiqued Hardware
                  </h3>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">
                    Heavy-duty metal zippers and solid brass alloy buckles treated with an antiqued patina finish that resists rust and corrosion.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-lg text-neutral-900 font-normal">
                    Beeswax-Burnished Edges
                  </h3>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">
                    Hand-sanded cut edges sealed with pure natural beeswax to protect the inner leather grain against moisture ingress.
                  </p>
                </div>
              </div>
            </section>
          </article>
        )}

        {/* 4. WARRANTY */}
        {handle === 'warranty' && (
          <article className="space-y-16 sm:space-y-20">
            <section className="space-y-4">
              <p className="text-base sm:text-xl text-neutral-800 font-light leading-relaxed">
                Your trust is our paramount commitment. Every creation dispatched from our Malang atelier is supported by transparent, comprehensive after-sales protection.
              </p>
            </section>

            {/* 4 Guarantees */}
            <section className="space-y-8 border-t border-[#E8E2D8] pt-12 sm:pt-16">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                FOUR PILLARS OF ASSURANCE // REVEN COMMITMENT
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 lg:gap-12">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-[#8F4820] font-mono text-xs font-semibold uppercase tracking-wider">
                    <Award className="w-4 h-4 text-[#C29B4A]" />
                    <span>10x Authenticity Guarantee</span>
                  </div>
                  <h3 className="font-serif text-xl text-neutral-900 font-normal">
                    100% Genuine Natural Cowhide
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    If our leather is proven through laboratory testing to be synthetic or non-genuine leather, we issue a 1000% refund (10x the purchase value) without dispute.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-[#8F4820] font-mono text-xs font-semibold uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4 text-[#C29B4A]" />
                    <span>1-Year Physical Warranty Card</span>
                  </div>
                  <h3 className="font-serif text-xl text-neutral-900 font-normal">
                    Complimentary Hardware Servicing
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Complimentary repairs covering loosened seam stitching, broken zipper sliders, and metal clasps for a full 12 months from purchase.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-[#8F4820] font-mono text-xs font-semibold uppercase tracking-wider">
                    <Sparkles className="w-4 h-4 text-[#C29B4A]" />
                    <span>Immediate Defect Replacement</span>
                  </div>
                  <h3 className="font-serif text-xl text-neutral-900 font-normal">
                    Brand-New Unit Hand-off
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Should your piece arrive with an unexpected manufacturing defect, we dispatch a fresh unit immediately at zero additional expense.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-[#8F4820] font-mono text-xs font-semibold uppercase tracking-wider">
                    <Truck className="w-4 h-4 text-[#C29B4A]" />
                    <span>100% Transit Protection</span>
                  </div>
                  <h3 className="font-serif text-xl text-neutral-900 font-normal">
                    Full Cargo Insurance
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Guaranteed replacement in the rare event of physical parcel damage or carrier loss during international transit.
                  </p>
                </div>
              </div>
            </section>

            {/* 4 Steps Claim */}
            <section className="space-y-8 border-t border-[#E8E2D8] pt-12 sm:pt-16">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                WARRANTY CLAIM PROCEDURE // FOUR SIMPLE STEPS
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                <div className="space-y-2">
                  <div className="font-mono text-xs text-[#C29B4A] font-semibold">
                    STEP 01
                  </div>
                  <h4 className="font-serif text-base text-neutral-900 font-medium">
                    Contact Atelier Support
                  </h4>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">
                    Reach out via our official concierge WhatsApp:{' '}
                    <a
                      href="https://wa.me/6285852289466"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#8F4820] font-medium underline underline-offset-4"
                    >
                      +62 858-5228-9466
                    </a>
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="font-mono text-xs text-[#C29B4A] font-semibold">
                    STEP 02
                  </div>
                  <h4 className="font-serif text-base text-neutral-900 font-medium">
                    Submit Photo Evidence
                  </h4>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">
                    Provide brief photos or video of the component needing repair alongside your physical warranty card or order number.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="font-mono text-xs text-[#C29B4A] font-semibold">
                    STEP 03
                  </div>
                  <h4 className="font-serif text-base text-neutral-900 font-medium">
                    Dispatch to Workshop
                  </h4>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">
                    Ship the item to our official atelier in Malang for inspection and restoration.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="font-mono text-xs text-[#C29B4A] font-semibold">
                    STEP 04
                  </div>
                  <h4 className="font-serif text-base text-neutral-900 font-medium">
                    Service &amp; Return
                  </h4>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">
                    Our master craftsmen repair the stitching or hardware and return your restored piece in pristine condition.
                  </p>
                </div>
              </div>
            </section>
          </article>
        )}

        {/* 5. CONTACT US */}
        {handle === 'contact-us' && (
          <article className="space-y-16 sm:space-y-20">
            <section className="space-y-4">
              <p className="text-base sm:text-xl text-neutral-800 font-light leading-relaxed">
                Have questions regarding leather specifications, care recommendations, warranty claims, or custom corporate editions? Our craftsmen and concierge team are at your service.
              </p>
            </section>

            {/* Direct Channels */}
            <section className="space-y-8 border-t border-[#E8E2D8] pt-12 sm:pt-16">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                DIRECT CONCIERGE CHANNELS // ATELIER ASSISTANCE
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-10">
                <a
                  href="https://wa.me/6281233445636"
                  target="_blank"
                  rel="noreferrer"
                  className="group block space-y-1.5 pb-6 border-b border-[#E8E2D8] hover:border-[#C29B4A] transition-colors"
                >
                  <span className="text-[10px] font-mono text-[#C29B4A] uppercase tracking-[0.2em] font-semibold">
                    PRODUCT SPECIFICATIONS
                  </span>
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl text-neutral-900 group-hover:text-[#8F4820] transition-colors">
                      Atelier Concierge Desk
                    </h3>
                    <MessageCircle className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
                  </div>
                  <p className="text-xs font-mono text-neutral-500">
                    +62 812-3344-5636
                  </p>
                </a>

                <a
                  href="https://wa.me/6281360020852"
                  target="_blank"
                  rel="noreferrer"
                  className="group block space-y-1.5 pb-6 border-b border-[#E8E2D8] hover:border-[#C29B4A] transition-colors"
                >
                  <span className="text-[10px] font-mono text-[#C29B4A] uppercase tracking-[0.2em] font-semibold">
                    SIZING &amp; LEATHER SELECTION
                  </span>
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl text-neutral-900 group-hover:text-[#8F4820] transition-colors">
                      Customer Experience Care
                    </h3>
                    <MessageCircle className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
                  </div>
                  <p className="text-xs font-mono text-neutral-500">
                    +62 813-6002-0852
                  </p>
                </a>

                <a
                  href="https://wa.me/6288295894822"
                  target="_blank"
                  rel="noreferrer"
                  className="group block space-y-1.5 pb-6 border-b border-[#E8E2D8] hover:border-[#C29B4A] transition-colors"
                >
                  <span className="text-[10px] font-mono text-[#C29B4A] uppercase tracking-[0.2em] font-semibold">
                    CORPORATE &amp; INSTITUTIONAL
                  </span>
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl text-neutral-900 group-hover:text-[#8F4820] transition-colors">
                      B2B Bespoke Commissions
                    </h3>
                    <MessageCircle className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
                  </div>
                  <p className="text-xs font-mono text-neutral-500">
                    +62 882-9589-4822
                  </p>
                </a>

                <a
                  href="https://wa.me/6285852289466"
                  target="_blank"
                  rel="noreferrer"
                  className="group block space-y-1.5 pb-6 border-b border-[#E8E2D8] hover:border-[#C29B4A] transition-colors"
                >
                  <span className="text-[10px] font-mono text-[#C29B4A] uppercase tracking-[0.2em] font-semibold">
                    CLAIMS &amp; HARDWARE SERVICING
                  </span>
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl text-neutral-900 group-hover:text-[#8F4820] transition-colors">
                      Warranty &amp; Restoration Support
                    </h3>
                    <MessageCircle className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
                  </div>
                  <p className="text-xs font-mono text-neutral-500">
                    +62 858-5228-9466
                  </p>
                </a>
              </div>
            </section>

            {/* Workshop Address */}
            <section className="space-y-8 border-t border-[#E8E2D8] pt-12 sm:pt-16">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                OFFICIAL WORKSHOP &amp; OFFICES // MALANG ATELIER
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                <div className="space-y-3">
                  <h3 className="font-serif text-xl text-neutral-900 font-normal">
                    CV Reven Kreatif Industri
                  </h3>
                  <p>
                    Jl. Pahlawan I No. 90, Karangrejo, Bululawang, Malang Regency, East Java 65171, Indonesia.
                  </p>
                  <div className="pt-2">
                    <a
                      href="https://maps.google.com/?q=CV+Reven+Kreatif+Industri+Bululawang+Malang"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#8F4820] font-medium underline underline-offset-4 hover:text-neutral-900 transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#C29B4A]" />
                      <span>Directions on Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-neutral-900 font-medium">
                      <Clock className="w-4 h-4 text-[#C29B4A]" />
                      <span>Atelier Working Hours</span>
                    </div>
                    <p className="pl-6 text-neutral-600">
                      Monday – Saturday: 08:00 – 17:00 GMT+7<br />
                      <span className="text-neutral-400">Sunday &amp; Public Holidays Closed</span>
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-neutral-900 font-medium">
                      <Mail className="w-4 h-4 text-[#C29B4A]" />
                      <span>Email Inquiries</span>
                    </div>
                    <p className="pl-6">
                      <a href="mailto:revenleather@gmail.com" className="text-[#8F4820] underline underline-offset-4">
                        revenleather@gmail.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </article>
        )}

        {/* 6. LEATHER CARE */}
        {handle === 'leather-care' && (
          <article className="space-y-16 sm:space-y-20">
            <section className="space-y-4">
              <p className="text-base sm:text-xl text-neutral-800 font-light leading-relaxed">
                Full-grain cowhide is an organic material that matures alongside you. With simple, considerate maintenance, your Reven Leather pieces will endure for decades, developing an irreplaceable patina.
              </p>
            </section>

            {/* 4 Rules */}
            <section className="space-y-8 border-t border-[#E8E2D8] pt-12 sm:pt-16">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                FOUR GOLDEN RULES // ATELIER CARE PROTOCOL
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 lg:gap-12">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-[#8F4820] font-mono text-xs font-semibold uppercase tracking-wider">
                    <Droplets className="w-4 h-4 text-[#C29B4A]" />
                    <span>01 // Surface Dust &amp; Residue</span>
                  </div>
                  <h3 className="font-serif text-xl text-neutral-900 font-normal">
                    Dry Microfiber Cleaning
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Wipe leather surfaces regularly using a soft, dry microfiber cloth. Never clean with alcohol wipes, chemical solvents, or harsh detergents, which strip natural protective oils.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-[#8F4820] font-mono text-xs font-semibold uppercase tracking-wider">
                    <Sparkles className="w-4 h-4 text-[#C29B4A]" />
                    <span>02 // Periodic Nourishment</span>
                  </div>
                  <h3 className="font-serif text-xl text-neutral-900 font-normal">
                    Natural Leather Balm Application
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Every 3 to 6 months, apply a sheer layer of natural beeswax balm or mink oil conditioner. This nourishes grain fibers, preventing dryness in air-conditioned environments.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-[#8F4820] font-mono text-xs font-semibold uppercase tracking-wider">
                    <Wind className="w-4 h-4 text-[#C29B4A]" />
                    <span>03 // Moisture Exposure</span>
                  </div>
                  <h3 className="font-serif text-xl text-neutral-900 font-normal">
                    Natural Ambient Drying
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    If caught in heavy rain, gently dab dry with an absorbent towel and allow it to air dry naturally in a shaded, ventilated room. Never expose wet leather to direct sunlight or hair dryers.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-[#8F4820] font-mono text-xs font-semibold uppercase tracking-wider">
                    <SunMedium className="w-4 h-4 text-[#C29B4A]" />
                    <span>04 // Proper Storage</span>
                  </div>
                  <h3 className="font-serif text-xl text-neutral-900 font-normal">
                    Breathable Cotton Dustbags
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Store pieces in their supplied cotton dustbags in well-ventilated wardrobes. Avoid sealed plastic containers to allow natural airflow and prevent humidity condensation.
                  </p>
                </div>
              </div>
            </section>
          </article>
        )}

        {/* 7. FAQ */}
        {handle === 'faq' && (
          <article className="space-y-16 sm:space-y-20">
            <section className="space-y-4">
              <p className="text-base sm:text-xl text-neutral-800 font-light leading-relaxed">
                Curated guidance regarding our genuine cowhide leather, craftsmanship warranties, secure global checkout, and bespoke commissions.
              </p>
            </section>

            {/* Accordion List */}
            <section className="border-t border-[#E8E2D8] pt-12 sm:pt-16 space-y-8">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                CURATED INQUIRIES // ATELIER KNOWLEDGE BASE
              </div>

              <div className="space-y-6">
                {[
                  {
                    q: 'How can I verify the 100% genuine full-grain leather authenticity?',
                    a: 'Authentic cowhide possesses an earthy, organic tanning scent, non-uniform natural grain pores, and an authentic suede backing. When flexed (particularly with pull-up leather), subtle lighter tones appear beneath the surface. Our leather is backed by an unconditional 10x money-back guarantee.',
                  },
                  {
                    q: 'What is covered under the 1-Year Craftsman Warranty?',
                    a: 'Our 1-year warranty provides complimentary servicing for separated seam stitching, damaged zipper sliders, and metal hardware fatigue under ordinary use. Every order arrives with an official physical warranty card in the presentation box.',
                  },
                  {
                    q: 'Can I personalize my piece with bespoke laser monogramming?',
                    a: 'Yes. We offer precision micron-laser monogramming services for initials, names, or milestone dates across selected wallets, clutches, backpacks, and accessories for a distinctly personal touch.',
                  },
                  {
                    q: 'What payment options and security standards are supported?',
                    a: 'Our checkout is powered directly by Shopify with 256-bit SSL encryption. We accept Visa, Mastercard, American Express, Apple Pay, Google Pay, Shop Pay, and PayPal worldwide.',
                  },
                  {
                    q: 'What are the worldwide shipping timelines and thresholds?',
                    a: 'We offer complimentary insured worldwide shipping on all orders over $85 USD (flat $15 USD for smaller orders). Parcels are dispatched within 24–48 hours from our workshop with tracking provided.',
                  },
                ].map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={idx} className="border-b border-[#E8E2D8] pb-6">
                      <button
                        type="button"
                        onClick={() => toggleFaq(idx)}
                        className="w-full flex items-center justify-between text-left py-2 group focus:outline-none cursor-pointer"
                      >
                        <h3 className="font-serif text-lg sm:text-xl text-neutral-900 group-hover:text-[#8F4820] transition-colors pr-4">
                          {item.q}
                        </h3>
                        <span className="text-[#C29B4A] shrink-0">
                          {isOpen ? (
                            <Minus className="w-5 h-5 stroke-[1.5]" />
                          ) : (
                            <Plus className="w-5 h-5 stroke-[1.5]" />
                          )}
                        </span>
                      </button>
                      {isOpen && (
                        <p className="mt-3 text-xs sm:text-sm text-neutral-600 font-light leading-relaxed max-w-3xl">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </article>
        )}

        {/* 8. BESPOKE & CORPORATE */}
        {handle === 'bespoke-corporate' && (
          <article className="space-y-16 sm:space-y-20">
            <section className="space-y-4">
              <p className="text-base sm:text-xl text-neutral-800 font-light leading-relaxed">
                Beyond our catalog pieces, Reven Leather offers precision laser monogramming as well as bespoke corporate gift commissions for enterprises, executive boards, and institutional ceremonies.
              </p>
            </section>

            {/* 2 Offerings */}
            <section className="space-y-8 border-t border-[#E8E2D8] pt-12 sm:pt-16">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                BESPOKE SERVICES // PERSONALIZATION &amp; CORPORATE COMMISSIONS
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[#8F4820] font-mono text-xs font-semibold uppercase tracking-wider">
                    <PenTool className="w-4 h-4 text-[#C29B4A]" />
                    <span>01 // Individual Personalization</span>
                  </div>
                  <h2 className="font-serif text-2xl text-neutral-900 font-normal">
                    Precision Laser Monogramming
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Elevate an heirloom gift or daily carry with clean name engraving or initials. Executed via micron-precision laser technology that preserves structural leather fiber integrity.
                  </p>
                  <div className="pt-2">
                    <Link
                      to="/products/grafir-nama"
                      className="inline-flex items-center gap-1.5 text-xs text-[#8F4820] font-medium underline underline-offset-4 hover:text-neutral-900"
                    >
                      <span>Explore Monogramming Service</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[#8F4820] font-mono text-xs font-semibold uppercase tracking-wider">
                    <Briefcase className="w-4 h-4 text-[#C29B4A]" />
                    <span>02 // Corporate Commissions</span>
                  </div>
                  <h2 className="font-serif text-2xl text-neutral-900 font-normal">
                    Institutional Corporate Gifts
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Custom production of executive portfolios, ID badge holders, conference folios, and commemorative pouches featuring embossed corporate emblems with formal fiscal invoicing.
                  </p>
                  <div className="pt-2">
                    <a
                      href="https://wa.me/6288295894822"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#8F4820] font-medium underline underline-offset-4 hover:text-neutral-900"
                    >
                      <span>Consult B2B Specialist</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </article>
        )}

        {/* 9. SHIPPING */}
        {handle === 'shipping' && (
          <article className="space-y-16 sm:space-y-20">
            <section className="space-y-4">
              <p className="text-base sm:text-xl text-neutral-800 font-light leading-relaxed">
                Every creation dispatched from our workshop is packed according to strict protective standards, encased in rigid unboxing presentation boxes, and shipped via trusted global carriers.
              </p>
            </section>

            {/* Shipping Specs */}
            <section className="space-y-8 border-t border-[#E8E2D8] pt-12 sm:pt-16">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                DELIVERY PROTOCOLS // ATELIER LOGISTICS
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-neutral-900 font-medium">
                    <Clock className="w-4 h-4 text-[#C29B4A]" />
                    <span className="font-serif text-lg">24–48h Dispatch</span>
                  </div>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">
                    Standard orders are calibrated, inspected, and dispatched within 24 to 48 business hours. Laser-monogrammed pieces require 1 additional business day for precision calibration.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-neutral-900 font-medium">
                    <Truck className="w-4 h-4 text-[#C29B4A]" />
                    <span className="font-serif text-lg">Free Shipping ≥ $85</span>
                  </div>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">
                    Complimentary worldwide priority delivery on all orders of $85 USD or greater. A flat $15 USD shipping rate applies to smaller orders.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-neutral-900 font-medium">
                    <PackageCheck className="w-4 h-4 text-[#C29B4A]" />
                    <span className="font-serif text-lg">Rigid Hardbox Packaging</span>
                  </div>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">
                    Protected inside an unbleached cotton dustbag, enclosed within a rigid cardboard presentation box with official warranty documentation.
                  </p>
                </div>
              </div>
            </section>
          </article>
        )}

        {/* 10. CMS Generic Fallback Page */}
        {body &&
          ![
            'about-us',
            'our-heritage',
            'materials-craftsmanship',
            'warranty',
            'contact-us',
            'leather-care',
            'faq',
            'bespoke-corporate',
            'shipping',
          ].includes(handle) && (
            <div className="border-t border-[#E8E2D8] pt-10">
              <div
                className="prose prose-neutral max-w-none leading-relaxed prose-headings:font-serif prose-headings:font-normal prose-h2:text-2xl prose-h3:text-xl prose-p:text-neutral-700 prose-p:font-light"
                dangerouslySetInnerHTML={{__html: body}}
              />
            </div>
          )}

        {/* Editorial Trust Hallmarks */}
        <section className="mt-20 sm:mt-24 pt-10 sm:pt-14 border-t border-[#C29B4A]/25">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center sm:text-left">
            <div className="space-y-1">
              <div className="text-[10px] font-mono tracking-[0.2em] text-[#C29B4A] uppercase font-semibold">
                AUTHENTICITY
              </div>
              <div className="font-serif text-base text-neutral-900 font-normal">
                100% Full-Grain Cowhide
              </div>
              <div className="text-xs text-neutral-500 font-light">
                10x money-back guarantee
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-[10px] font-mono tracking-[0.2em] text-[#C29B4A] uppercase font-semibold">
                WARRANTY PROMISE
              </div>
              <div className="font-serif text-base text-neutral-900 font-normal">
                1-Year Craftsman Warranty
              </div>
              <div className="text-xs text-neutral-500 font-light">
                Physical guarantee card included
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-[10px] font-mono tracking-[0.2em] text-[#C29B4A] uppercase font-semibold">
                GLOBAL LOGISTICS
              </div>
              <div className="font-serif text-base text-neutral-900 font-normal">
                Worldwide Priority Shipping
              </div>
              <div className="text-xs text-neutral-500 font-light">
                Free shipping on orders over $85
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-[10px] font-mono tracking-[0.2em] text-[#C29B4A] uppercase font-semibold">
                ATELIER CARE
              </div>
              <div className="font-serif text-base text-neutral-900 font-normal">
                Direct Concierge Desk
              </div>
              <div className="text-xs text-neutral-500 font-light">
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
            <div className="text-xs text-neutral-500 font-light">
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
