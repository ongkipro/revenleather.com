import {Gift, Truck, CheckCircle2} from 'lucide-react';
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
    <div
      className={`p-3.5 sm:p-4 rounded-2xl border mb-4 transition-colors ${
        isDark
          ? 'bg-white/[0.05] border-white/10 text-white'
          : 'bg-surface-elevated border-border-subtle text-neutral-900'
      }`}
    >
      {/* Dynamic Motivational Headline */}
      <div className="flex items-center gap-2 mb-2 text-xs">
        {isTier2Unlocked ? (
          <div className={`flex items-center gap-1.5 font-semibold ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>
            <CheckCircle2 className={`w-4 h-4 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`} />
            <span>Selamat! Anda Mendapatkan Free Gift & Gratis Ongkir!</span>
          </div>
        ) : isTier1Unlocked ? (
          <div className={`flex items-center gap-1.5 font-medium ${isDark ? 'text-neutral-200' : 'text-text-primary'}`}>
            <CheckCircle2 className={`w-4 h-4 shrink-0 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`} />
            <span>
              Free Gift didapat! Tambah{' '}
              <strong className={isDark ? 'text-[#E5BA82]' : 'text-accent-cognac'}>
                {formatIDR(TIER_2_FREE_SHIPPING - subtotal)}
              </strong>{' '}
              lagi untuk <strong>Gratis Ongkir</strong>.
            </span>
          </div>
        ) : (
          <div className={`flex items-center gap-1.5 font-medium ${isDark ? 'text-neutral-300' : 'text-text-secondary'}`}>
            <Gift className={`w-4 h-4 shrink-0 ${isDark ? 'text-[#C29B4A]' : 'text-accent-cognac'}`} />
            <span>
              Belanja{' '}
              <strong className={isDark ? 'text-[#E5BA82]' : 'text-accent-cognac'}>
                {formatIDR(TIER_1_FREE_GIFT - subtotal)}
              </strong>{' '}
              lagi untuk dapatkan <strong>FREE GIFT KULIT</strong>!
            </span>
          </div>
        )}
      </div>

      {/* Progress Track */}
      <div className={`relative h-2 w-full rounded-full overflow-hidden mb-3 ${isDark ? 'bg-white/10' : 'bg-border-subtle'}`}>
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
              ? isDark
                ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300 font-medium'
                : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-800 font-medium'
              : isDark
                ? 'bg-white/[0.04] border-white/10 text-neutral-400'
                : 'bg-surface border-border-subtle text-text-tertiary'
          }`}
        >
          <Gift
            className={`w-3.5 h-3.5 ${
              isTier1Unlocked ? (isDark ? 'text-emerald-400' : 'text-emerald-600') : (isDark ? 'text-neutral-500' : 'text-text-tertiary')
            }`}
          />
          <span className="truncate">Free Gift (Rp 500rb)</span>
          {isTier1Unlocked && (
            <CheckCircle2 className={`w-3 h-3 ml-auto shrink-0 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`} />
          )}
        </div>

        {/* Tier 2 Badge */}
        <div
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition-all ${
            isTier2Unlocked
              ? isDark
                ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300 font-medium'
                : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-800 font-medium'
              : isDark
                ? 'bg-white/[0.04] border-white/10 text-neutral-400'
                : 'bg-surface border-border-subtle text-text-tertiary'
          }`}
        >
          <Truck
            className={`w-3.5 h-3.5 ${
              isTier2Unlocked ? (isDark ? 'text-emerald-400' : 'text-emerald-600') : (isDark ? 'text-neutral-500' : 'text-text-tertiary')
            }`}
          />
          <span className="truncate">Gratis Ongkir (Rp 750rb)</span>
          {isTier2Unlocked && (
            <CheckCircle2 className={`w-3 h-3 ml-auto shrink-0 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`} />
          )}
        </div>
      </div>
    </div>
  );
}
