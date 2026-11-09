import React from 'react';
import {useRouteLoaderData} from 'react-router';
import {Check} from 'lucide-react';
import {formatMoney} from '~/lib/currency';
import {useStorefrontTranslations, fill} from '~/lib/translations';

export interface MilestoneThresholds {
  tier1Gift: number;
  tier2Shipping: number;
}

/**
 * Mirrors the Shopify market shipping rules (`freeDeliveryMinimumValue`, PRICING.md):
 * Indonesia frees shipping at Rp 1.300.000, every other market at USD 85 in the
 * market's base currency. Non-USD presentment currencies are converted with the
 * market's own rate (`usdRate` = local price / USD price of the same variant), so the
 * bar unlocks at the same cart value as checkout.
 */
export function getMilestoneThresholds(
  currencyCode: string = 'USD',
  usdRate: number = 1,
): MilestoneThresholds {
  if (currencyCode.toUpperCase() === 'IDR') return {tier1Gift: 750000, tier2Shipping: 1300000};
  const rate = usdRate > 0 ? usdRate : 1;
  // Round up to a whole unit so the storefront never promises free shipping below the
  // amount checkout converts to.
  return {tier1Gift: Math.ceil(50 * rate), tier2Shipping: Math.ceil(85 * rate)};
}

/** Thresholds for the active market, using the root loader's `usdRate`. */
export function useMilestoneThresholds(currencyCode: string = 'USD'): MilestoneThresholds {
  const root = useRouteLoaderData('root') as {usdRate?: number} | undefined;
  return getMilestoneThresholds(currencyCode, root?.usdRate ?? 1);
}

interface CartMilestoneBarProps {
  subtotal: number;
  currencyCode?: string;
  isDark?: boolean;
}

export function CartMilestoneBar({
  subtotal,
  currencyCode = 'USD',
  isDark = false,
}: CartMilestoneBarProps) {
  const t = useStorefrontTranslations().cart;
  const thresholds = useMilestoneThresholds(currencyCode);
  const isTier1Unlocked = subtotal >= thresholds.tier1Gift;
  const isTier2Unlocked = subtotal >= thresholds.tier2Shipping;

  // Percentage toward Tier 2 (Free Worldwide Shipping)
  const progressPercent = Math.min(
    100,
    Math.max(0, (subtotal / thresholds.tier2Shipping) * 100),
  );

  return (
    <div className="py-2.5 mb-4 select-none">
      {/* Dynamic Headline Row */}
      <div className="flex items-center justify-between text-xs font-mono mb-2">
        <div className="flex items-center gap-1.5 min-w-0 pr-2">
          {isTier2Unlocked ? (
            <span className={`truncate ${isDark ? 'text-[#E5BA82]' : 'text-neutral-900'} font-medium`}>
              {t.milestoneAllUnlocked}
            </span>
          ) : isTier1Unlocked ? (
            <span className="truncate">
              <span className={isDark ? 'text-[#E5BA82] font-medium' : 'text-neutral-900 font-medium'}>
                {t.milestoneGiftUnlocked}
              </span>
              <span className={isDark ? 'text-neutral-400' : 'text-neutral-500'}>
                {' '}• {fill(t.milestoneAddForShipping, {amount: formatMoney(thresholds.tier2Shipping - subtotal, currencyCode)})}
              </span>
            </span>
          ) : (
            <span className={isDark ? 'text-neutral-400' : 'text-neutral-600'}>
              {fill(t.milestoneAddForGift, {amount: formatMoney(thresholds.tier1Gift - subtotal, currencyCode)})}
            </span>
          )}
        </div>

        <span className={`text-[11px] font-mono shrink-0 ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
          {Math.round(progressPercent)}%
        </span>
      </div>

      {/* Slender Hairline Progress Track */}
      <div className={`relative h-1 w-full rounded-none overflow-hidden ${isDark ? 'bg-white/10' : 'bg-neutral-200/80'}`}>
        <div
          className="h-full bg-[#C29B4A] transition-all duration-500 rounded-none"
          style={{width: `${progressPercent}%`}}
        />
      </div>

      {/* Understated Milestone Indicators */}
      <div className="flex items-center justify-between text-[11px] font-mono mt-2">
        {/* Tier 1 */}
        <div
          className={`flex items-center gap-1.5 ${
            isTier1Unlocked
              ? isDark
                ? 'text-[#E5BA82]'
                : 'text-neutral-900 font-medium'
              : isDark
                ? 'text-neutral-500'
                : 'text-neutral-400'
          }`}
        >
          {isTier1Unlocked ? (
            <Check className="w-3 h-3 text-[#C29B4A] stroke-[2.5]" />
          ) : (
            <span className={`w-1.5 h-1.5 rotate-45 ${isDark ? 'bg-white/20' : 'bg-neutral-300'}`} />
          )}
          <span>{t.milestoneGift} (≥ {formatMoney(thresholds.tier1Gift, currencyCode)})</span>
        </div>

        {/* Tier 2 */}
        <div
          className={`flex items-center gap-1.5 ${
            isTier2Unlocked
              ? isDark
                ? 'text-[#E5BA82]'
                : 'text-neutral-900 font-medium'
              : isDark
                ? 'text-neutral-500'
                : 'text-neutral-400'
          }`}
        >
          {isTier2Unlocked ? (
            <Check className="w-3 h-3 text-[#C29B4A] stroke-[2.5]" />
          ) : (
            <span className={`w-1.5 h-1.5 rotate-45 ${isDark ? 'bg-white/20' : 'bg-neutral-300'}`} />
          )}
          <span>{t.milestoneShipping} (≥ {formatMoney(thresholds.tier2Shipping, currencyCode)})</span>
        </div>
      </div>
    </div>
  );
}
