import React, {useEffect, useRef} from 'react';
import {useLocation, useRouteLoaderData} from 'react-router';
import {Link} from '~/components/ui/LocaleLink';
import {X, ArrowRight, ShieldCheck, User} from 'lucide-react';
import {ACCOUNT_URL} from '~/lib/domain';
import {Drawer, DrawerContent, DrawerTitle, DrawerClose} from '~/components/ui/Drawer';
import {CountrySelector} from './CountrySelector';
import {getTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';
import logoDarkUrl from '~/assets/logo-header.webp?url';
import {useUi} from '~/lib/ui-strings';

export interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  country?: string;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isOpen,
  onClose,
  country = 'US',
}) => {
  const location = useLocation();
  const rootData = useRouteLoaderData('root') as any;

  const rawLang = rootData?.locale?.language
    ? String(rootData.locale.language).toUpperCase()
    : 'EN';
  const currentLanguage: LanguageCode =
    rawLang === 'ID' ? 'ID' : rawLang === 'AR' ? 'AR' : 'EN';
  const isRTL = currentLanguage === 'AR';
  const t = getTranslations(currentLanguage);
  const ui = useUi();
  const localizedCollections = ((rootData?.collections || []) as Array<{
    handle: string;
    title: string;
  }>).filter((c) => c.handle !== 'name-engraving');

  // Guard against closing immediately when MobileDrawer lazy-mounts on first open
  const prevLocationRef = useRef(`${location.pathname}${location.search}`);
  useEffect(() => {
    const nextLocation = `${location.pathname}${location.search}`;
    if (prevLocationRef.current !== nextLocation) {
      prevLocationRef.current = nextLocation;
      if (isOpen) {
        onClose();
      }
    }
  }, [location.pathname, location.search, isOpen, onClose]);

  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DrawerContent
        side={isRTL ? 'right' : 'left'}
        className="w-full max-w-[380px] sm:max-w-sm h-[100dvh] flex flex-col select-none border-e border-border-subtle outline-none bg-canvas text-text-primary"
      >
        <DrawerTitle className="sr-only">{ui.openMenu}</DrawerTitle>

        {/* 1. Drawer Header */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-border-subtle bg-canvas sticky top-0 z-20 shrink-0">
          <Link
            to="/"
            onClick={onClose}
            className="inline-flex items-center gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-cognac"
            aria-label={ui.brandHome}
          >
            <img
              src={logoDarkUrl}
              alt="Reven Leather"
              width={160}
              height={208}
              className="h-9 w-auto object-contain"
            />
            <span className="font-serif text-lg tracking-[-0.01em] text-text-primary">
              Reven Leather
            </span>
          </Link>

          <DrawerClose asChild>
            <button
              type="button"
              aria-label={ui.closeMenu}
              className="w-11 h-11 -me-2 rounded-none flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-surface-elevated transition-colors duration-150 cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-accent-cognac"
            >
              <X className="w-5 h-5" />
            </button>
          </DrawerClose>
        </div>

        {/* 2. Scrollable Editorial Body */}
        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-7">
          {/* Shop by Category */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-sans uppercase tracking-[0.18em] font-semibold text-accent-cognac">
                {t.nav.collections}
              </span>
              <Link
                to="/collections/all"
                onClick={onClose}
                className="inline-flex items-center min-h-8 text-xs font-sans uppercase tracking-[0.14em] font-medium text-text-secondary hover:text-accent-cognac transition-colors"
              >
                {currentLanguage === 'ID'
                  ? 'Lihat Semua'
                  : currentLanguage === 'AR'
                    ? 'عرض الكل'
                    : 'View All'}
              </Link>
            </div>

            <nav
              aria-label={t.nav.collections}
              className="flex flex-col divide-y divide-border-subtle border-y border-border-subtle"
            >
              <Link
                to="/collections/all"
                onClick={onClose}
                className="group flex items-center justify-between py-3 text-text-primary hover:text-accent-cognac transition-colors"
              >
                <span className="text-lg font-serif font-medium tracking-[-0.01em]">
                  {t.nav.archive}
                </span>
                <ArrowRight className="w-4 h-4 text-accent-cognac rtl:-scale-x-100" />
              </Link>

              <Link
                to="/collections/name-engraving"
                onClick={onClose}
                className="group flex items-center justify-between py-3 text-text-primary hover:text-accent-cognac transition-colors"
              >
                <span className="text-lg font-serif font-medium tracking-[-0.01em]">
                  {t.nav.laserService}
                </span>
                <span className="text-xs font-sans uppercase tracking-[0.14em] px-2 py-0.5 bg-surface-elevated text-accent-cognac font-medium border border-border-subtle">
                  {ui.bespoke}
                </span>
              </Link>

              {localizedCollections.map((col) => (
                <Link
                  key={col.handle}
                  to={`/collections/${col.handle}`}
                  onClick={onClose}
                  className="group flex items-center justify-between py-3 text-text-primary hover:text-accent-cognac transition-colors"
                >
                  <span className="text-lg font-serif font-normal tracking-[-0.01em]">
                    {col.title}
                  </span>
                  <ArrowRight className="w-4 h-4 text-text-muted group-hover:text-accent-cognac transition-colors rtl:-scale-x-100" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Atelier & Heritage */}
          <div className="space-y-2.5">
            <span className="text-xs font-sans uppercase tracking-[0.18em] font-semibold text-accent-cognac block">
              {t.footer.atelierServices}
            </span>
            <div className="flex flex-col divide-y divide-border-subtle/70">
              {[
                {to: '/pages/materials-craftsmanship', label: t.nav.craftsmanship},
                {to: '/pages/our-heritage', label: t.nav.heritage},
                {to: '/pages/leather-care', label: t.nav.leatherCare},
                {to: '/pages/warranty', label: t.nav.warranty},
                {to: '/pages/contact-us', label: t.nav.contact},
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  className="py-2.5 min-h-10 flex items-center justify-between text-sm font-sans text-text-secondary hover:text-text-primary transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-text-muted rtl:-scale-x-100" />
                </Link>
              ))}
            </div>
          </div>

          {/* Atelier Hallmark Line */}
          <div className="pt-2 flex items-center gap-2.5 text-xs text-text-muted">
            <ShieldCheck className="w-4 h-4 shrink-0 text-accent-cognac" />
            <span>{t.accordions.warrantyTitle}</span>
          </div>
        </div>

        {/* 3. Sticky Utility Footer: Market Switcher + Customer Account (Always Above the Fold) */}
        <div className="sticky bottom-0 inset-x-0 px-5 py-3.5 pb-[calc(0.875rem+env(safe-area-inset-bottom,0px))] border-t border-border-subtle bg-surface z-20 shrink-0 space-y-2.5">
          <div className="flex items-center justify-between min-h-9">
            <span className="text-xs font-sans uppercase tracking-[0.14em] text-text-muted font-medium">
              {ui.market}
            </span>
            <CountrySelector
              currentCountry={country}
              currentLanguage={currentLanguage}
              isDark={false}
            />
          </div>

          <a
            href={ACCOUNT_URL}
            onClick={onClose}
            className="pt-2.5 border-t border-border-subtle min-h-10 flex items-center justify-between gap-3 text-text-primary hover:text-accent-cognac transition-colors group"
          >
            <span className="inline-flex items-center gap-2.5 text-xs font-sans uppercase tracking-[0.14em] font-semibold whitespace-nowrap">
              <User className="w-4 h-4 text-accent-cognac shrink-0" />
              <span>{ui.account}</span>
            </span>
            <ArrowRight className="w-4 h-4 text-text-muted group-hover:text-accent-cognac transition-colors shrink-0 rtl:-scale-x-100" />
          </a>
        </div>
      </DrawerContent>
    </Drawer>
  );
};
