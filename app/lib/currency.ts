/**
 * Format currency amount into Indonesian Rupiah (IDR).
 * Example: 510100 -> "Rp 510.100"
 */
export function formatIDR(amount: number | string | null | undefined): string {
  if (amount == null || amount === '') return 'Rp 0';
  const numericAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (isNaN(numericAmount)) return 'Rp 0';

  // Format using standard id-ID locale without trailing fractional decimals
  const formatted = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(numericAmount);

  // Normalize non-breaking spaces
  return formatted.replace(/\s+/g, ' ');
}

/**
 * Calculate discount percentage between current price and compareAtPrice.
 * Example: price 510100, compareAt 660100 -> -23%
 */
export function calculateDiscount(
  price: number | string,
  compareAtPrice: number | string | null | undefined,
): number | null {
  if (!compareAtPrice) return null;
  const p = typeof price === 'string' ? parseFloat(price) : price;
  const cp = typeof compareAtPrice === 'string' ? parseFloat(compareAtPrice) : compareAtPrice;
  if (isNaN(p) || isNaN(cp) || cp <= p) return null;

  return Math.round(((cp - p) / cp) * 100);
}
