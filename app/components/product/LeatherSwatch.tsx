import React from 'react';
import {leatherSwatchStyle} from '~/lib/colors';
import {useUi} from '~/lib/ui-strings';

/**
 * Square leather chip: the variant's tone plus its grain (woven, croco, crazy horse), or a
 * texture photo when there is one. The tone stays underneath while the photo loads.
 */
export function LeatherSwatch({
  title,
  texture,
  className = '',
  children,
}: {
  title?: string | null;
  texture?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <span
      aria-hidden="true"
      className={`relative overflow-hidden block rounded-none shrink-0 ${className}`}
      style={leatherSwatchStyle(title)}
    >
      {texture && (
        <img
          src={texture}
          alt=""
          loading="lazy"
          fetchPriority="low"
          decoding="async"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover rounded-[inherit]"
        />
      )}
      {children ? <span className="relative z-10 flex items-center justify-center w-full h-full rounded-[inherit]">{children}</span> : null}
    </span>
  );
}

/** Laid over a product photo when the chosen colour has no photo of its own. */
export function ColorNotPictured({title, compact = false}: {title: string; compact?: boolean}) {
  const ui = useUi();
  const color = title.split(' / ')[0];
  return (
    <span
      data-color-not-pictured=""
      className={`absolute start-3 bottom-3 z-10 flex items-center bg-canvas border border-border-strong text-start pointer-events-none ${
        compact ? 'gap-1.5 p-1 pe-2 max-w-[calc(100%-1.5rem)]' : 'gap-2.5 p-1.5 pe-3 max-w-[calc(100%-5rem)]'
      }`}
    >
      <LeatherSwatch
        title={title}
        className={`ring-1 ring-inset ring-black/20 ${compact ? 'w-5 h-5' : 'w-10 h-10'}`}
      />
      <span className="min-w-0 leading-snug">
        <span
          className={`block text-text-primary ${compact ? 'text-xs font-sans truncate' : 'text-sm font-serif'}`}
        >
          {color}
        </span>
        {!compact && (
          <span className="block text-xs font-sans text-text-muted">{ui.colorNotPictured}</span>
        )}
      </span>
    </span>
  );
}
