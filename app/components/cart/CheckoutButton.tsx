import React from 'react';
import {ArrowRight, ShieldCheck, Lock} from 'lucide-react';
import {Button} from '~/components/ui/Button';
import {formatCheckoutUrl} from '~/lib/domain';

interface CheckoutButtonProps {
  checkoutUrl?: string;
  disabled?: boolean;
}

const PAYMENT_BADGES = [
  'QRIS',
  'BCA',
  'Mandiri',
  'BRI',
  'BNI',
  'Visa',
  'Mastercard',
  'COD',
];

export function CheckoutButton({
  checkoutUrl,
  disabled = false,
}: CheckoutButtonProps) {
  const handleCheckout = () => {
    const targetUrl = formatCheckoutUrl(checkoutUrl);
    if (targetUrl) {
      window.location.href = targetUrl;
    }
  };

  return (
    <div className="space-y-3 pt-3">
      {/* Primary Checkout Button */}
      <Button
        type="button"
        disabled={disabled || !checkoutUrl}
        onClick={handleCheckout}
        variant="primary"
        size="lg"
        className="w-full bg-accent-cognac hover:bg-accent-cognac/90 text-white font-semibold rounded-full shadow-lg h-13 text-sm sm:text-base flex items-center justify-center gap-2"
      >
        <Lock className="w-4 h-4" />
        <span>Lanjut ke Checkout Aman</span>
        <ArrowRight className="w-4 h-4" />
      </Button>

      {/* Security & Payment Methods */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-1.5 text-[11px] text-text-tertiary mb-2">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Enkripsi SSL 256-Bit Resmi Shopify Checkout</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {PAYMENT_BADGES.map((badge) => (
            <span
              key={badge}
              className="px-2 py-0.5 rounded border border-border-subtle bg-surface-elevated text-[10px] font-semibold text-text-secondary"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
