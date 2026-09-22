import React from 'react';
import {Link} from 'react-router';
import {ChevronRight, Home} from 'lucide-react';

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
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-[#8C867E] whitespace-nowrap overflow-hidden mb-4"
        >
          <Link
            to="/"
            className="text-[#8C867E] hover:text-[#8F4820] transition-colors duration-150 shrink-0 flex items-center justify-center p-0.5 rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C29B4A]"
            aria-label="Beranda"
            title="Beranda"
          >
            <Home className="w-3.5 h-3.5 stroke-[1.75]" />
          </Link>
          <ChevronRight className="w-3 h-3 text-[#C29B4A]/80 shrink-0" strokeWidth={1.75} />
          <Link
            to="/collections"
            className="hover:text-[#8F4820] transition-colors duration-150 shrink-0 font-medium"
          >
            Koleksi
          </Link>
          <ChevronRight className="w-3 h-3 text-[#C29B4A]/80 shrink-0" strokeWidth={1.75} />
          <span className="text-[#1A1614] font-medium truncate min-w-0 flex-1">
            {title}
          </span>
        </nav>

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
