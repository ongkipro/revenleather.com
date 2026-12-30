import React from 'react';
import type {CmsIntro} from '~/lib/cms-html';

/** Header of the info and policy pages: title at the start, CMS heading and lead beside it on wide screens. */
export function PageIntro({title, kicker, intro, children}: {
  title: string;
  kicker: string;
  intro: CmsIntro | null;
  /** Main actions, shown under the lead. */
  children?: React.ReactNode;
}) {
  return (
    <header
      className={`mb-10 sm:mb-14 ${intro ? 'grid gap-5 lg:grid-cols-2 lg:gap-14' : ''}`}
    >
      <div>
        <p
          className="mb-3 text-xs font-semibold tracking-[0.14em] uppercase text-accent-cognac"
          dangerouslySetInnerHTML={{__html: kicker}}
        />
        <h1 className="font-serif text-4xl sm:text-5xl text-text-primary font-normal tracking-[-0.015em] leading-[1.08] text-balance lining-nums">
          {title}
        </h1>
      </div>
      {intro && (
        <div className="space-y-2 lg:pt-7">
          {/* A heading that repeats the title (FAQ) stays for the outline only. */}
          <h2
            className={
              intro.heading.toLowerCase() === title.toLowerCase()
                ? 'sr-only'
                : 'font-serif text-2xl text-text-primary font-normal leading-snug text-balance lining-nums'
            }
            dangerouslySetInnerHTML={{__html: intro.heading}}
          />
          <p
            className="text-base text-text-secondary leading-relaxed"
            dangerouslySetInnerHTML={{__html: intro.lead}}
          />
          {children}
        </div>
      )}
    </header>
  );
}
