import React from 'react';
import {Check} from 'lucide-react';
import {formatIDR} from '~/lib/currency';

interface CartMilestoneBarProps {
  subtotal: number;
  isDark?: boolean;
}

export const TIER_1_FREE_GIFT = 500000;
export const TIER_2_FREE_SHIPPING = 750000;

export function CartMilestoneBar({subtotal, isDark = false}: CartMilestoneBarProps) {
  const isTier1Unlocked = subtotal >= TIER_1_FREE_GIFT;
  const isTier2Unlocked = subtotal >= TIER_2_FREE_SHIPPING;

  // Percentage toward Tier 2 (max goal)
  const progressPercent = Math.min(
    100,
    Math.max(0, (subtotal / TIER_2_FREE_SHIPPING) * 100),
  );

  return (
    <div className="py-2.5 mb-4 select-none">
      {/* Dynamic Headline Row: Status on left, Percentage on right */}
      <div className="flex items-center justify-between text-xs font-mono mb-2">
        <div className="flex items-center gap-1.5 min-w-0 pr-2">
          {isTier2Unlocked ? (
            <span className={`truncate ${isDark ? 'text-[#E5BA82]' : 'text-neutral-900'} font-medium`}>
              Bebas Biaya Kirim &amp; Hadiah Kriya Aktif
            </span>
          ) : isTier1Unlocked ? (
            <span className="truncate">
              <span className={isDark ? 'text-[#E5BA82] font-medium' : 'text-neutral-900 font-medium'}>
                Hadiah Kriya Aktif
              </span>
              <span className={isDark ? 'text-neutral-400' : 'text-neutral-500'}>
                {' '}• Tambah {formatIDR(TIER_2_FREE_SHIPPING - subtotal)} untuk Bebas Ongkir
              </span>
            </span>
          ) : (
            <span className={isDark ? 'text-neutral-400' : 'text-neutral-600'}>
              Tambah{' '}
              <span className={isDark ? 'text-[#E5BA82] font-medium' : 'text-accent-cognac font-medium'}>
                {formatIDR(TIER_1_FREE_GIFT - subtotal)}
              </span>{' '}
              untuk Hadiah Kriya Kulit
            </span>
          )}
        </div>

        <span className={`text-[11px] font-mono shrink-0 ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
          {Math.round(progressPercent)}%
        </span>
      </div>

      {/* Slender Hairline Progress Track (Flat, No AI Slop) */}
      <div className={`relative h-1 w-full rounded-full overflow-hidden ${isDark ? 'bg-white/10' : 'bg-neutral-200/80'}`}>
        <div
          className="h-full bg-[#C29B4A] transition-all duration-500 rounded-full"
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
            <span className={`w-1.5 h-1.5 rounded-full ${isDark ? 'bg-white/20' : 'bg-neutral-300'}`} />
          )}
          <span>Hadiah Kriya (≥ Rp 500rb)</span>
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
            <span className={`w-1.5 h-1.5 rounded-full ${isDark ? 'bg-white/20' : 'bg-neutral-300'}`} />
          )}
          <span>Gratis Ongkir (≥ Rp 750rb)</span>
        </div>
      </div>
    </div>
  );
}
