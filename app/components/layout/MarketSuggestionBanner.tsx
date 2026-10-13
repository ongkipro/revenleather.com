import {useState} from 'react';
import {useRouteLoaderData} from 'react-router';
import {X} from 'lucide-react';

type Market = 'ID' | 'AR' | 'EN';

// Copy is written in the language of the suggested market, so the visitor can read it.
const COPY: Record<Market, {text: string; go: string; stay: string; dir: 'ltr' | 'rtl'}> = {
  ID: {text: 'Berbelanja dari Indonesia? Kunjungi Reven Leather Indonesia dengan harga Rupiah.', go: 'Ke revenleather.id', stay: 'Tetap di sini', dir: 'ltr'},
  AR: {text: 'تسوق من ريفين ليزر باللغة العربية وبعملتك المحلية.', go: 'المتابعة بالعربية', stay: 'البقاء هنا', dir: 'rtl'},
  EN: {text: 'Shopping from outside Indonesia? Visit our international store in your local currency.', go: 'Go to revenleather.com', stay: 'Stay here', dir: 'ltr'},
};

/** Dismissible market suggestion (Google-recommended alternative to forced IP redirects). */
export function MarketSuggestionBanner() {
  const root = useRouteLoaderData('root') as {marketSuggestion?: {url: string; market: Market} | null} | undefined;
  const [dismissed, setDismissed] = useState(false);
  const suggestion = root?.marketSuggestion;
  if (!suggestion || dismissed) return null;
  const c = COPY[suggestion.market];

  const dismiss = () => {
    document.cookie = 'market_banner=dismissed; path=/; max-age=2592000; samesite=lax';
    setDismissed(true);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={c.text}
      dir={c.dir}
      className="fixed z-50 left-3 right-3 bottom-24 md:left-auto md:right-6 md:bottom-6 md:max-w-sm bg-[#0E0C0A] text-[#F8F5F0] border border-[#C29B4A]/40 shadow-[0_12px_40px_rgba(0,0,0,0.35)] p-4 text-sm"
    >
      <p className="leading-relaxed pe-6">{c.text}</p>
      <div className="mt-3 flex items-center gap-4">
        <a href={suggestion.url} className="bg-[#C29B4A] text-[#0E0C0A] px-3.5 py-2 font-semibold hover:bg-[#E5BA82] transition-colors">
          {c.go}
        </a>
        <button type="button" onClick={dismiss} className="text-neutral-300 hover:text-white underline underline-offset-4 cursor-pointer">
          {c.stay}
        </button>
      </div>
      <button type="button" onClick={dismiss} aria-label={c.stay} className="absolute top-3 end-3 text-neutral-400 hover:text-white cursor-pointer">
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
