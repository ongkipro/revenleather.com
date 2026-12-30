import React from 'react';
import {ChevronDown} from 'lucide-react';
import {useUi} from '~/lib/ui-strings';
import type {LegalHeading} from '~/lib/cms-html';

/** Legal text with a contents list: beside it on wide screens, folded above it on phones. */
export function LegalText({html, headings}: {html: string; headings: LegalHeading[]}) {
  const ui = useUi();
  return (
    <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
      {headings.length > 0 && (
        <nav aria-label={ui.onThisPage}>
          <details className="group lg:hidden mb-8 bg-surface-warm">
            <summary className="flex items-center justify-between min-h-12 px-4 text-sm font-medium text-text-primary cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              {ui.onThisPage}
              <ChevronDown className="w-4 h-4 text-accent-cognac transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
            </summary>
            <Contents headings={headings} className="px-4 pb-3" />
          </details>
          <div className="hidden lg:block sticky top-[calc(var(--header-sticky-h)+1.5rem)] max-h-[calc(100vh-var(--header-sticky-h)-3rem)] overflow-y-auto">
            <p className="mb-2 text-xs font-semibold tracking-[0.14em] uppercase text-accent-cognac">{ui.onThisPage}</p>
            <Contents headings={headings} />
          </div>
        </nav>
      )}
      <article className="cms cms-legal" dangerouslySetInnerHTML={{__html: html}} />
    </div>
  );
}

function Contents({headings, className}: {headings: LegalHeading[]; className?: string}) {
  return (
    <ol className={className}>
      {headings.map(({id, label}) => (
        <li key={id}>
          <a
            href={`#${id}`}
            className="flex items-center min-h-11 lg:min-h-8 py-2 text-sm leading-snug text-text-secondary hover:text-accent-cognac transition-colors"
          >
            {label}
          </a>
        </li>
      ))}
    </ol>
  );
}
