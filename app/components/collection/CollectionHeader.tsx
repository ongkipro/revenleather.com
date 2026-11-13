import React from 'react';
import {Breadcrumb} from '~/components/ui/Breadcrumb';
import {useUi} from '~/lib/ui-strings';

interface CollectionHeaderProps {
  title: string;
  description?: string;
}

export function CollectionHeader({
  title,
  description,
}: CollectionHeaderProps) {
  const ui = useUi();
  const cleanTitle = title.replace(/^Reven\s+/i, '');

  return (
    <div className="relative bg-canvas border-b border-border-subtle py-8 md:py-12 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Breadcrumb
          className="mb-5"
          items={[
            {label: ui.collections, to: '/collections'},
            {label: cleanTitle},
          ]}
        />

        <div className="mb-2.5">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-text-primary font-normal tracking-[-0.015em]">
            {cleanTitle}
          </h1>
        </div>

        {description && (
          <p className="text-text-secondary text-base max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
