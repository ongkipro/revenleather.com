import React from 'react';
import {Gift, Truck, CheckCircle2, Sparkles} from 'lucide-react';
import {formatIDR} from '~/lib/currency';

interface CartMilestoneBarProps {
  subtotal: number;
}

export const TIER_1_FREE_GIFT = 500000;
export const TIER_2_FREE_SHIPPING = 750000;

export function CartMilestoneBar({subtotal}: CartMilestoneBarProps) {
  const isTier1Unlocked = subtotal >= TIER_1_FREE_GIFT;
  const isTier2Unlocked = subtotal >= TIER_2_FREE_SHIPPING;

  // Percentage toward Tier 2 (max goal)
  const progressPercent = Math.min(
    100,
    Math.max(0, (subtotal / TIER_2_FREE_SHIPPING) * 100),
  );

  return (
    <div className="bg-surface-elevated p-3.5 sm:p-4 rounded-2xl border border-border-subtle mb-4">
      {/* Dynamic Motivational Headline */}
      <div className="flex items-center gap-2 mb-2 text-xs">
        {isTier2Unlocked ? (
          <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
            <Sparkles className="w-4 h-4 text-accent-brass animate-bounce" />
            <span>Selamat! Anda Mendapatkan Free Gift & Gratis Ongkir!</span>
          </div>
        ) : isTier1Unlocked ? (
          <div className="flex items-center gap-1.5 text-text-primary font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              Free Gift didapat! Tambah{' '}
              <strong className="text-accent-cognac">
                {formatIDR(TIER_2_FREE_SHIPPING - subtotal)}
              </strong>{' '}
              lagi untuk <strong>Gratis Ongkir</strong>.
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 text-text-secondary font-medium">
            <Gift className="w-4 h-4 text-accent-cognac shrink-0" />
            <span>
              Belanja{' '}
              <strong className="text-accent-cognac">
                {formatIDR(TIER_1_FREE_GIFT - subtotal)}
              </strong>{' '}
              lagi untuk dapatkan <strong>FREE GIFT KULIT</strong>!
            </span>
          </div>
        )}
      </div>

      {/* Progress Track */}
      <div className="relative h-2 w-full bg-border-subtle rounded-full overflow-hidden mb-3">
        <div
          className="h-full bg-gradient-to-r from-accent-brass via-accent-cognac to-accent-cognac transition-all duration-500 rounded-full"
          style={{width: `${progressPercent}%`}}
        />
      </div>

      {/* Milestone Badges */}
      <div className="grid grid-cols-2 gap-2 text-[11px]">
        {/* Tier 1 Badge */}
        <div
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition-all ${
            isTier1Unlocked
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-800 font-medium'
              : 'bg-surface border-border-subtle text-text-tertiary'
          }`}
        >
          <Gift
            className={`w-3.5 h-3.5 ${
              isTier1Unlocked ? 'text-emerald-600' : 'text-text-tertiary'
            }`}
          />
          <span className="truncate">Free Gift (Rp 500rb)</span>
          {isTier1Unlocked && (
            <CheckCircle2 className="w-3 h-3 text-emerald-600 ml-auto shrink-0" />
          )}
        </div>

        {/* Tier 2 Badge */}
        <div
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition-all ${
            isTier2Unlocked
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-800 font-medium'
              : 'bg-surface border-border-subtle text-text-tertiary'
          }`}
        >
          <Truck
            className={`w-3.5 h-3.5 ${
              isTier2Unlocked ? 'text-emerald-600' : 'text-text-tertiary'
            }`}
          />
          <span className="truncate">Gratis Ongkir (Rp 750rb)</span>
          {isTier2Unlocked && (
            <CheckCircle2 className="w-3 h-3 text-emerald-600 ml-auto shrink-0" />
          )}
        </div>
      </div>
    </div>
  );
}
