/**
 * Currency Formatting Utility for Reven Leather Storefront
 * Defaults to USD ($) for international global commerce, with dynamic multi-currency support.
 */

/**
 * Format currency amount with currency code (defaults to USD).
 * Example: 45 -> "$45", 45.5 -> "$45.50", "122.00" -> "$122"
 */
export function formatMoney(
  amount: number | string | null | undefined,
  currencyCode: string = 'USD',
  options?: {
    showDecimals?: boolean;
    minimumFractionDigits?: number;
    maximumFractionDigits?: number;
  },
): string {
  if (amount == null || amount === '') {
    return currencyCode === 'USD' ? '$0' : '0';
  }

  const numericAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (isNaN(numericAmount)) {
    return currencyCode === 'USD' ? '$0' : '0';
  }

  const hasCents = numericAmount % 1 !== 0;
  const minDecimals =
    options?.minimumFractionDigits ??
    (options?.showDecimals ? 2 : hasCents ? 2 : 0);
  const maxDecimals = options?.maximumFractionDigits ?? 2;

  try {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currencyCode || 'USD',
      minimumFractionDigits: minDecimals,
      maximumFractionDigits: maxDecimals,
    }).format(numericAmount);

    return formatted.replace(/\s+/g, ' ');
  } catch {
    // Graceful fallback
    return `$${numericAmount.toFixed(hasCents ? 2 : 0)}`;
  }
}

/**
 * Alias for formatMoney for dynamic currency usage
 */
export const formatCurrency = formatMoney;

/**
 * Backward compatibility alias for legacy call sites.
 * Automatically formats as USD for international global storefront.
 */
export function formatIDR(
  amount: number | string | null | undefined,
  currencyCode: string = 'USD',
): string {
  return formatMoney(amount, currencyCode);
}

/**
 * Calculate discount percentage between current price and compareAtPrice.
 * Example: price 45, compareAt 60 -> -25%
 */
export function calculateDiscount(
  price: number | string,
  compareAtPrice: number | string | null | undefined,
): number | null {
  if (!compareAtPrice) return null;
  const p = typeof price === 'string' ? parseFloat(price) : price;
  const cp =
    typeof compareAtPrice === 'string'
      ? parseFloat(compareAtPrice)
      : compareAtPrice;
  if (isNaN(p) || isNaN(cp) || cp <= p) return null;

  return Math.round(((cp - p) / cp) * 100);
}
