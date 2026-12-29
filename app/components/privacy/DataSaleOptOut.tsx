import {useEffect, useState} from 'react';
import {dataSaleOptedOut, loadedPrivacyApi, OPT_OUT_KEY} from '~/lib/analytics';
import {useUi} from '~/lib/ui-strings';

type Status = 'loading' | 'unavailable' | 'ready' | 'saving' | 'done' | 'notApplicable' | 'error';

/** How long the privacy script may take before the page says that something is wrong. */
const LOAD_TIMEOUT_MS = 8000;

/**
 * "Do not sell or share" opt-out for this browser. Replaces Shopify's embedded Online Store
 * form, which needs hCaptcha and POST /dns_opt_out; neither exists on Hydrogen.
 * lazy: device-level only. Account-level opt-out by email needs the dataSaleOptOut Admin API.
 */
export function DataSaleOptOut() {
  const ui = useUi();
  const [status, setStatus] = useState<Status>('loading');

  useEffect(() => {
    const read = () => {
      const api = loadedPrivacyApi();
      if (!api) return;
      const next = dataSaleOptedOut(api) ? 'done' : api.saleOfDataRegion() ? 'ready' : 'notApplicable';
      // Keep a failed save visible; the button stays available.
      setStatus((current) => (current === 'error' && next === 'ready' ? current : next));
    };
    read();
    const events = ['shopifyCustomerPrivacyApiLoaded', 'visitorConsentCollected'];
    for (const name of events) document.addEventListener(name, read);
    const timer = setTimeout(
      () => setStatus((current) => (current === 'loading' ? 'unavailable' : current)),
      LOAD_TIMEOUT_MS,
    );
    return () => {
      clearTimeout(timer);
      for (const name of events) document.removeEventListener(name, read);
    };
  }, []);

  const optOut = () => {
    setStatus('saving');
    try {
      // Trust the stored state, not the callback: it also runs when saving failed.
      const api = (window as any).Shopify.customerPrivacy;
      api.setTrackingConsent({sale_of_data: false}, () => {
        if (api.saleOfDataAllowed()) return setStatus('error');
        setStatus('done');
        try {
          localStorage.setItem(OPT_OUT_KEY, String(Date.now()));
        } catch {
          // Storage is blocked: other open tabs follow on their next full load.
        }
      });
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="mt-8 p-6 bg-surface-warm space-y-4">
      {status === 'notApplicable' ? (
        <p className="text-base text-text-secondary leading-relaxed">{ui.optOutNotApplicable}</p>
      ) : status === 'done' ? null : (
        <>
          <p className="text-base text-text-secondary leading-relaxed">{ui.optOutBody}</p>
          <button
            type="button"
            onClick={optOut}
            disabled={status === 'loading' || status === 'saving'}
            className="inline-flex items-center justify-center min-h-12 px-8 py-3 bg-[#1A1614] hover:bg-accent-cognac text-white text-xs font-sans font-medium tracking-[0.14em] uppercase transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cognac"
          >
            {ui.optOutButton}
          </button>
        </>
      )}
      <p role="status" className="text-base font-medium text-text-primary">
        {status === 'done'
          ? ui.optOutDone
          : status === 'error'
            ? ui.optOutError
            : status === 'unavailable'
              ? ui.errorBody
              : ''}
      </p>
    </div>
  );
}
