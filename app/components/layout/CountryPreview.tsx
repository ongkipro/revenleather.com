import {PREVIEW_COUNTRIES} from '~/lib/i18n';

const names = new Intl.DisplayNames(['en'], {type: 'region'});

/** Reloads the current page as another country sees it. */
function openAs(country: string) {
  const url = new URL(window.location.href);
  url.searchParams.delete('currency');
  url.searchParams.set('country', country);
  window.location.assign(url);
}

/** Shown only while `?country=XX` is active, so a preview is never mistaken for the real store. */
export function CountryPreview({country, currency}: {country: string; currency?: string}) {
  const countries = PREVIEW_COUNTRIES as readonly string[];
  return (
    <div
      dir="ltr"
      data-country-preview=""
      className="fixed bottom-24 left-3 z-40 flex items-center border border-white/25 bg-neutral-950 text-white text-xs shadow-lg"
    >
      <label className="flex items-center gap-2 pl-3">
        <span>Preview{currency ? ` · ${currency}` : ''}</span>
        <select
          aria-label="Preview country"
          value={country}
          onChange={(event) => openAs(event.target.value)}
          className="h-11 max-w-40 bg-neutral-950 text-white text-base font-semibold"
        >
          {!countries.includes(country) && <option value={country} suppressHydrationWarning>{names.of(country)}</option>}
          {countries.map((code) => (
            // Safari spells some country names differently from the server.
            <option key={code} value={code} suppressHydrationWarning>
              {names.of(code)}
            </option>
          ))}
        </select>
      </label>
      <button
        type="button"
        aria-label="Leave the preview"
        onClick={() => openAs('off')}
        className="h-11 w-11 text-base hover:bg-white/10"
      >
        ×
      </button>
    </div>
  );
}
