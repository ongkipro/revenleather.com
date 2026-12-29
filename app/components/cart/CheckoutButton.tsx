import React from 'react';
import {useRouteLoaderData} from 'react-router';
import {ArrowRight, ShieldCheck, Lock} from 'lucide-react';
import {Button} from '~/components/ui/Button';
import {formatCheckoutUrl} from '~/lib/checkout-url';
import {withCheckoutClickId} from '~/lib/analytics';
import {useStorefrontTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';

interface CheckoutButtonProps {
  checkoutUrl?: string;
  disabled?: boolean;
  /** Finishes saving a note typed just before the tap. Answers whether to go on to checkout. */
  beforeCheckout: () => Promise<boolean>;
  currencyCode?: string;
  language?: LanguageCode;
}

export function CheckoutButton({
  checkoutUrl,
  disabled = false,
  beforeCheckout,
  currencyCode,
  language,
}: CheckoutButtonProps) {
  const t = useStorefrontTranslations().cart;
  const rootData = useRouteLoaderData('root') as
    | {
        locale?: {language?: LanguageCode};
        localization?: {country?: {currency?: {isoCode?: string}}} | null;
      }
    | undefined;

  const resolvedLanguage = language || rootData?.locale?.language || 'EN';
  const resolvedCurrency =
    currencyCode ||
    rootData?.localization?.country?.currency?.isoCode ||
    'USD';

  const paymentMethods =
    resolvedCurrency === 'IDR' || resolvedLanguage === 'ID'
      ? ['QRIS', 'Virtual Account', 'Visa', 'Mastercard']
      : resolvedLanguage === 'AR'
        ? ['Visa', 'Mastercard', 'Apple Pay', 'Mada']
        : ['Visa', 'Mastercard', 'Apple Pay', 'Shop Pay'];

  const [isWaiting, setIsWaiting] = React.useState(false);
  const handleCheckout = async () => {
    setIsWaiting(true);
    const ready = await beforeCheckout();
    setIsWaiting(false);
    if (!ready) return;
    const targetUrl = withCheckoutClickId(formatCheckoutUrl(checkoutUrl), document.cookie);
    if (targetUrl) {
      window.location.href = targetUrl;
    }
  };

  return (
    <div className="space-y-3 pt-2">
      <Button
        type="button"
        disabled={disabled || !checkoutUrl}
        isLoading={isWaiting}
        onClick={handleCheckout}
        variant="primary"
        size="lg"
        className="w-full font-sans font-medium tracking-[0.12em] text-xs sm:text-sm uppercase rounded-none h-12 sm:h-13 flex items-center justify-center gap-2.5 cursor-pointer transition-colors duration-200 bg-accent-cognac hover:bg-accent-cognac-hover text-white"
      >
        <Lock className="w-4 h-4 text-[#E5BA82]" aria-hidden="true" />
        <span>{t.secureCheckout}</span>
        <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
      </Button>

      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-1.5 text-xs font-sans text-text-muted">
          <ShieldCheck
            className="w-3.5 h-3.5 text-accent-cognac shrink-0"
            aria-hidden="true"
          />
          <span>{t.sslNote}</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {paymentMethods.map((method) => (
            <span
              key={method}
              className="px-2 py-0.5 rounded-none font-sans text-xs font-medium bg-surface text-text-secondary border border-border-subtle"
            >
              {method}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
