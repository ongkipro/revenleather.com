import React from 'react';
import {Link} from 'react-router';
import {ChevronRight, Sparkles} from 'lucide-react';
import {Badge} from '~/components/ui/Badge';

interface CollectionHeaderProps {
  title: string;
  description?: string;
  productCount: number;
}

export function CollectionHeader({
  title,
  description,
  productCount,
}: CollectionHeaderProps) {
  return (
    <div className="relative bg-surface border-b border-border-subtle py-8 md:py-14 overflow-hidden">
      {/* Subtle luxury ambient glow */}
      <div className="absolute top-0 right-1/4 -translate-y-1/2 w-96 h-96 bg-accent-cognac/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-text-tertiary mb-4"
        >
          <Link
            to="/"
            className="hover:text-accent-cognac transition-colors duration-150"
          >
            Beranda
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="hover:text-accent-cognac transition-colors duration-150">
            Koleksi
          </span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-text-primary font-medium truncate max-w-[200px]">
            {title}
          </span>
        </nav>

        {/* Title and Count Badge */}
        <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-3">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-text-primary font-normal tracking-tight">
            {title}
          </h1>
          <Badge variant="cognac" size="md">
            <Sparkles className="w-3 h-3 mr-1" />
            {productCount} Produk
          </Badge>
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
