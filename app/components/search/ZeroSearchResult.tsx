import {SearchX, ArrowRight} from 'lucide-react';
import {useUi} from '~/lib/ui-strings';
import {fill} from '~/lib/translations';
import {Link} from '~/components/ui/LocaleLink';

interface ZeroSearchResultProps {
  query: string;
  onSelectSuggestion: (keyword: string) => void;
  /** Called when the contact link is followed, so a surrounding modal can close. */
  onNavigate?: () => void;
}

export function ZeroSearchResult({
  query,
  onSelectSuggestion,
  onNavigate,
}: ZeroSearchResultProps) {
  const ui = useUi();
  return (
    <div className="py-10 px-4 text-center">
      <div className="w-12 h-12 rounded-none border border-border-subtle bg-surface-elevated text-accent-cognac flex items-center justify-center mx-auto mb-3">
        <SearchX className="w-6 h-6" />
      </div>

      <h3 className="font-serif text-xl font-normal mb-1.5 text-text-primary">
        {ui.noResultsTitle}
      </h3>
      <p className="text-base max-w-md mx-auto mb-6 text-text-secondary leading-relaxed">
        {fill(ui.noResultsBody, {query})}
      </p>

      {/* Trending Search Chips */}
      <div className="mb-6">
        <span className="text-xs uppercase tracking-[0.16em] font-semibold block mb-2.5 font-sans text-text-muted">
          {ui.popularSearches}
        </span>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {ui.trendingTerms.split('|').map((keyword) => (
            <button
              key={keyword}
              type="button"
              onClick={() => onSelectSuggestion(keyword)}
              className="inline-flex items-center gap-1.5 min-h-9 px-3.5 py-1.5 rounded-none font-sans font-medium text-xs uppercase tracking-[0.12em] transition-colors cursor-pointer border bg-surface-elevated text-text-primary hover:text-accent-cognac hover:border-accent-cognac border-border-strong"
            >
              <span>{keyword}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Direct Atelier Concierge Handoff */}
      <div className="p-4 bg-surface-warm max-w-sm mx-auto">
        <span className="text-xs mb-2 block text-text-muted">
          {ui.bespokeQuestion}
        </span>
        <Link
          to="/pages/contact-us"
          onClick={onNavigate}
          className="inline-flex items-center justify-center gap-2 min-h-9 text-xs font-sans font-semibold uppercase tracking-[0.14em] underline underline-offset-4 transition-colors text-accent-cognac hover:text-text-primary"
        >
          <span>{ui.contactConcierge}</span>
          <ArrowRight className="w-3.5 h-3.5 rtl:-scale-x-100" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
