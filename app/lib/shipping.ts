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

/**
 * Flat shipping rate per market (PRICING.md): Rp 20.000 for Indonesia, USD 1.99
 * elsewhere, free from the same minimums as the cart bar. Other presentment
 * currencies return undefined so structured data never states an unconverted rate.
 */
export function getShippingRule(currencyCode: string = 'USD') {
  const code = currencyCode.toUpperCase();
  if (code === 'IDR') return {rate: 20000, freeFrom: 1300000};
  if (code === 'USD') return {rate: 1.99, freeFrom: 85};
  return undefined;
}
