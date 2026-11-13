import React from 'react';
import {useLocation, useRouteLoaderData} from 'react-router';
import {getCountryFlag, type LanguageCode} from '~/lib/i18n';
import {useUi} from '~/lib/ui-strings';
import {fill} from '~/lib/translations';

export interface CountrySelectorProps {
  currentCountry?: string;
  currentLanguage?: LanguageCode;
  isDark?: boolean;
}

/**
 * Read-only market badge. The market is locked to the buyer's country (Oxygen geo,
 * see getLocaleFromRequest), so the only buyer choice left is English vs Arabic on
 * revenleather.com, which Shopify Markets publishes as the /ar subfolder.
 */
export const CountrySelector: React.FC<CountrySelectorProps> = ({
  currentCountry = 'US',
  currentLanguage = 'EN',
  isDark = true,
}) => {
  const {pathname, search} = useLocation();
  const ui = useUi();
  const rootData = useRouteLoaderData('root') as
    | {localization?: {country?: {name?: string; currency?: {isoCode?: string}}}}
    | undefined;
  const currency = rootData?.localization?.country?.currency?.isoCode;
  const countryName = rootData?.localization?.country?.name || currentCountry;

  const tone = isDark ? 'text-neutral-300' : 'text-text-secondary';
  const linkTone = isDark ? 'hover:text-white' : 'hover:text-text-primary';

  const basePath = (pathname.replace(/^\/ar(?=\/|$)/, '') || '/').replace(/^\/+/, '/');
  const altLanguage =
    currentLanguage === 'ID'
      ? null
      : currentLanguage === 'AR'
        ? {href: `${basePath}${search}`, label: 'English', lang: 'en'}
        : {
            href: `${basePath === '/' ? '/ar' : `/ar${basePath}`}${search}`,
            label: 'العربية',
            lang: 'ar',
          };

  return (
    <div className={`inline-flex items-center gap-2 px-1 text-xs font-sans tracking-wide ${tone}`}>
      <span className="inline-flex items-center gap-1.5 min-h-7" title={countryName}>
        <span className="text-sm leading-none" aria-hidden="true">
          {getCountryFlag(currentCountry)}
        </span>
        <span className="font-mono font-medium tracking-wide">{currency}</span>
        <span className="sr-only">
          {fill(ui.marketSr, {country: countryName, currency: currency || ''})}
        </span>
      </span>
      {altLanguage && (
        <>
          <span aria-hidden="true" className="opacity-40">
            |
          </span>
          {/* Full document navigation: language changes re-render the market context. */}
          <a
            href={altLanguage.href}
            hrefLang={altLanguage.lang}
            lang={altLanguage.lang}
            className={`inline-flex items-center min-h-7 px-1 font-medium transition-colors ${linkTone}`}
          >
            {altLanguage.label}
          </a>
        </>
      )}
    </div>
  );
};
