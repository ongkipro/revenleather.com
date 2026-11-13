import React, {useEffect} from 'react';
import {useLocation, useRouteLoaderData} from 'react-router';
import {Link} from '~/components/ui/LocaleLink';
import {X, ArrowRight, ShieldCheck, User} from 'lucide-react';
import {ACCOUNT_URL} from '~/lib/domain';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import {Drawer, DrawerContent} from '~/components/ui/Drawer';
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
  const t = getTranslations(currentLanguage);
  const ui = useUi();
  const localizedCollections = ((rootData?.collections || []) as Array<{
    handle: string;
    title: string;
  }>).filter((c) => c.handle !== 'gratis-grafir');

  useEffect(() => {
    if (isOpen) {
      onClose();
    }
  }, [location.pathname, location.search]);

  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DrawerContent
        side="full"
        className="w-full h-[100dvh] flex flex-col select-none border-none outline-none bg-canvas text-text-primary"
      >
        <DialogPrimitive.Title className="sr-only">{ui.openMenu}</DialogPrimitive.Title>

        {/* 1. Header */}
        <div className="relative flex items-center justify-between px-5 h-16 border-b border-border-subtle bg-canvas sticky top-0 z-20 shrink-0 select-none">
          <div className="w-11 h-11" aria-hidden="true" />

          <Link
            to="/"
            onClick={onClose}
            className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center cursor-pointer"
            aria-label={ui.brandHome}
          >
            <img
              src={logoDarkUrl}
              alt="Reven Leather"
              width={160}
              height={208}
              className="h-11 w-auto object-contain"
            />
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label={ui.closeMenu}
            className="w-11 h-11 rounded-none flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-surface-elevated transition-colors duration-150 cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-accent-cognac"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2. Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-7 space-y-9">
          {/* Shop by Category */}
          <div className="animate-mobile-reveal delay-50">
            <div className="flex items-center justify-between mb-4">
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

            <nav aria-label={t.nav.collections} className="flex flex-col divide-y divide-border-subtle border-y border-border-subtle">
              <Link
                to="/collections/all"
                onClick={onClose}
                className="group flex items-center justify-between py-3.5 text-text-primary hover:text-accent-cognac transition-colors"
              >
                <span className="text-xl font-serif font-medium tracking-[-0.01em]">
                  {t.nav.archive}
                </span>
                <ArrowRight className="w-4 h-4 text-accent-cognac rtl:-scale-x-100" />
              </Link>

              <Link
                to="/collections/gratis-grafir"
                onClick={onClose}
                className="group flex items-center justify-between py-3.5 text-text-primary hover:text-accent-cognac transition-colors"
              >
                <span className="text-xl font-serif font-medium tracking-[-0.01em]">
                  {t.nav.laserService}
                </span>
                <span className="text-xs font-sans uppercase tracking-[0.14em] px-2.5 py-1 bg-accent-cognac/10 text-accent-cognac font-medium">
                  {ui.bespoke}
                </span>
              </Link>

              {localizedCollections.map((col) => (
                <Link
                  key={col.handle}
                  to={`/collections/${col.handle}`}
                  onClick={onClose}
                  className="group flex items-center justify-between py-3.5 text-text-primary hover:text-accent-cognac transition-colors"
                >
                  <span className="text-xl font-serif font-normal tracking-[-0.01em]">
                    {col.title}
                  </span>
                  <ArrowRight className="w-4 h-4 text-text-muted group-hover:text-accent-cognac transition-colors rtl:-scale-x-100" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Atelier & Care */}
          <div className="space-y-3 animate-mobile-reveal delay-150">
            <span className="text-xs font-sans uppercase tracking-[0.18em] font-semibold text-accent-cognac block">
              {t.footer.atelierServices}
            </span>
            <div className="grid grid-cols-1 gap-1">
              <Link
                to="/pages/our-heritage"
                onClick={onClose}
                className="py-2 text-base font-sans text-text-secondary hover:text-text-primary transition-colors"
              >
                {t.nav.heritage}
              </Link>
              <Link
                to="/pages/materials-craftsmanship"
                onClick={onClose}
                className="py-2 text-base font-sans text-text-secondary hover:text-text-primary transition-colors"
              >
                {t.nav.craftsmanship}
              </Link>
              <Link
                to="/pages/leather-care"
                onClick={onClose}
                className="py-2 text-base font-sans text-text-secondary hover:text-text-primary transition-colors"
              >
                {t.nav.leatherCare}
              </Link>
              <Link
                to="/pages/warranty"
                onClick={onClose}
                className="py-2 text-base font-sans text-text-secondary hover:text-text-primary transition-colors"
              >
                {t.nav.warranty}
              </Link>
              <Link
                to="/pages/contact-us"
                onClick={onClose}
                className="py-2 text-base font-sans text-text-secondary hover:text-text-primary transition-colors"
              >
                {t.nav.contact}
              </Link>
            </div>
          </div>

          {/* Atelier Hallmark Guarantee */}
          <div className="pt-4 border-t border-border-subtle animate-mobile-reveal delay-200">
            <div className="flex items-start gap-3.5">
              <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5 text-accent-cognac" />
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-text-primary">
                  {t.accordions.warrantyTitle}
                </h4>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {t.accordions.defaultWarrantyText}
                </p>
              </div>
            </div>
          </div>

          {/* Shipping Destination & Currency Selector */}
          <div className="pt-4 pb-2 border-t border-border-subtle animate-mobile-reveal delay-250 flex items-center justify-between">
            <span className="text-xs font-sans uppercase tracking-[0.14em] text-text-muted font-medium">
              {ui.market}
            </span>
            <CountrySelector
              currentCountry={country}
              currentLanguage={currentLanguage}
              isDark={false}
            />
          </div>
        </div>

        {/* 3. Sticky Bottom: Customer Account Touchpoint */}
        <div className="sticky bottom-0 left-0 right-0 px-5 py-4 border-t border-border-subtle bg-canvas z-20 shrink-0">
          <a
            href={ACCOUNT_URL}
            onClick={onClose}
            className="flex items-center justify-between p-3.5 rounded-none border border-border-subtle bg-surface hover:border-accent-cognac/50 transition-colors duration-150 group select-none"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-none flex items-center justify-center shrink-0 bg-[#1C1917] text-white">
                <User className="w-4 h-4" />
              </div>
              <div className="min-w-0 text-start">
                <span className="text-xs font-semibold tracking-wide text-text-primary block">
                  {ui.account}
                </span>
                <span className="text-xs truncate mt-0.5 block text-text-secondary">
                  {ui.accountCta}
                </span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-text-muted group-hover:text-accent-cognac transition-colors shrink-0 ms-2 rtl:-scale-x-100" />
          </a>
        </div>
      </DrawerContent>
    </Drawer>
  );
};
