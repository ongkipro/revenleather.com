import React from 'react';
import {Check} from 'lucide-react';
import {formatMoney} from '~/lib/currency';

export interface MilestoneThresholds {
  tier1Gift: number;
  tier2Shipping: number;
}

export const MILESTONE_THRESHOLDS: Record<string, MilestoneThresholds> = {
  USD: {tier1Gift: 50, tier2Shipping: 85},
  IDR: {tier1Gift: 750000, tier2Shipping: 1300000},
  GBP: {tier1Gift: 40, tier2Shipping: 65},
  EUR: {tier1Gift: 45, tier2Shipping: 75},
  AUD: {tier1Gift: 80, tier2Shipping: 130},
  CAD: {tier1Gift: 70, tier2Shipping: 115},
  SGD: {tier1Gift: 70, tier2Shipping: 115},
  MYR: {tier1Gift: 220, tier2Shipping: 380},
  JPY: {tier1Gift: 7500, tier2Shipping: 13000},
  AED: {tier1Gift: 180, tier2Shipping: 310},
  SAR: {tier1Gift: 190, tier2Shipping: 320},
  QAR: {tier1Gift: 180, tier2Shipping: 310},
  CHF: {tier1Gift: 45, tier2Shipping: 75},
  NZD: {tier1Gift: 85, tier2Shipping: 140},
};
// lazy: floating currencies still active in Markets (EGP, PKR, ILS, MAD, LBP, TZS, TJS, YER)
// fall back to the nominal USD numbers below; add explicit values that mirror the
// Shopify shipping-rate rules before promoting those markets.

export function getMilestoneThresholds(currencyCode: string = 'USD'): MilestoneThresholds {
  return (
    MILESTONE_THRESHOLDS[currencyCode.toUpperCase()] || {
      tier1Gift: 50,
      tier2Shipping: 85,
    }
  );
}

export const TIER_1_FREE_GIFT = 50;
export const TIER_2_FREE_SHIPPING = 85;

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
  const thresholds = getMilestoneThresholds(currencyCode);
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
              Free Worldwide Shipping &amp; Complimentary Gift Unlocked
            </span>
          ) : isTier1Unlocked ? (
            <span className="truncate">
              <span className={isDark ? 'text-[#E5BA82] font-medium' : 'text-neutral-900 font-medium'}>
                Complimentary Gift Unlocked
              </span>
              <span className={isDark ? 'text-neutral-400' : 'text-neutral-500'}>
                {' '}• Add {formatMoney(thresholds.tier2Shipping - subtotal, currencyCode)} for Free Shipping
              </span>
            </span>
          ) : (
            <span className={isDark ? 'text-neutral-400' : 'text-neutral-600'}>
              Add{' '}
              <span className={isDark ? 'text-[#E5BA82] font-medium' : 'text-accent-cognac font-medium'}>
                {formatMoney(thresholds.tier1Gift - subtotal, currencyCode)}
              </span>{' '}
              for Complimentary Leather Gift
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
          <span>Leather Gift (≥ {formatMoney(thresholds.tier1Gift, currencyCode)})</span>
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
          <span>Free Shipping (≥ {formatMoney(thresholds.tier2Shipping, currencyCode)})</span>
        </div>
      </div>
    </div>
  );
}
