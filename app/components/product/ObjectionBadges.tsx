import React from 'react';
import {ShieldCheck, Award, Truck, Gift} from 'lucide-react';
import {useRouteLoaderData} from 'react-router';
import {formatMoney} from '~/lib/currency';
import {useMilestoneThresholds} from '~/components/cart/CartMilestoneBar';
import {getTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';

interface ObjectionBadgesProps {
  currencyCode?: string;
  language?: LanguageCode;
}

export function ObjectionBadges({currencyCode, language = 'EN'}: ObjectionBadgesProps = {}) {
  const rootData = useRouteLoaderData('root') as {
    locale?: {
      language?: LanguageCode;
    };
    localization?: {
      country?: {
        currency?: {
          isoCode?: string;
        };
      };
    } | null;
  } | undefined;

  const currentLanguage = language || rootData?.locale?.language || 'EN';
  const t = getTranslations(currentLanguage);

  const resolvedCurrency =
    currencyCode ||
    rootData?.localization?.country?.currency?.isoCode ||
    'USD';
  const shippingThreshold = useMilestoneThresholds(resolvedCurrency).tier2Shipping;
  const formattedThreshold = formatMoney(shippingThreshold, resolvedCurrency);

  const shippingText =
    currentLanguage === 'ID'
      ? `Gratis Ongkir Di Atas ${formattedThreshold}`
      : currentLanguage === 'AR'
        ? `شحن مجاني فوق ${formattedThreshold}`
        : `Free Shipping Over ${formattedThreshold}`;

  const giftText =
    currentLanguage === 'ID'
      ? 'Gratis Box Eksklusif'
      : currentLanguage === 'AR'
        ? 'صندوق إهداء فاخر مجاناً'
        : 'Complimentary Hardbox';

  return (
    <div className="py-3 my-3.5 grid grid-cols-2 gap-x-5 gap-y-3.5 text-xs text-text-secondary select-none">
      {/* 1. Genuine Leather */}
      <div className="flex items-center gap-2">
        <Award className="w-4 h-4 text-accent-cognac shrink-0" />
        <span className="font-medium text-text-primary text-[11px] font-mono uppercase tracking-wider">
          {t.product.leatherBadge}
        </span>
      </div>

      {/* 2. Warranty */}
      <div className="flex items-center gap-2">
        <ShieldCheck className="w-4 h-4 text-accent-cognac shrink-0" />
        <span className="font-medium text-text-primary text-[11px] font-mono uppercase tracking-wider">
          {t.product.warrantyBadge}
        </span>
      </div>

      {/* 3. Free Exclusive Gift */}
      <div className="flex items-center gap-2">
        <Gift className="w-4 h-4 text-accent-cognac shrink-0" />
        <span className="font-medium text-text-primary text-[11px] font-mono uppercase tracking-wider">
          {giftText}
        </span>
      </div>

      {/* 4. Shipping */}
      <div className="flex items-center gap-2">
        <Truck className="w-4 h-4 text-accent-cognac shrink-0" />
        <span className="font-medium text-text-primary text-[11px] font-mono uppercase tracking-wider">
          {shippingText}
        </span>
      </div>
    </div>
  );
}
