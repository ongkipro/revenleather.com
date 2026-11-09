import {SearchX, MessageCircle, ArrowRight} from 'lucide-react';
import {useUi} from '~/lib/ui-strings';
import {fill} from '~/lib/translations';
import {whatsappUrl} from '~/lib/domain';

interface ZeroSearchResultProps {
  query: string;
  onSelectSuggestion: (keyword: string) => void;
  isDark?: boolean;
}

export function ZeroSearchResult({
  query,
  onSelectSuggestion,
  isDark = false,
}: ZeroSearchResultProps) {
  const ui = useUi();
  return (
    <div className="py-8 px-4 text-center">
      <div
        className={`w-12 h-12 rounded-none border flex items-center justify-center mx-auto mb-3 ${
          isDark
            ? 'bg-white/[0.05] border-white/10 text-[#C29B4A]'
            : 'bg-surface-elevated border-border-subtle text-text-tertiary'
        }`}
      >
        <SearchX className="w-6 h-6" />
      </div>

      <h3
        className={`font-serif text-lg font-normal mb-1 ${
          isDark ? 'text-[#F8F5F0]' : 'text-text-primary'
        }`}
      >
        {ui.noResultsTitle}
      </h3>
      <p
        className={`text-xs max-w-sm mx-auto mb-5 font-light ${
          isDark ? 'text-neutral-400' : 'text-text-secondary'
        }`}
      >
        {fill(ui.noResultsBody, {query})}
      </p>

      {/* Trending Search Chips */}
      <div className="mb-6">
        <span
          className={`text-[10px] uppercase tracking-wider font-semibold block mb-2.5 font-mono ${
            isDark ? 'text-[#C29B4A]' : 'text-text-tertiary'
          }`}
        >
          {ui.popularSearches}
        </span>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {ui.trendingTerms.split('|').map((keyword) => (
            <button
              key={keyword}
              type="button"
              onClick={() => onSelectSuggestion(keyword)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none font-mono text-[10px] uppercase tracking-wider transition-all cursor-pointer border ${
                isDark
                  ? 'bg-white/[0.05] border-white/10 text-neutral-300 hover:text-white hover:border-[#C29B4A]/50'
                  : 'bg-surface-elevated text-text-secondary hover:text-accent-cognac hover:border-accent-cognac border-border-subtle'
              }`}
            >
              <span>{keyword}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Direct Atelier Concierge Handoff */}
      <div
        className={`pt-4 border-t max-w-sm mx-auto ${
          isDark ? 'border-white/10' : 'border-border-subtle/70'
        }`}
      >
        <p
          className={`text-xs mb-2 font-light ${
            isDark ? 'text-neutral-400' : 'text-text-tertiary'
          }`}
        >
          {ui.bespokeQuestion}
        </p>
        <a
          href={whatsappUrl(ui.waBespoke)}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-none font-mono text-xs uppercase tracking-wider border transition-colors ${
            isDark
              ? 'bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25 border-emerald-500/30'
              : 'bg-emerald-600/10 text-emerald-700 hover:bg-emerald-600/20 border-emerald-600/20'
          }`}
        >
          <MessageCircle className="w-4 h-4" />
          <span>{ui.contactConcierge}</span>
          <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
