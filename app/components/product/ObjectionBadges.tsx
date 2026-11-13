import React from 'react';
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

export function ObjectionBadges({
  currencyCode,
  language = 'EN',
  freeGift,
}: ObjectionBadgesProps = {}) {
  const ui = useUi();
  const rootData = useRouteLoaderData('root') as
    | {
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
      }
    | undefined;

  const currentLanguage = language || rootData?.locale?.language || 'EN';
  const t = getTranslations(currentLanguage);

  const resolvedCurrency =
    currencyCode ||
    rootData?.localization?.country?.currency?.isoCode ||
    'USD';
  const shippingThreshold = useMilestoneThresholds(resolvedCurrency).tier2Shipping;
  const formattedThreshold = formatMoney(shippingThreshold, resolvedCurrency);

  const shippingText = fill(ui.trustShippingTitle, {amount: formattedThreshold});
  const giftKey = freeGift
    ? GIFT_KEYS[freeGift as keyof typeof GIFT_KEYS]
    : undefined;
  const giftText = giftKey ? ui[giftKey] : ui.giftBox;

  const items = [
    t.product.leatherBadge,
    t.product.warrantyBadge,
    giftText,
    shippingText,
  ];

  return (
    <div className="py-3.5 my-3 border-y border-border-subtle grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5 text-xs text-text-secondary select-none">
      {items.map((label) => (
        <div key={label} className="flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rotate-45 bg-accent-cognac shrink-0 mt-1.5"
          />
          <span className="font-sans font-medium text-text-primary text-xs leading-snug">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
