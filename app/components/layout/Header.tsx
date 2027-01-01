import React, {useState, useEffect, useRef} from 'react';
import {useLocation, useRouteLoaderData} from 'react-router';
import {Link} from '~/components/ui/LocaleLink';
import {Search, Menu, ChevronDown, User} from 'lucide-react';
import {AtelierBagIcon} from '~/components/ui/AtelierBagIcon';
import {MegaMenu} from './MegaMenu';
import {CountrySelector} from './CountrySelector';
import {ACCOUNT_URL} from '~/lib/domain';
import {getTranslations, fill} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';
import logoDarkUrl from '~/assets/logo-header.webp?url';
import logoWhiteUrl from '~/assets/logo-header-white.webp?url';
import {useUi} from '~/lib/ui-strings';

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
  const hoverOpenedAtRef = useRef(0);
  const location = useLocation();
  // Without home data the error screen shows instead of the film, and ivory text on it is invisible.
  const homeLoaded = useRouteLoaderData('routes/_index') !== undefined;
  const isHome = homeLoaded && /^\/(ar\/?)?$/.test(location.pathname);

  const rawLang = rootData?.locale?.language
    ? String(rootData.locale.language).toUpperCase()
    : 'EN';
  const currentLanguage: LanguageCode =
    rawLang === 'ID' ? 'ID' : rawLang === 'AR' ? 'AR' : 'EN';
  const tNav = getTranslations(currentLanguage).nav;
  const ui = useUi();

  const coreLinks = [
    {to: '/pages/materials-craftsmanship', label: tNav.craftsmanship, xlOnly: false},
    {to: '/pages/our-heritage', label: tNav.heritage, xlOnly: false},
    {to: '/pages/contact-us', label: ui.contactShort, xlOnly: true},
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Match AnnouncementBar height (h-9 = 36px) so fixed header never ducks under it.
      setIsScrolled(window.scrollY >= 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMegaMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!isMegaMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMegaMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMegaMenuOpen]);

  const normalizedPath = location.pathname.replace(/^\/ar(?=\/|$)/, '') || '/';

  // Transparent ivory chrome ONLY over the un-scrolled 100svh homepage film when MegaMenu is closed.
  // Scrolling or opening MegaMenu transitions seamlessly into the signature Warm Alabaster (#F8F5F0) sheet.
  const isTransparentHero = isHome && !isScrolled && !isMegaMenuOpen;

  const navTextColor = isTransparentHero
    ? 'text-[#F8F5F0]/85 hover:text-[#E5BA82]'
    : 'text-text-secondary hover:text-text-primary';
  const navActiveColor = isTransparentHero
    ? 'text-[#F8F5F0] hover:text-[#E5BA82]'
    : 'text-text-primary hover:text-accent-cognac';
  const iconColor = isTransparentHero
    ? 'text-[#F8F5F0] hover:text-[#E5BA82]'
    : 'text-text-primary hover:text-accent-cognac';
  const iconHoverBg = isTransparentHero
    ? 'hover:bg-white/10'
    : 'hover:bg-surface-elevated';

  const headerPositionAndSurface = isHome
    ? isScrolled
      ? `fixed top-0 inset-x-0 h-16 md:h-[72px] bg-canvas text-text-primary ${
          isMegaMenuOpen ? '' : 'shadow-[0_6px_24px_rgba(28,25,23,0.06)]'
        }`
      : isMegaMenuOpen
        ? 'absolute top-9 inset-x-0 h-20 md:h-[88px] bg-canvas text-text-primary'
        : 'absolute top-9 inset-x-0 h-20 md:h-[88px] bg-transparent text-[#F8F5F0]'
    : `sticky top-0 inset-x-0 h-16 md:h-[72px] bg-canvas text-text-primary ${
        isScrolled && !isMegaMenuOpen
          ? 'shadow-[0_6px_24px_rgba(28,25,23,0.06)]'
          : ''
      }`;

  const logoSizeClass =
    isHome && !isScrolled ? 'h-12 sm:h-14 md:h-[58px]' : 'h-10 md:h-11';

  return (
    <>
      <header
        onMouseLeave={() => setIsMegaMenuOpen(false)}
        className={`w-full z-40 flex items-center transition-colors duration-200 ${headerPositionAndSurface}`}
      >
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between relative">
          {/* Left: Mobile Hamburger & Desktop Editorial Nav */}
          <div className="flex items-center gap-3 lg:gap-5">
            <button
              type="button"
              onClick={onOpenMobileNav}
              aria-label={ui.openMenu}
              className={`lg:hidden inline-flex items-center justify-center w-11 h-11 -ms-2 ${iconColor} ${iconHoverBg} transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-cognac`}
            >
              <Menu className="w-5 h-5" />
            </button>

            <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] xl:text-sm font-medium tracking-[0.02em]">
              <button
                type="button"
                aria-expanded={isMegaMenuOpen}
                aria-haspopup="true"
                aria-controls={isMegaMenuOpen ? 'atelier-mega-menu' : undefined}
                onPointerEnter={(e) => {
                  if (e.pointerType !== 'mouse') return;
                  if (!isMegaMenuOpen) hoverOpenedAtRef.current = Date.now();
                  setIsMegaMenuOpen(true);
                }}
                onClick={() => {
                  setIsMegaMenuOpen((prev) => {
                    if (prev && Date.now() - hoverOpenedAtRef.current < 400) {
                      return true;
                    }
                    return !prev;
                  });
                }}
                className={`inline-flex items-center gap-1.5 min-h-11 ${navActiveColor} transition-colors cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-accent-cognac font-medium`}
              >
                <span>{tNav.collections}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isTransparentHero ? 'text-[#E5BA82]' : 'text-text-muted'
                  } ${isMegaMenuOpen ? 'rotate-180 text-accent-cognac' : ''}`}
                />
              </button>

              {coreLinks.map((link) => {
                const isCurrent = normalizedPath === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    aria-current={isCurrent ? 'page' : undefined}
                    onMouseEnter={() => setIsMegaMenuOpen(false)}
                    className={`${
                      link.xlOnly ? 'hidden xl:inline-flex' : 'inline-flex'
                    } items-center min-h-11 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-cognac ${
                      isCurrent ? navActiveColor : navTextColor
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Center: Brand Identity Crest */}
          <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-auto">
            <Link
              to="/"
              className="group flex flex-col items-center justify-center select-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-cognac"
              aria-label={ui.brandHome}
            >
              <img
                src={isTransparentHero ? logoWhiteUrl : logoDarkUrl}
                alt="Reven Leather"
                width={160}
                height={208}
                className={`w-auto object-contain transition-opacity duration-200 group-hover:opacity-85 ${logoSizeClass}`}
                loading="eager"
              />
            </Link>
          </div>

          {/* Right: Actions (Localization, Search, Account, Cart) */}
          <div className="flex items-center gap-0.5 sm:gap-1">
            <div className="hidden sm:inline-flex me-1">
              <CountrySelector
                currentCountry={country}
                currentLanguage={rootData?.locale?.language || 'EN'}
                isDark={isTransparentHero}
              />
            </div>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={ui.searchLabel}
              className={`w-11 h-11 inline-flex items-center justify-center ${iconColor} ${iconHoverBg} rounded-none transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-cognac`}
            >
              <Search className="w-5 h-5" />
            </button>

            <a
              href={ACCOUNT_URL}
              aria-label={ui.account}
              className={`hidden md:inline-flex w-11 h-11 items-center justify-center ${iconColor} ${iconHoverBg} rounded-none transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-cognac`}
            >
              <User className="w-5 h-5" />
            </a>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={fill(ui.bagWithCount, {count: String(cartQuantity)})}
              className={`w-11 h-11 inline-flex items-center justify-center ${iconColor} ${iconHoverBg} rounded-none transition-colors duration-150 cursor-pointer relative focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-cognac`}
            >
              <AtelierBagIcon className="w-5 h-5" />
              {cartQuantity > 0 && (
                <span className="absolute top-1 end-1 bg-accent-cognac text-white text-xs font-mono tabular-nums font-semibold min-w-5 h-5 px-1 rounded-none flex items-center justify-center">
                  {cartQuantity > 99 ? '99+' : cartQuantity}
                </span>
              )}
            </button>
          </div>
        </div>

        <MegaMenu
          isOpen={isMegaMenuOpen}
          onClose={() => setIsMegaMenuOpen(false)}
        />
      </header>

      {isMegaMenuOpen && (
        <div
          onClick={() => setIsMegaMenuOpen(false)}
          className="fixed inset-0 bg-[#120F0D]/55 z-30 transition-opacity duration-200"
          aria-hidden="true"
        />
      )}
    </>
  );
};
