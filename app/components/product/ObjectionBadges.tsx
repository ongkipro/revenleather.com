import React from 'react';
import {ShieldCheck, Award, Truck, Gift} from 'lucide-react';
import {useRouteLoaderData} from 'react-router';
import {formatMoney} from '~/lib/currency';
import {useMilestoneThresholds} from '~/components/cart/CartMilestoneBar';
import {getTranslations, fill} from '~/lib/translations';
import {useUi} from '~/lib/ui-strings';
import type {LanguageCode} from '~/lib/i18n';

interface ObjectionBadgesProps {
  currencyCode?: string;
  language?: LanguageCode;
  /** Product metafield `reven.free_gift` (mirrors the gift promised on reven.id). */
  freeGift?: string | null;
}

export const GIFT_KEYS = {
  leather_gift: 'giftLeather',
  stnk_wallet: 'giftStnk',
  card_holder: 'giftCardHolder',
  keychain: 'giftKeychain',
} as const;

export function ObjectionBadges({currencyCode, language = 'EN', freeGift}: ObjectionBadgesProps = {}) {
  const ui = useUi();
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

  const shippingText = fill(ui.trustShippingTitle, {amount: formattedThreshold});
  const giftKey = freeGift ? GIFT_KEYS[freeGift as keyof typeof GIFT_KEYS] : undefined;
  const giftText = giftKey ? ui[giftKey] : ui.giftBox;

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
