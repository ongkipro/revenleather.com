import React from 'react';
import {Link} from '~/components/ui/LocaleLink';
import {SlidersHorizontal, RotateCcw, ArrowRight} from 'lucide-react';
import {useRouteLoaderData} from 'react-router';
import {Button} from '~/components/ui/Button';
import {useUi} from '~/lib/ui-strings';

interface EmptyFilterStateProps {
  onReset: () => void;
}

const POPULAR_HANDLES = ['handbag-clutch', 'sling-bag', 'dompet-wallet', 'ikat-pinggang-belt'];

export function EmptyFilterState({onReset}: EmptyFilterStateProps) {
  const ui = useUi();
  const root = useRouteLoaderData('root') as
    | {collections?: Array<{handle: string; title: string}>}
    | undefined;
  const popular = POPULAR_HANDLES.map((handle) =>
    root?.collections?.find((c) => c.handle === handle),
  ).filter((c): c is {handle: string; title: string} => Boolean(c));

  return (
    <div className="text-center py-16 md:py-24 px-6 bg-surface rounded-none border border-border-strong my-8 max-w-2xl mx-auto select-none">
      <div className="w-14 h-14 mx-auto rounded-none bg-canvas border border-border-subtle flex items-center justify-center text-accent-cognac mb-5">
        <SlidersHorizontal className="w-6 h-6" />
      </div>

      <h3 className="font-serif text-xl sm:text-2xl text-text-primary font-normal mb-2">
        {ui.noMatchTitle}
      </h3>
      <p className="text-text-secondary text-base max-w-md mx-auto mb-6 leading-relaxed">
        {ui.noMatchBody}
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
        <Button
          onClick={onReset}
          variant="primary"
          size="md"
          className="w-full sm:w-auto"
        >
          <RotateCcw className="w-4 h-4 me-2" aria-hidden="true" />
          {ui.resetAllFilters}
        </Button>
      </div>

      <div className="pt-6 border-t border-border-subtle">
        <span className="text-xs uppercase font-sans tracking-[0.16em] text-text-muted font-semibold mb-3 block">
          {ui.orExplore}
        </span>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {popular.map((col) => (
            <Link
              key={col.handle}
              to={`/collections/${col.handle}`}
              className="inline-flex items-center gap-1.5 min-h-9 px-3.5 py-2 rounded-none text-xs font-sans font-medium uppercase tracking-[0.12em] bg-canvas text-text-primary hover:text-accent-cognac hover:border-accent-cognac border border-border-strong transition-colors duration-150"
            >
              <span>{col.title}</span>
              <ArrowRight className="w-3.5 h-3.5 text-accent-cognac rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
