import React from 'react';
import {Breadcrumb} from '~/components/ui/Breadcrumb';

interface CollectionHeaderProps {
  title: string;
  description?: string;
  productCount?: number;
}

export function CollectionHeader({
  title,
  description,
  productCount,
}: CollectionHeaderProps) {
  return (
    <div className="relative bg-[#FAF8F5] border-b border-[#DCD5C8] py-8 md:py-14 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumb Navigation */}
        <Breadcrumb
          className="mb-6"
          items={[
            {label: 'Koleksi', to: '/collections'},
            {label: title},
          ]}
        />

        {/* Title */}
        <div className="mb-3">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-text-primary font-normal tracking-tight">
            {title}
          </h1>
        </div>

        {/* Curated Editorial Description */}
        {description && (
          <p className="text-text-secondary text-sm sm:text-base max-w-2xl font-light leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
