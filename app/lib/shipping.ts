export interface MilestoneThresholds {
  tier2Shipping: number;
}

/**
 * Mirrors the Shopify market shipping rules (`freeDeliveryMinimumValue`, PRICING.md):
 * Indonesia frees shipping at Rp 1.300.000, every other market at USD 85 in the
 * market's base currency. Non-USD presentment currencies are converted with the
 * market's rate (`usdRate` = local price of a reference product / its USD price in the same
 * market's price list). The rate carries Shopify's price rounding, so it is an estimate;
 * the threshold is rounded up and checkout (verified 2026-11-10) already frees shipping at
 * or slightly below the converted USD 85, so the banner never promises more than checkout.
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

/** Markets priced at reven.id IDR x 2 instead of x 3 (PRICING.md, owner 2026-11-10). */
export const HALF_MARKUP_COUNTRIES = new Set(['MY', 'SG']);

/**
 * USD fixed price of a variant in the Southeast Asia price list, from its Indonesian IDR
 * price: floor(IDR x 2 / 18.000) + 0.99. Same formula as the Admin price list (PRICING.md),
 * so `local price / seaUsdPrice(idr)` estimates Shopify's MYR/SGD conversion. Keep the
 * reference product's variants at one price, and re-sync the price list after IDR changes.
 */
export function seaUsdPrice(idr: number): number {
  return Math.floor((idr * 2) / 18000) + 0.99;
}
