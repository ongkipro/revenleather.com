import React from 'react';
import {useRouteLoaderData} from 'react-router';
import {Check} from 'lucide-react';
import {formatMoney} from '~/lib/currency';
import {useStorefrontTranslations, fill} from '~/lib/translations';

import {getMilestoneThresholds, type MilestoneThresholds} from '~/lib/shipping';

export {getMilestoneThresholds, type MilestoneThresholds};

/** Thresholds for the active market, using the root loader's `usdRate`. */
export function useMilestoneThresholds(currencyCode: string = 'USD'): MilestoneThresholds {
  const root = useRouteLoaderData('root') as {usdRate?: number} | undefined;
  return getMilestoneThresholds(currencyCode, root?.usdRate ?? 1);
}

/** Formatted free-shipping minimum for the active market (e.g. "Rp 1.300.000", "$85"). */
export function useFreeShippingLabel(): string {
  const root = useRouteLoaderData('root') as
    | {localization?: {country?: {currency?: {isoCode?: string}}} | null}
    | undefined;
  const currency = root?.localization?.country?.currency?.isoCode || 'USD';
  return formatMoney(useMilestoneThresholds(currency).tier2Shipping, currency);
}

interface CartMilestoneBarProps {
  subtotal: number;
  currencyCode?: string;
  isDark?: boolean;
}

/**
 * Free-shipping progress. The leather gift is not a cart tier: like reven.id, it is
 * packed with each eligible product (metafield `reven.free_gift`, shown on the PDP).
 */
export function CartMilestoneBar({
  subtotal,
  currencyCode = 'USD',
  isDark = false,
}: CartMilestoneBarProps) {
  const t = useStorefrontTranslations().cart;
  const {tier2Shipping} = useMilestoneThresholds(currencyCode);
  const unlocked = subtotal >= tier2Shipping;
  const progressPercent = Math.min(100, Math.max(0, (subtotal / tier2Shipping) * 100));

  return (
    <div className="py-2.5 mb-2" role="status">
      <p className={`text-xs font-mono mb-2 ${isDark ? 'text-neutral-300' : 'text-neutral-700'}`}>
        {unlocked ? (
          <span className={`inline-flex items-center gap-1.5 font-medium ${isDark ? 'text-[#E5BA82]' : 'text-neutral-900'}`}>
            <Check className="w-3.5 h-3.5 text-[#C29B4A] stroke-[2.5]" aria-hidden="true" />
            {t.freeShippingQualified}
          </span>
        ) : (
          fill(t.milestoneAddForShipping, {amount: formatMoney(tier2Shipping - subtotal, currencyCode)})
        )}
      </p>
      <div
        className={`relative h-1 w-full overflow-hidden ${isDark ? 'bg-white/10' : 'bg-neutral-200/80'}`}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progressPercent)}
        aria-label={t.milestoneShipping}
      >
        <div className="h-full bg-[#C29B4A] transition-all duration-500" style={{width: `${progressPercent}%`}} />
      </div>
    </div>
  );
}
