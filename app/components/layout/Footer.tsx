import React, {useState} from 'react';
import {useRouteLoaderData} from 'react-router';
import {Link} from '~/components/ui/LocaleLink';
import {
  MapPin,
  Clock,
  ExternalLink,
  MessageCircle,
  Plus,
  Minus,
  ArrowRight,
} from 'lucide-react';


import {CountrySelector} from './CountrySelector';
import {LOCALIZED_TITLES} from '~/lib/navigation';
import {getTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';
import logoWhiteUrl from '~/assets/logo-header-white.webp?url';

const FOOTER_EXTRA: Record<
  LanguageCode,
  {motto: string; intro: string; directions: string; channels: string; localization: string; delivery: string; payments: string}
> = {
  EN: {
    motto: 'More Than Leather, It’s Character.',
    intro:
      'Handcrafted 100% full-grain Indonesian cowhide leather goods. Meticulously made by master artisans in Malang, East Java.',
    directions: 'Get Directions on Google Maps',
    channels: 'Official Channels:',
    localization: 'Localization:',
    delivery: 'Global Express Delivery',
    payments: 'Shopify Payments Multi-Currency',
  },
  ID: {
    motto: 'Lebih dari Sekadar Kulit, Ini Karakter.',
    intro:
      'Produk kulit sapi asli 100% full-grain buatan tangan pengrajin ahli di Malang, Jawa Timur.',
    directions: 'Petunjuk Arah di Google Maps',
    channels: 'Kanal Resmi:',
    localization: 'Wilayah:',
    delivery: 'Pengiriman ke Seluruh Indonesia',
    payments: 'Pembayaran Aman dalam Rupiah',
  },
  AR: {
    motto: 'أكثر من مجرد جلد، إنها شخصية.',
    intro:
      'منتجات جلدية مصنوعة يدوياً من جلد البقر الطبيعي الكامل 100% على أيدي حرفيين مهرة في مالانج، جاوة الشرقية.',
    directions: 'الاتجاهات على خرائط Google',
    channels: 'القنوات الرسمية:',
    localization: 'المنطقة:',
    delivery: 'شحن دولي سريع',
    payments: 'الدفع بعملتك المحلية',
  },
};

export interface FooterProps {
  country?: string;
  availableCountries?: any[];
}

export const Footer: React.FC<FooterProps> = ({
  country = 'US',
  availableCountries,
}) => {
  const rootData = useRouteLoaderData('root') as any;
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    collections: false,
    services: false,
  });

  const rawLang = rootData?.locale?.language
    ? String(rootData.locale.language).toUpperCase()
    : 'EN';
  const currentLanguage: LanguageCode =
    rawLang === 'ID' ? 'ID' : rawLang === 'AR' ? 'AR' : 'EN';
  const t = getTranslations(currentLanguage);
  const fx = FOOTER_EXTRA[currentLanguage];

  const collectionLinks = [
    {
      to: '/collections',
      label: t.nav.allCollections,
      isHighlight: true,
    },
    {
      to: '/collections/all',
      label: t.nav.archive,
      isHighlight: true,
    },
    {
      to: '/collections/handbag-clutch',
      label: LOCALIZED_TITLES['handbag-clutch']?.[currentLanguage] || 'Clutches & Daily Pouches',
    },
    {
      to: '/collections/sling-bag',
      label: LOCALIZED_TITLES['sling-bag']?.[currentLanguage] || 'Crossbody & Sling Bags',
    },
    {
      to: '/collections/dompet-wallet',
      label: LOCALIZED_TITLES['dompet-wallet']?.[currentLanguage] || 'Wallets & Cardholders',
    },
    {
      to: '/collections/ikat-pinggang-belt',
      label: LOCALIZED_TITLES['ikat-pinggang-belt']?.[currentLanguage] || 'Full-Grain Leather Belts',
    },
    {
      to: '/collections/backpack-tas-ransel',
      label: LOCALIZED_TITLES['backpack-tas-ransel']?.[currentLanguage] || 'Backpacks & Rucksacks',
    },
    {
      to: '/collections/laptop-sleeve',
      label: LOCALIZED_TITLES['laptop-sleeve']?.[currentLanguage] || 'Leather Laptop Sleeves',
    },
  ];

  const serviceLinks = [
    {
      to: '/pages/about-us',
      label: currentLanguage === 'ID' ? 'Tentang Atelier' : currentLanguage === 'AR' ? 'عن الورشة الحرفية' : 'About the Atelier',
    },
    {
      to: '/pages/our-heritage',
      label: t.nav.heritage,
    },
    {
      to: '/pages/materials-craftsmanship',
      label: t.nav.craftsmanship,
    },
    {
      to: '/pages/warranty',
      label: t.nav.warranty,
    },
    {
      to: '/pages/leather-care',
      label: t.nav.leatherCare,
    },
    {
      to: '/pages/contact-us',
      label: t.nav.contact,
    },
    {
      to: '/pages/bespoke-corporate',
      label: currentLanguage === 'ID' ? 'Layanan Korporat & Kustom' : currentLanguage === 'AR' ? 'طلبات الشركات والطلبات الخاصة' : 'Bespoke & Corporate Inquiries',
    },
    {
      to: '/products/grafir-nama',
      label: t.nav.laserService,
      isHighlight: true,
    },
  ];

  const toggleSection = (id: 'collections' | 'services') => {
    setOpenSections((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <footer className="relative bg-[#0A0908] text-neutral-300 pt-20 pb-16 mt-auto select-none overflow-hidden">
      {/* Ambient Luxury Background Watermark */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none select-none z-0 flex flex-col items-center justify-start text-center w-full overflow-hidden pt-1 sm:pt-2"
      >
        <svg
          aria-hidden="true"
          role="presentation"
          viewBox="0 0 1200 260"
          className="w-full max-w-[1400px] h-auto overflow-visible select-none"
        >
          <text
            x="50%"
            y="150"
            textAnchor="middle"
            fill="rgba(255,255,255,0.035)"
            className="font-display font-black uppercase tracking-[0.2em]"
            fontSize="165"
          >
            REVEN
          </text>
          <text
            x="50%"
            y="220"
            textAnchor="middle"
            fill="rgba(194,155,74,0.08)"
            className="font-serif italic font-normal tracking-wider"
            fontSize="88"
          >
            Leather
          </text>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 pb-12">
          {/* 1. Large Brand Logo Graphic */}
          <div className="md:col-span-4 lg:col-span-3 flex flex-col items-start space-y-5">
            <Link
              to="/"
              className="group inline-block active:scale-98 transition-transform"
              aria-label="Reven Leather - Home"
            >
              <img
                src={logoWhiteUrl}
                alt="Reven Leather"
                width={160}
                height={208}
                loading="lazy"
                decoding="async"
                className="h-28 sm:h-36 lg:h-44 w-auto object-contain brightness-0 invert opacity-95 group-hover:opacity-100 transition-opacity"
              />
            </Link>
            <p className="text-sm md:text-xs text-[#C29B4A]/90 font-serif italic tracking-wide">
              {fx.motto}
            </p>
            <p className="text-sm md:text-xs text-neutral-400 font-light leading-relaxed max-w-xs">
              {fx.intro}
            </p>
          </div>

          {/* 2. Brand & Workshop Details */}
          <div className="md:col-span-4 lg:col-span-4 space-y-6 text-sm md:text-xs font-light">
            <div className="space-y-1.5">
              <h2 className="font-serif text-xl md:text-base text-white font-medium tracking-wide">
                CV Reven Kreatif Industri
              </h2>
              <p className="text-neutral-300 leading-relaxed text-sm md:text-xs">
                {t.footer.heritageDescription}
              </p>
            </div>

            {/* Address & Pin Location */}
            <div className="space-y-2 text-neutral-300 text-sm md:text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C29B4A] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="leading-relaxed">
                    {t.footer.addressLabel}
                  </p>
                  <a
                    href="https://maps.google.com/?q=CV+Reven+Kreatif+Industri+Bululawang+Malang"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm md:text-xs text-[#C29B4A] hover:text-[#E5BA82] transition-colors font-medium underline underline-offset-4"
                  >
                    <span>{fx.directions}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="flex items-center gap-2.5 text-neutral-400 pt-1">
                <Clock className="w-4 h-4 text-[#C29B4A] shrink-0" />
                <span>{t.footer.atelierHours}</span>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="space-y-2 pt-1">
              <span className="text-xs md:text-[11px] font-mono tracking-wider uppercase text-neutral-400 block font-medium">
                {fx.channels}
              </span>
              <div className="flex flex-wrap items-center gap-5 text-neutral-300 text-sm md:text-xs">
                <a
                  href="https://instagram.com/revenleather"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 hover:text-[#C29B4A] transition-colors"
                >
                  <svg
                    className="w-4 h-4 text-[#C29B4A]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  <span>@revenleather</span>
                </a>

                <a
                  href="https://wa.me/6281233445636"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp Care</span>
                </a>

                <a
                  href="https://tiktok.com/@revenleather"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 hover:text-[#C29B4A] transition-colors"
                >
                  <svg
                    className="w-4 h-4 text-[#C29B4A]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.47 6.29 6.29 0 0 0 1.96-4.5V8.82a8.28 8.28 0 0 0 5.21 1.83V7.21a4.83 4.83 0 0 1-1.4-.52z" />
                  </svg>
                  <span>TikTok</span>
                </a>
              </div>
            </div>
          </div>

          {/* 3. Navigation Menus */}
          <div className="md:col-span-4 lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:pl-4">
            {/* Menu 1: Curated Collections */}
            <div className="py-2 md:py-0">
              <button
                type="button"
                onClick={() => toggleSection('collections')}
                className="w-full flex items-center justify-between text-left group cursor-pointer md:cursor-default py-2 md:py-0 focus:outline-none md:pointer-events-none md:mb-4"
                aria-expanded={openSections.collections}
              >
                <span className="font-serif text-xl md:text-base text-white font-medium tracking-wide">
                  {t.footer.curatedCollections}
                </span>
                <span className="md:hidden text-[#C29B4A] transition-transform duration-200">
                  {openSections.collections ? (
                    <Minus className="w-5 h-5 stroke-[1.5]" />
                  ) : (
                    <Plus className="w-5 h-5 stroke-[1.5]" />
                  )}
                </span>
              </button>

              <div className={`${openSections.collections ? 'block' : 'hidden'} md:block pt-2 md:pt-0`}>
                <ul className="space-y-2 md:space-y-2.5 text-base md:text-xs text-neutral-300 font-light">
                  {collectionLinks.map((item) => (
                    <li key={item.to} className="md:whitespace-nowrap leading-snug">
                      <Link
                        to={item.to}
                        className={`group/link inline-flex items-center gap-1.5 py-0.5 md:py-0 transition-all duration-200 ${
                          item.isHighlight
                            ? 'text-[#C29B4A] hover:text-[#E5BA82] font-medium'
                            : 'hover:text-white'
                        }`}
                      >
                        <span className="tracking-wide group-hover/link:translate-x-1 transition-transform duration-200">
                          {item.label}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 md:w-3 md:h-3 text-[#C29B4A] opacity-0 -translate-x-1.5 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-200 shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Menu 2: Atelier & Services */}
            <div className="py-2 md:py-0">
              <button
                type="button"
                onClick={() => toggleSection('services')}
                className="w-full flex items-center justify-between text-left group cursor-pointer md:cursor-default py-2 md:py-0 focus:outline-none md:pointer-events-none md:mb-4"
                aria-expanded={openSections.services}
              >
                <span className="font-serif text-xl md:text-base text-white font-medium tracking-wide">
                  {t.footer.atelierServices}
                </span>
                <span className="md:hidden text-[#C29B4A] transition-transform duration-200">
                  {openSections.services ? (
                    <Minus className="w-5 h-5 stroke-[1.5]" />
                  ) : (
                    <Plus className="w-5 h-5 stroke-[1.5]" />
                  )}
                </span>
              </button>

              <div className={`${openSections.services ? 'block' : 'hidden'} md:block pt-2 md:pt-0`}>
                <ul className="space-y-2 md:space-y-2.5 text-base md:text-xs text-neutral-300 font-light">
                  {serviceLinks.map((item) => (
                    <li key={item.to} className="md:whitespace-nowrap leading-snug">
                      <Link
                        to={item.to}
                        className={`group/link inline-flex items-center gap-1.5 py-0.5 md:py-0 transition-all duration-200 ${
                          item.isHighlight
                            ? 'text-[#E5BA82] hover:text-[#C29B4A] font-medium'
                            : 'hover:text-white'
                        }`}
                      >
                        <span className="tracking-wide group-hover/link:translate-x-1 transition-transform duration-200">
                          {item.label}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 md:w-3 md:h-3 text-[#C29B4A] opacity-0 -translate-x-1.5 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-200 shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Localization & Global Commerce Banner */}
        <div className="pt-8 pb-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-neutral-400">{fx.localization}</span>
            <CountrySelector
              currentCountry={country}
              currentLanguage={currentLanguage}
              availableCountries={availableCountries}
              isDark={true}
            />
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-neutral-400">
            <span>{fx.delivery}</span>
            <span className="text-neutral-700">•</span>
            <span>{fx.payments}</span>
          </div>
        </div>

        {/* Bottom Legal Policies & Copyright */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs md:text-xs text-neutral-400 font-light">
          <p>{t.footer.rightsReserved}</p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs md:text-[11px] text-neutral-400">
            <Link to="/policies/privacy-policy" className="hover:text-white transition-colors">
              {t.footer.privacyPolicy}
            </Link>
            <span className="text-neutral-600">•</span>
            <Link to="/policies/terms-of-service" className="hover:text-white transition-colors">
              {t.footer.termsOfService}
            </Link>
            <span className="text-neutral-600">•</span>
            <Link to="/policies/refund-policy" className="hover:text-white transition-colors">
              {t.footer.warrantyPolicy}
            </Link>
            <span className="text-neutral-600">•</span>
            <Link to="/policies/shipping-policy" className="hover:text-white transition-colors">
              {t.footer.shippingPolicy}
            </Link>
          </div>
          <p className="font-mono text-xs md:text-[11px] text-neutral-500 uppercase tracking-wider">
            {t.footer.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
};
