import React, {useState, useEffect} from 'react';
import {useLocation, useRouteLoaderData} from 'react-router';
import {Link} from '~/components/ui/LocaleLink';
import {Search, Menu, ChevronDown, User} from 'lucide-react';
import {AtelierBagIcon} from '~/components/ui/AtelierBagIcon';
import {MegaMenu} from './MegaMenu';
import {CountrySelector} from './CountrySelector';
import {ACCOUNT_URL} from '~/lib/domain';
import {getTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';
import logoWhiteUrl from '~/assets/logo-header-white.webp?url';
import logoDarkUrl from '~/assets/logo-header.webp?url';
import {useUi} from '~/lib/ui-strings';
import {fill} from '~/lib/translations';

export interface HeaderProps {
  cartQuantity?: number;
  onOpenCart?: () => void;
  onOpenSearch?: () => void;
  onOpenMobileNav?: () => void;
  country?: string;
}

export const Header: React.FC<HeaderProps> = ({
  cartQuantity = 0,
  onOpenCart,
  onOpenSearch,
  onOpenMobileNav,
  country = 'US',
}) => {
  const rootData = useRouteLoaderData('root') as any;
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = /^\/(ar\/?)?$/.test(location.pathname);

  const rawLang = rootData?.locale?.language
    ? String(rootData.locale.language).toUpperCase()
    : 'EN';
  const currentLanguage: LanguageCode =
    rawLang === 'ID' ? 'ID' : rawLang === 'AR' ? 'AR' : 'EN';
  const tNav = getTranslations(currentLanguage).nav;
  const ui = useUi();

  const adminLinks = ((rootData?.headerMenu || []) as {title: string; url?: string | null}[])
    .map((item) => {
      let path = '/';
      try {
        path = new URL(item.url || '/', 'https://revenleather.com').pathname.replace(/^\/(id|ar|en)(?=\/|$)/, '') || '/';
      } catch {}
      // The Shopify menu is not translated (Translate & Adapt); localize the page links we know.
      const known = path === '/pages/contact-us' ? ui.contactShort : path === '/pages/our-heritage' ? tNav.heritage : path === '/pages/materials-craftsmanship' ? tNav.craftsmanship : null;
      return {to: path, label: known || item.title};
    })
    .filter((l) => !l.to.startsWith('/collections') && l.to !== '/');
  const navLinks = adminLinks.length
    ? adminLinks
    : [
        {to: '/pages/materials-craftsmanship', label: tNav.craftsmanship},
        {to: '/pages/our-heritage', label: tNav.heritage},
      ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mega menu when navigating to another route
  useEffect(() => {
    setIsMegaMenuOpen(false);
  }, [location.pathname]);

  const isDarkNav = isHome || (isMegaMenuOpen && isHome);
  const navTextColor = isDarkNav
    ? 'text-[#F8F5F0]/85 hover:text-[#E5BA82]'
    : 'text-neutral-600 hover:text-black';
  const navActiveColor = isDarkNav
    ? 'text-[#F8F5F0] hover:text-[#E5BA82]'
    : 'text-text-primary hover:text-accent-cognac';
  const iconColor = isDarkNav
    ? 'text-[#F8F5F0] hover:text-[#E5BA82]'
    : 'text-text-primary hover:text-accent-cognac';
  const iconHoverBg = isDarkNav ? 'hover:bg-white/10' : 'hover:bg-black/5';

  // Dynamic header background: pure white on subpages, smoked glass on homepage
  const headerBgStyle = isMegaMenuOpen
    ? isHome
      ? 'bg-[#0E0C0A]/82 backdrop-blur-2xl text-[#F8F5F0]'
      : 'bg-white/98 backdrop-blur-2xl text-text-primary border-b border-black/[0.06] shadow-sm'
    : isScrolled
    ? isHome
      ? 'bg-[#0E0C0A]/90 backdrop-blur-xl text-[#F8F5F0] shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
      : 'bg-white/95 backdrop-blur-xl text-text-primary border-b border-black/[0.06] shadow-[0_4px_25px_rgba(0,0,0,0.05)]'
    : isHome
    ? 'bg-transparent text-[#F8F5F0]'
    : 'bg-white text-text-primary';

  // Precision header dimensions identical across all pages
  const headerPositionStyle = isHome
    ? isScrolled
      ? 'fixed top-0 left-0 right-0 py-3 sm:py-3.5'
      : 'absolute top-8 sm:top-9 left-0 right-0 py-4 sm:py-5 lg:py-6'
    : isScrolled
    ? 'sticky top-0 left-0 right-0 py-3 sm:py-3.5'
    : 'sticky top-0 left-0 right-0 py-4 sm:py-5 lg:py-6';

  return (
    <>
      <header
        onMouseLeave={() => setIsMegaMenuOpen(false)}
        className={`w-full z-40 transition-colors duration-300 ${headerPositionStyle} ${headerBgStyle}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between relative">
          {/* Left: Mobile Hamburger & Desktop Nav */}
          <div className="flex items-center gap-4 lg:gap-6">
            <button
              onClick={onOpenMobileNav}
              aria-label={ui.openMenu}
              className={`lg:hidden p-2 -ml-2 ${iconColor} transition-transform active:scale-90 duration-150 cursor-pointer`}
            >
              <Menu className="w-5 h-5" />
            </button>

            <nav className="hidden lg:flex items-center gap-7 xl:gap-8 text-sm font-medium tracking-wide">
              {/* 1. Shop + Mega Menu */}
              <button
                onMouseEnter={() => setIsMegaMenuOpen(true)}
                onClick={() => setIsMegaMenuOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 ${navActiveColor} transition-colors py-1 cursor-pointer outline-none font-medium`}
              >
                <span>{tNav.collections}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isDarkNav ? 'text-[#C29B4A]' : 'text-text-muted'
                  } ${isMegaMenuOpen ? 'rotate-180 text-accent-cognac' : ''}`}
                />
              </button>

              {/* 2+. Secondary links: Shopify Admin menu "hydrogen-header", coded fallback */}
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onMouseEnter={() => setIsMegaMenuOpen(false)}
                  className={`${navTextColor} transition-colors py-1 whitespace-nowrap`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Center: Brand Identity Logo */}
          <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-auto">
            <Link
              to="/"
              className="group flex flex-col items-center justify-center select-none"
              aria-label={ui.brandHome}
            >
              <img
                src={isHome ? logoWhiteUrl : logoDarkUrl}
                alt="Reven Leather"
                width={160}
                height={208}
                className={`w-auto object-contain transition-all duration-300 group-hover:scale-105 ${
                  isHome ? 'brightness-0 invert' : ''
                } ${
                  isScrolled
                    ? 'h-13 sm:h-13 lg:h-14'
                    : 'h-16 sm:h-18 lg:h-20'
                }`}
                loading="eager"
              />
            </Link>
          </div>

          {/* Right: Actions (Localization, Search, Account, Cart) */}
          <div className="flex items-center gap-1 sm:gap-2">
            <div className="hidden sm:inline-flex mr-1">
              <CountrySelector
                currentCountry={country}
                currentLanguage={rootData?.locale?.language || 'EN'}
                isDark={isDarkNav}
              />
            </div>

            <button
              onClick={onOpenSearch}
              aria-label={ui.searchLabel}
              className={`p-2 ${iconColor} ${iconHoverBg} rounded-none transition-all active:scale-90 duration-150 cursor-pointer inline-flex items-center`}
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Customer Account Icon */}
            <a
              href={ACCOUNT_URL}
              aria-label={ui.account}
              className={`hidden md:inline-flex p-2 ${iconColor} ${iconHoverBg} rounded-none transition-all active:scale-90 duration-150 cursor-pointer items-center group`}
            >
              <User className="w-5 h-5 group-hover:scale-105 transition-transform" />
            </a>

            <button
              onClick={onOpenCart}
              aria-label={fill(ui.bagWithCount, {count: String(cartQuantity)})}
              className={`p-2 ${iconColor} ${iconHoverBg} rounded-none transition-all active:scale-90 duration-150 cursor-pointer relative`}
            >
              <AtelierBagIcon className="w-5 h-5" />
              {cartQuantity > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#8F4820] text-white text-[9px] font-mono font-bold min-w-4 h-4 px-1 rounded-none flex items-center justify-center animate-scale-in shadow-xs ring-1 ring-white/60 dark:ring-[#0E0C0A]">
                  {cartQuantity > 99 ? '99+' : cartQuantity}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* MegaMenu Dropdown */}
        <MegaMenu
          isOpen={isMegaMenuOpen}
          onClose={() => setIsMegaMenuOpen(false)}
        />
      </header>

      {/* Backdrop Dimmer when MegaMenu is open */}
      {isMegaMenuOpen && (
        <div
          onClick={() => setIsMegaMenuOpen(false)}
          className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-30 transition-opacity duration-300"
          aria-hidden="true"
        />
      )}
    </>
  );
};
