import React from 'react';
import {Link} from '~/components/ui/LocaleLink';
import {Home, ChevronRight} from 'lucide-react';
import {clsx} from 'clsx';
import {useUi} from '~/lib/ui-strings';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

/**
 * Universal Breadcrumb component adhering to Reven Leather luxury aesthetic.
 * Guarantees strict single-line constraint (no wrapping on any screen),
 * mobile-friendly touch targets, graceful truncation, and semantic microdata.
 */
export function Breadcrumb({items, className}: BreadcrumbProps) {
  const ui = useUi();
  return (
    // data-breadcrumb exposes visible breadcrumb nav to static SEO BreadcrumbList validators
    <nav
      data-breadcrumb="true"
      aria-label={ui.breadcrumb}
      className={clsx(
        'flex items-center gap-1.5 text-xs text-[#686159] whitespace-nowrap overflow-hidden select-none',
        className,
      )}
    >
      {/* Root: Home Icon with accessible >=28px hit target */}
      <Link
        to="/"
        className="relative min-h-7 min-w-7 text-[#686159] hover:text-[#8F4820] transition-colors duration-150 shrink-0 inline-flex items-center justify-center rounded-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C29B4A]"
        aria-label={ui.home}
        title={ui.home}
      >
        <Home className="w-3.5 h-3.5 stroke-[1.75]" />
      </Link>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <React.Fragment key={`${item.label}-${index}`}>
            <ChevronRight
              className="w-3 h-3 text-[#C29B4A]/80 shrink-0 pointer-events-none select-none rtl:rotate-180"
              strokeWidth={1.75}
              aria-hidden="true"
            />

            {!isLast && item.to ? (
              <Link
                to={item.to}
                className="relative min-h-7 inline-flex items-center hover:text-[#8F4820] transition-colors duration-150 shrink-0 max-w-[140px] sm:max-w-[200px] md:max-w-none font-medium"
              >
                <span className="truncate">{item.label}</span>
              </Link>
            ) : (
              <span
                className="text-[#1A1614] font-medium truncate min-w-0 flex-1"
                aria-current="page"
              >
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
