import React from 'react';
import {Check} from 'lucide-react';
import {formatMoney} from '~/lib/currency';

interface CartMilestoneBarProps {
  subtotal: number;
  isDark?: boolean;
}

export const TIER_1_FREE_GIFT = 50;
export const TIER_2_FREE_SHIPPING = 85;

export function CartMilestoneBar({subtotal, isDark = false}: CartMilestoneBarProps) {
  const isTier1Unlocked = subtotal >= TIER_1_FREE_GIFT;
  const isTier2Unlocked = subtotal >= TIER_2_FREE_SHIPPING;

  // Percentage toward Tier 2 (Free Worldwide Shipping)
  const progressPercent = Math.min(
    100,
    Math.max(0, (subtotal / TIER_2_FREE_SHIPPING) * 100),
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
                {' '}• Add {formatMoney(TIER_2_FREE_SHIPPING - subtotal, 'USD')} for Free Shipping
              </span>
            </span>
          ) : (
            <span className={isDark ? 'text-neutral-400' : 'text-neutral-600'}>
              Add{' '}
              <span className={isDark ? 'text-[#E5BA82] font-medium' : 'text-accent-cognac font-medium'}>
                {formatMoney(TIER_1_FREE_GIFT - subtotal, 'USD')}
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
          <span>Leather Gift (≥ $50)</span>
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
          <span>Free Shipping (≥ $85)</span>
        </div>
      </div>
    </div>
  );
}
