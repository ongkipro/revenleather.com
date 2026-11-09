import React from 'react';
import {ArrowRight, ShieldCheck, Lock} from 'lucide-react';
import {Button} from '~/components/ui/Button';
import {formatCheckoutUrl} from '~/lib/domain';
import {useStorefrontTranslations, fill} from '~/lib/translations';

interface CheckoutButtonProps {
  checkoutUrl?: string;
  disabled?: boolean;
  isDark?: boolean;
}

const PAYMENT_BADGES = [
  'Visa',
  'Mastercard',
  'AMEX',
  'Apple Pay',
  'Google Pay',
  'Shop Pay',
];

export function CheckoutButton({
  checkoutUrl,
  disabled = false,
  isDark = false,
}: CheckoutButtonProps) {
  const t = useStorefrontTranslations().cart;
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
        className={`w-full font-mono tracking-[0.2em] text-xs sm:text-sm uppercase rounded-none shadow-xs h-13 flex items-center justify-center gap-2.5 cursor-pointer transition-all duration-300 active:scale-[0.98] ${
          isDark
            ? 'bg-[#C29B4A] hover:bg-[#D4AC5B] text-[#0E0C0A]'
            : 'bg-[#8F4820] hover:bg-[#783915] text-white'
        }`}
      >
        <Lock className="w-4 h-4 text-[#C29B4A]" />
        <span>{t.secureCheckout}</span>
        <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
      </Button>

      {/* Security & Payment Methods */}
      <div className="text-center">
        <div
          className={`flex items-center justify-center gap-1.5 text-[11px] font-mono mb-2 ${
            isDark ? 'text-neutral-400' : 'text-text-tertiary'
          }`}
        >
          <ShieldCheck
            className={`w-3.5 h-3.5 ${
              isDark ? 'text-emerald-400' : 'text-[#C29B4A]'
            }`}
          />
          <span>{t.sslNote}</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {PAYMENT_BADGES.map((badge) => (
            <span
              key={badge}
              className={`px-2 py-0.5 rounded-none font-mono text-[9px] uppercase tracking-wider ${
                isDark
                  ? 'bg-white/5 text-neutral-300'
                  : 'bg-black/[0.04] text-text-secondary'
              }`}
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
