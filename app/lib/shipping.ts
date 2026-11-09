export interface MilestoneThresholds {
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
  const code = currencyCode.toUpperCase();
  if (code === 'IDR') return {tier2Shipping: 1300000};
  if (code === 'USD') return {tier2Shipping: 85};
  const rate = usdRate > 0 ? usdRate : 1;
  // Round up to a whole unit so the storefront never promises free shipping below the
  // amount checkout converts to.
  return {tier2Shipping: Math.ceil(85 * rate)};
}
