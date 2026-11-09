import React from 'react';
import {useLocation, useRouteLoaderData} from 'react-router';
import {Link} from '~/components/ui/LocaleLink';
import {ArrowRight, ShieldCheck, Truck, PenTool} from 'lucide-react';
import {formatMoney} from '~/lib/currency';
import {useMilestoneThresholds} from '~/components/cart/CartMilestoneBar';
import {getTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';

export interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({isOpen, onClose}) => {
  const location = useLocation();
  const isHome = /^\/(ar\/?)?$/.test(location.pathname);

  const rootData = useRouteLoaderData('root') as any;

  const rawLang = rootData?.locale?.language
    ? String(rootData.locale.language).toUpperCase()
    : 'EN';
  const currentLanguage: LanguageCode =
    rawLang === 'ID' ? 'ID' : rawLang === 'AR' ? 'AR' : 'EN';
  const t = getTranslations(currentLanguage);
  const localizedCollections = (rootData?.collections || []) as Array<{
    handle: string;
    title: string;
  }>;

  const FALLBACK_SPOTLIGHT_PRICES: Record<string, number> = {
    USD: 170,
    IDR: 1380000,
    GBP: 135,
    EUR: 158,
    AUD: 260,
    CAD: 235,
    SGD: 230,
    MYR: 750,
    JPY: 25500,
    AED: 625,
    SAR: 638,
  };

  const spotlight = rootData?.spotlightProduct;
  const spotlightPrice = spotlight?.priceRange?.minVariantPrice?.amount;
  const spotlightCurrency =
    spotlight?.priceRange?.minVariantPrice?.currencyCode ||
    rootData?.localization?.country?.currency?.isoCode ||
    'USD';
  const fallbackPrice =
    FALLBACK_SPOTLIGHT_PRICES[spotlightCurrency.toUpperCase()] ?? 170;
  const formattedSpotlightPrice = spotlightPrice
    ? formatMoney(spotlightPrice, spotlightCurrency)
    : formatMoney(fallbackPrice, spotlightCurrency);
  const shippingThreshold = useMilestoneThresholds(spotlightCurrency).tier2Shipping;
  const formattedShippingThreshold = formatMoney(shippingThreshold, spotlightCurrency);

  if (!isOpen) return null;

  // Group collections logically for clean hierarchy using localized titles
  const bagCollections = localizedCollections.filter((c) =>
    [
      'handbag-clutch',
      'sling-bag',
      'backpack-tas-ransel',
      'waist-bag',
      'laptop-sleeve',
      'totebag',
    ].includes(c.handle),
  );

  const accessoryCollections = localizedCollections.filter((c) =>
    ['dompet-wallet', 'ikat-pinggang-belt', 'aksesoris-kulit'].includes(c.handle),
  );

  const series = {
    EN: [
      ['Crazy Horse Series', 'Vintage waxed pull-up patina'],
      ['Full Grain Classic', 'Tough, structured cowhide'],
      ['Nappa Executive', 'Supple, ultra-soft finish'],
      ['Bestsellers', 'Our most-loved pieces'],
    ],
    ID: [
      ['Seri Crazy Horse', 'Patina vintage berlapis lilin'],
      ['Full Grain Klasik', 'Kulit sapi tebal dan kokoh'],
      ['Nappa Eksekutif', 'Lembut dan halus'],
      ['Terlaris', 'Produk paling diminati'],
    ],
    AR: [
      ['سلسلة كريزي هورس', 'لمعة عتيقة مشمّعة'],
      ['فول غرين كلاسيك', 'جلد بقري متين'],
      ['نابا التنفيذية', 'ملمس ناعم وفاخر'],
      ['الأكثر مبيعاً', 'القطع الأكثر طلباً'],
    ],
  }[currentLanguage];
  const leatherSeries = ['sling-bag', 'backpack-tas-ransel', 'handbag-clutch', 'handbag-clutch'].map(
    (handle, i) => ({title: series[i][0], subtitle: series[i][1], handle}),
  );

  // Smoked Obsidian Glass Theme on Home vs Pure Atelier White Theme on Subpages
  const theme = isHome
    ? {
        bg: 'bg-[#0E0C0A]/82 backdrop-blur-2xl text-[#F8F5F0] shadow-[0_30px_90px_rgba(0,0,0,0.7)]',
        headerText: 'text-[#C29B4A]',
        titleText: 'text-white',
        linkText: 'text-neutral-300 hover:text-white',
        subtext: 'text-neutral-400',
        cardBg:
          'bg-white/[0.04] backdrop-blur-md border border-white/[0.07] hover:bg-white/[0.08] hover:border-[#C29B4A]/30 shadow-sm',
        spotlightCardBg:
          'bg-gradient-to-b from-white/[0.07] via-white/[0.03] to-transparent backdrop-blur-md border border-white/[0.08] hover:border-[#C29B4A]/40 shadow-xl',
        spotlightImgBg: 'bg-neutral-900 border-white/[0.06]',
        priceText: 'text-[#E5BA82]',
        hoverAccent: 'group-hover:text-[#E5BA82]',
        iconAccent: 'text-[#C29B4A]',
        dotAccent: 'bg-[#C29B4A]',
        footerText: 'text-neutral-400',
        allLink: 'text-[#E5BA82] hover:text-white',
      }
    : {
        bg: 'bg-[#FAF8F5]/98 backdrop-blur-2xl text-[#1A1614] border-b border-[#DCD5C8] shadow-[0_30px_70px_rgba(0,0,0,0.08)]',
        headerText: 'text-[#8F4820]',
        titleText: 'text-[#1A1614]',
        linkText: 'text-[#57534E] hover:text-[#8F4820]',
        subtext: 'text-[#8C867E]',
        cardBg:
          'bg-[#FAF8F5] border border-[#DCD5C8] hover:bg-[#F2EEE6] hover:border-[#8F4820]/40 shadow-xs',
        spotlightCardBg:
          'bg-[#FAF8F5] border border-[#DCD5C8] hover:border-[#8F4820]/40 shadow-sm',
        spotlightImgBg: 'bg-[#F2EEE6] border-[#DCD5C8]',
        priceText: 'text-[#8F4820]',
        hoverAccent: 'group-hover:text-[#8F4820]',
        iconAccent: 'text-[#C29B4A]',
        dotAccent: 'bg-[#C29B4A]',
        footerText: 'text-[#57534E]',
        allLink: 'text-[#8F4820] hover:text-[#1A1614]',
      };

  return (
    <div
      onMouseLeave={onClose}
      className={`absolute top-full left-0 w-full transition-all duration-300 z-50 animate-in fade-in slide-in-from-top-2 select-none ${theme.bg}`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-8 lg:py-10">
        {/* Top Header & Direct Handoff */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <span
              className={`text-[11px] font-mono uppercase tracking-[0.28em] font-medium block mb-1 ${theme.headerText}`}
            >
              Catalogue Archive Series
            </span>
            <h3
              className={`font-serif text-2xl sm:text-3xl font-normal tracking-tight ${theme.titleText}`}
            >
              Handcrafted Full-Grain Leather Goods
            </h3>
          </div>
          <Link
            to="/collections/all"
            onClick={onClose}
            className={`inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase font-semibold transition-all group ${theme.allLink}`}
          >
            <span>{currentLanguage === 'ID' ? 'Lihat Semua Produk' : currentLanguage === 'AR' ? 'عرض جميع المنتجات' : 'View All Products'}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
          </Link>
        </div>

        {/* 4-Column Structured Departmental Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Column 1: Bags & Carry */}
          <div className="lg:col-span-3 space-y-4">
            <span
              className={`text-[10px] font-mono uppercase tracking-[0.22em] font-semibold block ${theme.headerText}`}
            >
              {currentLanguage === 'ID' ? '01 • Tas & Ransel Pria' : currentLanguage === 'AR' ? '01 • حقائب رجالية فاخرة' : '01 • Bags & Carry'}
            </span>
            <ul className="space-y-2.5 text-sm">
              {bagCollections.map((col) => (
                <li key={col.handle}>
                  <Link
                    to={`/collections/${col.handle}`}
                    onClick={onClose}
                    className={`group flex items-center py-1 transition-all ${theme.linkText}`}
                  >
                    <span className="group-hover:translate-x-1.5 transition-transform font-medium">
                      {col.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Small Leather Goods */}
          <div className="lg:col-span-3 space-y-4">
            <span
              className={`text-[10px] font-mono uppercase tracking-[0.22em] font-semibold block ${theme.headerText}`}
            >
              {currentLanguage === 'ID' ? '02 • Dompet & Aksesoris' : currentLanguage === 'AR' ? '02 • محافظ وإكسسوارات' : '02 • Wallets & Small Goods'}
            </span>
            <ul className="space-y-2.5 text-sm">
              {accessoryCollections.map((col) => (
                <li key={col.handle}>
                  <Link
                    to={`/collections/${col.handle}`}
                    onClick={onClose}
                    className={`group flex items-center py-1 transition-all ${theme.linkText}`}
                  >
                    <span className="group-hover:translate-x-1.5 transition-transform font-medium">
                      {col.title}
                    </span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/collections/gratis-grafir"
                  onClick={onClose}
                  className={`group flex items-center py-1 transition-all ${theme.linkText}`}
                >
                  <span className="group-hover:translate-x-1.5 transition-transform font-medium">
                    {t.nav.laserService}
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Leather Heritage Series */}
          <div className="lg:col-span-3 space-y-4">
            <span
              className={`text-[10px] font-mono uppercase tracking-[0.22em] font-semibold block ${theme.headerText}`}
            >
              {currentLanguage === 'ID' ? '03 • Pilihan Material Kulit' : currentLanguage === 'AR' ? '03 • أصالة الجلود الطبيعية' : '03 • Leather Heritage'}
            </span>
            <div className="space-y-2.5">
              {leatherSeries.map((item) => (
                <Link
                  key={item.title}
                  to={`/collections/${item.handle}`}
                  onClick={onClose}
                  className={`group block p-2.5 rounded-none border border-border-subtle/30 transition-all ${theme.cardBg}`}
                >
                  <span
                    className={`font-serif text-sm font-normal ${theme.hoverAccent} transition-colors block`}
                  >
                    {item.title}
                  </span>
                  <p className={`text-[11px] font-light mt-0.5 ${theme.subtext}`}>
                    {item.subtitle}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Column 4: Editorial Spotlight */}
          <div className="lg:col-span-3">
            <Link
              to="/products/osiris-backpack"
              onClick={onClose}
              className={`group block p-3.5 rounded-none transition-all overflow-hidden ${theme.spotlightCardBg}`}
            >
              <div
                className={`aspect-[4/3] rounded-none overflow-hidden mb-3 ${theme.spotlightImgBg}`}
              >
                <img
                  src="https://cdn.shopify.com/s/files/1/0779/4281/6822/files/CcpurweM3sJIneCcpxlLLzFFiUn52QiuP800AFWXsA.jpg?v=1789990837"
                  alt="Osiris Backpack"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className={theme.headerText}>{currentLanguage === 'ID' ? 'Karya Unggulan' : currentLanguage === 'AR' ? 'القطعة المميزة' : 'Atelier Spotlight'}</span>
                  <span className={`font-semibold font-mono ${theme.priceText}`}>
                    {formattedSpotlightPrice}
                  </span>
                </div>
                <h4
                  className={`font-serif text-base font-normal ${theme.hoverAccent} transition-colors`}
                >
                  Osiris Leather Backpack
                </h4>
                <p className={`text-[11px] font-light line-clamp-2 ${theme.subtext}`}>
                  {currentLanguage === 'ID' ? 'Kulit sapi Crazy Horse asli dengan kompartemen laptop 15 inci.' : currentLanguage === 'AR' ? 'جلد كريزي هورس طبيعي مع حماية مخصصة للابتوب 15 بوصة.' : 'Full-grain Crazy Horse leather with dedicated 15-inch laptop protection.'}
                </p>
              </div>
            </Link>
          </div>
        </div>

        {/* Bottom Reassurance Bar */}
        <div
          className={`mt-10 pt-4 flex flex-wrap items-center justify-between gap-4 text-xs font-light ${theme.footerText}`}
        >
          <div className="flex flex-wrap items-center gap-6">
            <span className="flex items-center gap-2">
              <ShieldCheck className={`w-3.5 h-3.5 ${theme.iconAccent}`} />
              <span>{t.nav.warranty}</span>
            </span>
            <span className="text-current/30 hidden sm:inline">•</span>
            <span className="flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rotate-45 ${theme.dotAccent}`} />
              <span>{currentLanguage === 'ID' ? '100% Kulit Sapi Asli' : currentLanguage === 'AR' ? 'جلد طبيعي 100%' : '100% Full-Grain Cowhide'}</span>
            </span>
            <span className="text-current/30 hidden sm:inline">•</span>
            <span className="flex items-center gap-2">
              <Truck className={`w-3.5 h-3.5 ${theme.iconAccent}`} />
              <span>{currentLanguage === 'ID' ? `Gratis Pengiriman (Belanja ≥ ${formattedShippingThreshold})` : currentLanguage === 'AR' ? `شحن مجاني (للطلبات ≥ ${formattedShippingThreshold})` : `Free Worldwide Shipping Over ${formattedShippingThreshold}`}</span>
            </span>
          </div>

          <Link
            to="/collections/gratis-grafir"
            onClick={onClose}
            className={`inline-flex items-center gap-1.5 font-medium transition-colors ${theme.headerText} hover:underline`}
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>{t.nav.laserService}</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
