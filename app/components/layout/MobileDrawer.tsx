import React, {useEffect} from 'react';
import {useLocation, useRouteLoaderData} from 'react-router';
import {Link} from '~/components/ui/LocaleLink';
import {
  X,
  ArrowRight,
  ShieldCheck,
  User,
} from 'lucide-react';
import {ACCOUNT_URL} from '~/lib/domain';
import {Drawer, DrawerContent} from '~/components/ui/Drawer';
import {COLLECTIONS_NAV, getLocalizedCollectionsNav} from '~/lib/navigation';
import {CountrySelector} from './CountrySelector';
import {getTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';
import logoWhiteUrl from '~/assets/logo-header-white.webp?url';
import logoDarkUrl from '~/assets/logo-header.webp?url';

export interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  country?: string;
  availableCountries?: any[];
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isOpen,
  onClose,
  country = 'US',
  availableCountries,
}) => {
  const location = useLocation();
  const isHome = /^\/(ar\/?)?$/.test(location.pathname);
  const rootData = useRouteLoaderData('root') as any;

  const rawLang = rootData?.locale?.language
    ? String(rootData.locale.language).toUpperCase()
    : 'EN';
  const currentLanguage: LanguageCode =
    rawLang === 'ID' ? 'ID' : rawLang === 'AR' ? 'AR' : 'EN';
  const t = getTranslations(currentLanguage);
  const localizedCollections = getLocalizedCollectionsNav(currentLanguage);

  // Automatically close drawer when route changes
  useEffect(() => {
    if (isOpen) {
      onClose();
    }
  }, [location.pathname]);

  // Dynamic Theme
  const theme = isHome
    ? {
        bg: 'bg-[#0E0C0A]/95 backdrop-blur-2xl text-white',
        logoSrc: logoWhiteUrl,
        logoFilter: 'brightness-0 invert',
        closeBtn:
          'text-neutral-300 hover:text-white bg-white/10 hover:bg-white/15',
        primaryLink:
          'text-neutral-100 hover:text-[#C29B4A]',
        secondaryLink:
          'text-neutral-400 hover:text-neutral-200',
        kicker: 'text-[#C29B4A]',
        categoryLink:
          'text-neutral-300 hover:text-[#E5BA82]',
        guaranteeIcon: 'text-[#C29B4A]',
        guaranteeTitle: 'text-white',
        guaranteeDesc: 'text-neutral-400',
        stickyFade:
          'bg-gradient-to-t from-[#0E0C0A] via-[#0E0C0A]/95 to-transparent',
        accountCapsule:
          'bg-white/[0.06] hover:bg-white/[0.1] text-white',
        accountAvatar: 'bg-[#C29B4A] text-[#0E0C0A]',
        accountBadge: 'bg-[#C29B4A]/20 text-[#E5BA82]',
        accountTitle: 'text-white',
        accountSub: 'text-neutral-400',
        accountArrow: 'text-[#C29B4A]',
        pillBadge: 'bg-white/10 text-neutral-300',
        goldBadge: 'bg-[#C29B4A]/20 text-[#E5BA82]',
      }
    : {
        bg: 'bg-[#FAF8F5]/96 backdrop-blur-2xl text-neutral-900',
        logoSrc: logoDarkUrl,
        logoFilter: '',
        closeBtn:
          'text-neutral-600 hover:text-neutral-900 bg-black/[0.05] hover:bg-black/[0.08]',
        primaryLink:
          'text-neutral-900 hover:text-accent-cognac',
        secondaryLink:
          'text-neutral-600 hover:text-neutral-900',
        kicker: 'text-accent-cognac',
        categoryLink:
          'text-neutral-800 hover:text-accent-cognac',
        guaranteeIcon: 'text-accent-cognac',
        guaranteeTitle: 'text-neutral-900',
        guaranteeDesc: 'text-neutral-600',
        stickyFade:
          'bg-gradient-to-t from-[#FAF8F5] via-[#FAF8F5]/95 to-transparent',
        accountCapsule:
          'bg-black/[0.04] hover:bg-black/[0.07] text-neutral-900',
        accountAvatar: 'bg-neutral-900 text-white',
        accountBadge: 'bg-black/[0.06] text-neutral-700',
        accountTitle: 'text-neutral-900',
        accountSub: 'text-neutral-500',
        accountArrow: 'text-neutral-400 group-hover:text-neutral-900',
        pillBadge: 'bg-neutral-200/70 text-neutral-700',
        goldBadge: 'bg-accent-cognac/10 text-accent-cognac',
      };

  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DrawerContent
        side="full"
        className={`w-full h-[100dvh] flex flex-col select-none border-none outline-none ${theme.bg}`}
      >
        {/* 1. Header */}
        <div className="relative flex items-center justify-between px-6 pt-5 pb-3 sticky top-0 z-20 shrink-0 select-none">
          <div className="w-9 h-9" aria-hidden="true" />

          {/* Centered Brand Logo */}
          <Link
            to="/"
            onClick={onClose}
            className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
            aria-label="Reven Leather - Home"
          >
            <img
              src={theme.logoSrc}
              alt="Reven Leather"
              width={895}
              height={1161}
              className={`h-11 sm:h-12 w-auto object-contain transition-all ${theme.logoFilter}`}
            />
          </Link>

          {/* Right Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className={`w-9 h-9 rounded-none flex items-center justify-center transition-all active:scale-90 active:rotate-90 duration-200 cursor-pointer outline-none ${theme.closeBtn}`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2. Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-10">
          {/* Primary Editorial Navigation Links */}
          <nav className="flex flex-col space-y-5">
            <Link
              to="/"
              onClick={onClose}
              className={`text-3xl sm:text-4xl font-serif font-normal tracking-tight transition-all active:scale-[0.98] animate-mobile-reveal delay-50 ${theme.primaryLink}`}
            >
              {currentLanguage === 'ID' ? 'Beranda' : currentLanguage === 'AR' ? 'الرئيسية' : 'Home'}
            </Link>

            <Link
              to="/collections"
              onClick={onClose}
              className={`flex items-center justify-between text-3xl sm:text-4xl font-serif font-normal tracking-tight transition-all active:scale-[0.98] animate-mobile-reveal delay-100 ${theme.primaryLink}`}
            >
              <span>{t.nav.allCollections}</span>
              <span
                className={`text-[9px] font-mono tracking-widest uppercase px-2.5 py-1 rounded-none font-semibold ${theme.pillBadge}`}
              >
                {t.nav.collections}
              </span>
            </Link>

            <Link
              to="/collections/all"
              onClick={onClose}
              className={`flex items-center justify-between text-3xl sm:text-4xl font-serif font-normal tracking-tight transition-all active:scale-[0.98] animate-mobile-reveal delay-125 ${theme.primaryLink}`}
            >
              <span>{t.nav.archive}</span>
              <span
                className={`text-[9px] font-mono tracking-widest uppercase px-2.5 py-1 rounded-none font-semibold ${theme.pillBadge}`}
              >
                Archive
              </span>
            </Link>

            <Link
              to="/products/grafir-nama"
              onClick={onClose}
              className={`flex items-center justify-between text-3xl sm:text-4xl font-serif font-normal tracking-tight transition-all active:scale-[0.98] animate-mobile-reveal delay-150 ${theme.primaryLink}`}
            >
              <span>{t.nav.laserService}</span>
              <span
                className={`text-[9px] font-mono tracking-widest uppercase px-2.5 py-1 rounded-none font-semibold ${theme.goldBadge}`}
              >
                Bespoke
              </span>
            </Link>

            <Link
              to="/pages/our-heritage"
              onClick={onClose}
              className={`text-xl sm:text-2xl font-serif font-light transition-all active:scale-[0.98] pt-2 animate-mobile-reveal delay-200 ${theme.secondaryLink}`}
            >
              {t.nav.heritage}
            </Link>

            <Link
              to="/pages/materials-craftsmanship"
              onClick={onClose}
              className={`text-xl sm:text-2xl font-serif font-light transition-all active:scale-[0.98] animate-mobile-reveal delay-250 ${theme.secondaryLink}`}
            >
              {t.nav.craftsmanship}
            </Link>

            <Link
              to="/pages/leather-care"
              onClick={onClose}
              className={`text-xl sm:text-2xl font-serif font-light transition-all active:scale-[0.98] animate-mobile-reveal delay-300 ${theme.secondaryLink}`}
            >
              {t.nav.leatherCare}
            </Link>

            <Link
              to="/pages/warranty"
              onClick={onClose}
              className={`text-xl sm:text-2xl font-serif font-light transition-all active:scale-[0.98] animate-mobile-reveal delay-300 ${theme.secondaryLink}`}
            >
              {t.nav.warranty}
            </Link>
          </nav>

          {/* Catalogue Archive Categories */}
          <div className="pt-3 animate-mobile-reveal delay-200">
            <div className="flex items-center justify-between mb-5">
              <span
                className={`text-xs font-mono uppercase tracking-[0.3em] font-semibold ${theme.kicker}`}
              >
                {t.nav.collections}
              </span>
              <Link
                to="/collections/all"
                onClick={onClose}
                className={`text-xs font-mono tracking-wider uppercase transition-opacity hover:underline active:opacity-75 ${theme.secondaryLink}`}
              >
                {currentLanguage === 'ID' ? 'Lihat Semua' : currentLanguage === 'AR' ? 'عرض الكل' : 'View All'}
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-y-3 sm:gap-y-4">
              {localizedCollections.map((col) => (
                <Link
                  key={col.handle}
                  to={`/collections/${col.handle}`}
                  onClick={onClose}
                  className={`group flex items-center justify-between py-2 transition-all active:scale-[0.98] ${theme.categoryLink}`}
                >
                  <span className="text-2xl sm:text-3xl font-serif font-normal tracking-tight group-hover:translate-x-1.5 transition-transform">
                    {col.title}
                  </span>
                  <ArrowRight className="w-5 h-5 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-[#C29B4A]" />
                </Link>
              ))}
            </div>
          </div>

          {/* Atelier Hallmark Guarantee */}
          <div className="pt-3 pb-6 animate-mobile-reveal delay-250">
            <div className="flex items-start gap-3.5">
              <ShieldCheck className={`w-5 h-5 shrink-0 mt-0.5 ${theme.guaranteeIcon}`} />
              <div className="space-y-1">
                <h4 className={`text-sm font-semibold tracking-wide ${theme.guaranteeTitle}`}>
                  {t.accordions.warrantyTitle}
                </h4>
                <p className={`text-xs font-light leading-relaxed ${theme.guaranteeDesc}`}>
                  {t.accordions.defaultWarrantyText}
                </p>
              </div>
            </div>
          </div>

          {/* Shipping Destination & Currency Selector */}
          <div className="pt-4 pb-6 border-t border-black/[0.08] dark:border-white/10 animate-mobile-reveal delay-250 flex items-center justify-between">
            <span className={`text-xs font-mono ${theme.guaranteeDesc}`}>Localization:</span>
            <CountrySelector
              currentCountry={country}
              currentLanguage={currentLanguage}
              availableCountries={availableCountries}
              isDark={isHome}
            />
          </div>
        </div>

        {/* 3. Sticky Bottom: Customer Account Touchpoint */}
        <div
          className={`sticky bottom-0 left-0 right-0 px-5 pt-4 pb-5 z-20 shrink-0 transition-colors animate-mobile-reveal delay-300 ${theme.stickyFade}`}
        >
          <a
            href={ACCOUNT_URL}
            onClick={onClose}
            className={`flex items-center justify-between p-3.5 rounded-none border border-white/10 dark:border-white/10 transition-all active:scale-[0.98] duration-150 group select-none ${theme.accountCapsule}`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-9 h-9 rounded-none flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform ${theme.accountAvatar}`}
              >
                <User className="w-4 h-4" />
              </div>
              <div className="min-w-0 text-left">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-medium tracking-wide ${theme.accountTitle}`}>
                    Customer Account
                  </span>
                  <span
                    className={`text-[9px] font-mono font-medium px-2 py-0.5 rounded-none uppercase tracking-wider ${theme.accountBadge}`}
                  >
                    Member
                  </span>
                </div>
                <p className={`text-[11px] truncate mt-0.5 font-light ${theme.accountSub}`}>
                  Sign In • Track Orders &amp; Warranty
                </p>
              </div>
            </div>
            <ArrowRight
              className={`w-4 h-4 group-hover:translate-x-0.5 transition-all shrink-0 ml-2 ${theme.accountArrow}`}
            />
          </a>
        </div>
      </DrawerContent>
    </Drawer>
  );
};
