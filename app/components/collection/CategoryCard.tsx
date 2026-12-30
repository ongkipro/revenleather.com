import React from 'react';
import {ArrowRight} from 'lucide-react';
import {Link} from '~/components/ui/LocaleLink';
import {getOptimizedShopifyImage, getShopifySrcSet} from '~/lib/images';

interface CategoryCardProps {
  category: {handle: string; title: string; image?: string; description?: string};
  /** Small line under the title, e.g. "24 pieces". */
  meta?: string;
  loading?: 'eager' | 'lazy';
  sizes?: string;
  onClick?: () => void;
}

/** Whole first sentence: a clamp cuts these texts in the middle of a word. */
function firstSentence(text: string): string {
  return text.match(/^.*?[.!?؟](?=\s|$)/s)?.[0] ?? text;
}

/** Category tile: the photo stays clear, its name sits below it. */
export function CategoryCard({
  category,
  meta,
  loading = 'lazy',
  sizes = '(min-width: 1280px) 395px, (min-width: 768px) 31vw, 46vw',
  onClick,
}: CategoryCardProps) {
  return (
    <Link
      to={`/collections/${category.handle}`}
      onClick={onClick}
      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-offset-canvas focus-visible:ring-accent-cognac"
    >
      <div className="aspect-square sm:aspect-[4/3] w-full overflow-hidden bg-surface-elevated">
        {category.image && (
          <img
            src={getOptimizedShopifyImage(category.image, 540)}
            srcSet={getShopifySrcSet(category.image, [360, 540, 720, 960])}
            sizes={sizes}
            alt=""
            width={540}
            height={405}
            loading={loading}
            decoding="async"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          />
        )}
      </div>
      <div className="flex items-start justify-between gap-2 pt-3 sm:pt-4">
        <div className="min-w-0">
          <h3 className="font-serif text-base sm:text-xl leading-snug text-text-primary group-hover:text-accent-cognac transition-colors">
            {category.title}
          </h3>
          {meta && <p className="mt-0.5 text-xs font-sans tabular-nums text-text-muted">{meta}</p>}
          {category.description && (
            <p className="hidden sm:block mt-1.5 text-sm leading-relaxed text-text-secondary">
              {firstSentence(category.description)}
            </p>
          )}
        </div>
        <ArrowRight
          aria-hidden="true"
          className="hidden sm:block w-4 h-4 mt-1.5 shrink-0 text-accent-cognac group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1 transition-transform duration-200"
        />
      </div>
    </Link>
  );
}
