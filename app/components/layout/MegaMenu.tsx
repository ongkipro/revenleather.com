import React from 'react';
import {useRouteLoaderData} from 'react-router';
import {Link} from '~/components/ui/LocaleLink';
import {ArrowRight, ShieldCheck, Truck, PenTool} from 'lucide-react';
import {formatMoney} from '~/lib/currency';
import {useMilestoneThresholds} from '~/components/cart/CartMilestoneBar';
import {getTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';
import {useUi} from '~/lib/ui-strings';
import {getOptimizedShopifyImage} from '~/lib/images';

export interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const DEFAULT_SPOTLIGHT_IMG =
  'https://cdn.shopify.com/s/files/1/0779/4281/6822/files/CcpurweM3sJIneCcpxlLLzFFiUn52QiuP800AFWXsA.jpg?v=1789990837';

export const MegaMenu: React.FC<MegaMenuProps> = ({isOpen, onClose}) => {
  const rootData = useRouteLoaderData('root') as any;

  const rawLang = rootData?.locale?.language
    ? String(rootData.locale.language).toUpperCase()
    : 'EN';
  const currentLanguage: LanguageCode =
    rawLang === 'ID' ? 'ID' : rawLang === 'AR' ? 'AR' : 'EN';
  const t = getTranslations(currentLanguage);
  const ui = useUi();
  const localizedCollections = (rootData?.collections || []) as Array<{
    handle: string;
    title: string;
  }>;

  const spotlight = rootData?.spotlightProduct;
  const spotlightHandle = spotlight?.handle || 'osiris-backpack';
  const spotlightTitle = spotlight?.title || 'Osiris Backpack';
  const spotlightImage = getOptimizedShopifyImage(
    spotlight?.featuredImage?.url || DEFAULT_SPOTLIGHT_IMG,
    480,
  );
  const spotlightPrice = spotlight?.priceRange?.minVariantPrice?.amount;
  const spotlightCurrency =
    spotlight?.priceRange?.minVariantPrice?.currencyCode ||
    rootData?.localization?.country?.currency?.isoCode ||
    'USD';
  const formattedSpotlightPrice = spotlightPrice
    ? formatMoney(spotlightPrice, spotlightCurrency)
    : '';
  const shippingThreshold = useMilestoneThresholds(spotlightCurrency).tier2Shipping;
  const formattedShippingThreshold = formatMoney(shippingThreshold, spotlightCurrency);

  if (!isOpen) return null;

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

  const seriesCopy = {
    EN: [
      ['Crazy Horse Hide', 'Vintage waxed pull-up patina', '/collections/all?leather=Crazy+Horse'],
      ['Full Grain Hide', 'Dense, structured top cowhide', '/collections/all?leather=Full+Grain'],
      ['Nappa Hide', 'Supple, smooth executive finish', '/collections/all?leather=Nappa'],
      ['Bestsellers', 'Most-commissioned pieces', '/collections/all?sort=featured'],
    ],
    ID: [
      ['Kulit Crazy Horse', 'Patina vintage berlapis lilin alami', '/collections/all?leather=Crazy+Horse'],
      ['Kulit Full Grain', 'Kulit sapi lapisan teratas yang kokoh', '/collections/all?leather=Full+Grain'],
      ['Kulit Nappa', 'Tekstur lembut dan halus', '/collections/all?leather=Nappa'],
      ['Koleksi Terlaris', 'Karya paling diminati', '/collections/all?sort=featured'],
    ],
    AR: [
      ['جلد كريزي هورس', 'لمعة عتيقة مشمّعة طبيعياً', '/collections/all?leather=Crazy+Horse'],
      ['جلد فول غرين', 'جلد بقري متين من الطبقة العليا', '/collections/all?leather=Full+Grain'],
      ['جلد نابا', 'ملمس ناعم وتشطيب فاخر', '/collections/all?leather=Nappa'],
      ['الأكثر مبيعاً', 'القطع الأكثر طلباً', '/collections/all?sort=featured'],
    ],
  }[currentLanguage];

  const leatherSeries = seriesCopy.map(([title, subtitle, to]) => ({
    title,
    subtitle,
    to,
  }));

  const theme = {
    bg: 'bg-canvas text-text-primary border-b border-border-strong shadow-[0_24px_64px_rgba(28,25,23,0.16)]',
    headerText: 'text-accent-cognac',
    titleText: 'text-text-primary',
    linkText: 'text-text-secondary hover:text-accent-cognac',
    subtext: 'text-text-muted',
    cardBg:
      'bg-surface border border-border-subtle hover:border-accent-cognac/50',
    spotlightCardBg:
      'bg-surface border border-border-subtle hover:border-accent-cognac/50',
    spotlightImgBg: 'bg-surface-elevated border-border-subtle',
    priceText: 'text-accent-cognac',
    hoverAccent: 'group-hover:text-accent-cognac',
    iconAccent: 'text-accent-cognac',
    dotAccent: 'bg-accent-cognac',
    footerText: 'text-text-secondary border-t border-border-subtle',
    allLink: 'text-accent-cognac hover:text-text-primary',
  };

  return (
    <div
      id="atelier-mega-menu"
      onMouseLeave={onClose}
      className={`absolute top-full left-0 w-full transition-opacity duration-200 z-50 select-none ${theme.bg}`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-8 lg:py-10">
        {/* Top Header & Direct Handoff */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <span
              className={`text-xs font-sans uppercase tracking-[0.18em] font-semibold block mb-1 ${theme.headerText}`}
            >
              {ui.megaKicker}
            </span>
            <h3
              className={`font-serif text-2xl sm:text-3xl font-normal tracking-[-0.015em] ${theme.titleText}`}
            >
              {ui.megaTitle}
            </h3>
          </div>
          <Link
            to="/collections/all"
            onClick={onClose}
            className={`inline-flex items-center gap-2 min-h-9 text-xs font-sans tracking-[0.16em] uppercase font-semibold transition-colors group ${theme.allLink}`}
          >
            <span>
              {currentLanguage === 'ID'
                ? 'Lihat Semua Produk'
                : currentLanguage === 'AR'
                  ? 'عرض جميع المنتجات'
                  : 'View All Products'}
            </span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform rtl:-scale-x-100" />
          </Link>
        </div>

        {/* 4-Column Structured Departmental Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Column 1: Bags & Carry */}
          <div className="lg:col-span-3 space-y-4">
            <span
              className={`text-xs font-sans uppercase tracking-[0.16em] font-semibold block ${theme.headerText}`}
            >
              {currentLanguage === 'ID'
                ? 'Tas & Ransel Kulit'
                : currentLanguage === 'AR'
                  ? 'حقائب جلدية فاخرة'
                  : 'Bags & Carry'}
            </span>
            <ul className="space-y-1.5 text-sm">
              {bagCollections.map((col) => (
                <li key={col.handle}>
                  <Link
                    to={`/collections/${col.handle}`}
                    onClick={onClose}
                    className={`group flex items-center min-h-8 py-1 transition-colors ${theme.linkText}`}
                  >
                    <span className="group-hover:translate-x-1 transition-transform font-medium">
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
              className={`text-xs font-sans uppercase tracking-[0.16em] font-semibold block ${theme.headerText}`}
            >
              {currentLanguage === 'ID'
                ? 'Dompet & Aksesoris'
                : currentLanguage === 'AR'
                  ? 'محافظ وإكسسوارات'
                  : 'Wallets & Small Goods'}
            </span>
            <ul className="space-y-1.5 text-sm">
              {accessoryCollections.map((col) => (
                <li key={col.handle}>
                  <Link
                    to={`/collections/${col.handle}`}
                    onClick={onClose}
                    className={`group flex items-center min-h-8 py-1 transition-colors ${theme.linkText}`}
                  >
                    <span className="group-hover:translate-x-1 transition-transform font-medium">
                      {col.title}
                    </span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/collections/gratis-grafir"
                  onClick={onClose}
                  className={`group flex items-center min-h-8 py-1 transition-colors ${theme.linkText}`}
                >
                  <span className="group-hover:translate-x-1 transition-transform font-medium">
                    {t.nav.laserService}
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Filter by Leather Hide */}
          <div className="lg:col-span-3 space-y-4">
            <span
              className={`text-xs font-sans uppercase tracking-[0.16em] font-semibold block ${theme.headerText}`}
            >
              {currentLanguage === 'ID'
                ? 'Pilihan Karakter Kulit'
                : currentLanguage === 'AR'
                  ? 'أصالة الجلود الطبيعية'
                  : 'Shop by Hide'}
            </span>
            <div className="divide-y divide-border-subtle border-y border-border-subtle">
              {leatherSeries.map((item) => (
                <Link
                  key={item.title}
                  to={item.to}
                  onClick={onClose}
                  className="group flex items-center justify-between gap-3 py-2.5 transition-colors"
                >
                  <div className="min-w-0">
                    <span
                      className={`font-serif text-base font-normal text-text-primary ${theme.hoverAccent} transition-colors block`}
                    >
                      {item.title}
                    </span>
                    <span className={`text-xs block mt-0.5 ${theme.subtext}`}>
                      {item.subtitle}
                    </span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-text-muted group-hover:text-accent-cognac group-hover:translate-x-0.5 transition-transform shrink-0 rtl:-scale-x-100" />
                </Link>
              ))}
            </div>
          </div>

          {/* Column 4: Editorial Spotlight */}
          <div className="lg:col-span-3">
            <Link
              to={`/products/${spotlightHandle}`}
              onClick={onClose}
              className={`group block p-3.5 rounded-none transition-colors overflow-hidden ${theme.spotlightCardBg}`}
            >
              <div
                className={`aspect-[4/3] rounded-none overflow-hidden mb-3 border ${theme.spotlightImgBg}`}
              >
                <img
                  src={spotlightImage}
                  alt={spotlight?.featuredImage?.altText || spotlightTitle}
                  width={480}
                  height={360}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ease-out"
                />
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className={`font-sans uppercase tracking-wider font-medium ${theme.headerText}`}>
                    {currentLanguage === 'ID'
                      ? 'Karya Unggulan'
                      : currentLanguage === 'AR'
                        ? 'القطعة المميزة'
                        : 'Atelier Spotlight'}
                  </span>
                  {formattedSpotlightPrice && (
                    <span className={`font-semibold font-sans tabular-nums ${theme.priceText}`}>
                      {formattedSpotlightPrice}
                    </span>
                  )}
                </div>
                <h4
                  className={`font-serif text-lg font-normal ${theme.hoverAccent} transition-colors`}
                >
                  {spotlightTitle}
                </h4>
                <span className={`text-xs block line-clamp-2 leading-relaxed ${theme.subtext}`}>
                  {currentLanguage === 'ID'
                    ? 'Kulit sapi Crazy Horse asli dengan kompartemen laptop 15 inci.'
                    : currentLanguage === 'AR'
                      ? 'جلد كريزي هورس طبيعي مع حماية مخصصة للابتوب 15 بوصة.'
                      : 'Full-grain Crazy Horse leather with dedicated 15-inch laptop protection.'}
                </span>
              </div>
            </Link>
          </div>
        </div>

        {/* Bottom Reassurance Bar */}
        <div
          className={`mt-8 pt-4 flex flex-wrap items-center justify-between gap-4 text-xs ${theme.footerText}`}
        >
          <div className="flex flex-wrap items-center gap-6">
            <span className="flex items-center gap-2">
              <ShieldCheck className={`w-3.5 h-3.5 ${theme.iconAccent}`} />
              <span>{t.nav.warranty}</span>
            </span>
            <span className="text-current/30 hidden sm:inline" aria-hidden="true">
              •
            </span>
            <span className="flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rotate-45 ${theme.dotAccent}`} aria-hidden="true" />
              <span>
                {currentLanguage === 'ID'
                  ? '100% Kulit Sapi Asli'
                  : currentLanguage === 'AR'
                    ? 'جلد طبيعي 100%'
                    : '100% Full-Grain Cowhide'}
              </span>
            </span>
            <span className="text-current/30 hidden sm:inline" aria-hidden="true">
              •
            </span>
            <span className="flex items-center gap-2">
              <Truck className={`w-3.5 h-3.5 ${theme.iconAccent}`} />
              <span>
                {currentLanguage === 'ID'
                  ? `Gratis Pengiriman ≥ ${formattedShippingThreshold}`
                  : currentLanguage === 'AR'
                    ? `شحن مجاني ≥ ${formattedShippingThreshold}`
                    : `Free Shipping Over ${formattedShippingThreshold}`}
              </span>
            </span>
          </div>

          <Link
            to="/collections/gratis-grafir"
            onClick={onClose}
            className={`inline-flex items-center gap-1.5 min-h-8 font-medium transition-colors ${theme.headerText} hover:underline`}
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>{t.nav.laserService}</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
