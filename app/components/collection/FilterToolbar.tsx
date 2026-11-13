import React, {useState, useRef, useEffect} from 'react';
import {useRouteLoaderData} from 'react-router';
import {X, RotateCcw, ChevronDown} from 'lucide-react';
import {FilterDrawer, SORT_OPTIONS, getLocalizedLeatherLabel} from './FilterDrawer';
import type {FilterValues} from './FilterDrawer';
import {formatMoney} from '~/lib/currency';
import {getCanonicalColorLabel} from '~/lib/colors';
import {useUi} from '~/lib/ui-strings';
import {fill} from '~/lib/translations';

interface FilterToolbarProps {
  totalCount: number;
  filteredCount: number;
  visibleCount?: number;
  filters: FilterValues;
  onFilterChange: (filters: FilterValues) => void;
  onReset: () => void;
  getFilteredCount?: (draft: FilterValues) => number;
  currencyCode?: string;
  minPriceLimit?: number;
  maxPriceLimit?: number;
}

export function FilterToolbar({
  totalCount,
  filteredCount,
  visibleCount,
  filters,
  onFilterChange,
  onReset,
  getFilteredCount,
  currencyCode = 'USD',
  minPriceLimit = 0,
  maxPriceLimit = 200,
}: FilterToolbarProps) {
  const ui = useUi();
  const rootData = useRouteLoaderData('root') as {locale?: {language?: string}} | undefined;
  const lang = rootData?.locale?.language || 'EN';

  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setIsSortOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSortOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const hasActiveFilters =
    filters.leatherTypes.length > 0 ||
    filters.colors.length > 0 ||
    filters.priceRange[0] > minPriceLimit ||
    filters.priceRange[1] < maxPriceLimit;

  const currentSort = SORT_OPTIONS.find((s) => s.id === filters.sort) || SORT_OPTIONS[0];

  const removeLeather = (type: string) => {
    onFilterChange({
      ...filters,
      leatherTypes: filters.leatherTypes.filter((t) => t !== type),
    });
  };

  const removeColor = (color: string) => {
    onFilterChange({
      ...filters,
      colors: filters.colors.filter((c) => c !== color),
    });
  };

  const resetPrice = () => {
    onFilterChange({
      ...filters,
      priceRange: [minPriceLimit, maxPriceLimit],
    });
  };

  return (
    <div className="w-full bg-canvas border-b border-border-subtle py-3 sticky top-[var(--header-sticky-h)] z-20 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          {/* Product Count Display */}
          <div className="flex items-center gap-2">
            <span className="font-sans text-xs uppercase tracking-[0.16em] text-text-primary font-medium">
              {visibleCount && visibleCount < filteredCount
                ? fill(ui.showingOf, {
                    visible: String(visibleCount),
                    total: String(filteredCount),
                  })
                : fill(ui.showingCount, {count: String(filteredCount)})}
            </span>
            {hasActiveFilters && (
              <span className="font-mono tabular-nums text-xs text-text-muted">
                ({totalCount})
              </span>
            )}
          </div>

          {/* Controls: Filter Button + Sort Dropdown */}
          <div className="flex items-center gap-2.5">
            <FilterDrawer
              filters={filters}
              onFilterChange={onFilterChange}
              onReset={onReset}
              totalFilteredCount={filteredCount}
              getFilteredCount={getFilteredCount}
              currencyCode={currencyCode}
              minPriceLimit={minPriceLimit}
              maxPriceLimit={maxPriceLimit}
            />

            <div ref={sortRef} className="relative inline-block text-start">
              <button
                type="button"
                onClick={() => setIsSortOpen((prev) => !prev)}
                aria-expanded={isSortOpen}
                aria-haspopup="true"
                className="inline-flex items-center justify-between gap-2.5 min-h-10 px-4 py-2 bg-surface border border-border-strong hover:border-text-primary text-text-primary text-xs font-sans uppercase tracking-[0.14em] rounded-none transition-colors duration-150 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-cognac"
              >
                <span className="text-text-muted text-xs hidden sm:inline">
                  {ui.sortLabel}
                </span>
                <span className="font-semibold truncate max-w-[150px] sm:max-w-none">
                  {ui[currentSort.key]}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-accent-cognac transition-transform duration-200 shrink-0 ${
                    isSortOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isSortOpen && (
                <div className="absolute top-full end-0 mt-1.5 w-64 sm:w-72 bg-canvas border border-border-strong shadow-[0_12px_36px_rgba(0,0,0,0.12)] rounded-none z-30 py-1 select-none">
                  <div className="px-4 py-2 border-b border-border-subtle text-xs font-sans uppercase tracking-[0.16em] text-text-muted font-medium">
                    {ui.sortBy}
                  </div>
                  {SORT_OPTIONS.map((opt) => {
                    const isSelected = filters.sort === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          onFilterChange({...filters, sort: opt.id});
                          setIsSortOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-4 py-3 text-start text-xs font-sans tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-surface-elevated text-accent-cognac font-semibold'
                            : 'text-text-primary hover:bg-surface-elevated hover:text-accent-cognac'
                        }`}
                      >
                        <span>{ui[opt.key]}</span>
                        {isSelected && (
                          <div className="w-1.5 h-1.5 rotate-45 bg-accent-cognac shrink-0 ms-2" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Active Filter Badges Pill Bar */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 pt-3 mt-3 border-t border-border-subtle text-xs">
            <span className="text-text-muted font-sans text-xs uppercase tracking-[0.14em] font-medium">
              {ui.activeFilters}
            </span>

            {filters.leatherTypes.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => removeLeather(type)}
                className="inline-flex items-center gap-1.5 min-h-8 px-3 py-1 rounded-none font-sans text-xs uppercase tracking-[0.12em] bg-surface border border-border-strong text-text-primary hover:border-accent-cognac transition-colors cursor-pointer"
              >
                <span>{getLocalizedLeatherLabel(type, lang)}</span>
                <X className="w-3 h-3 text-text-muted hover:text-accent-cognac" />
              </button>
            ))}

            {filters.colors.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => removeColor(color)}
                className="inline-flex items-center gap-1.5 min-h-8 px-3 py-1 rounded-none font-sans text-xs uppercase tracking-[0.12em] bg-surface border border-border-strong text-text-primary hover:border-accent-cognac transition-colors cursor-pointer"
              >
                <span>{getCanonicalColorLabel(color, lang)}</span>
                <X className="w-3 h-3 text-text-muted hover:text-accent-cognac" />
              </button>
            ))}

            {(filters.priceRange[0] > minPriceLimit ||
              filters.priceRange[1] < maxPriceLimit) && (
              <button
                type="button"
                onClick={resetPrice}
                className="inline-flex items-center gap-1.5 min-h-8 px-3 py-1 rounded-none font-sans tabular-nums text-xs bg-surface border border-border-strong text-text-primary hover:border-accent-cognac transition-colors cursor-pointer"
              >
                <span>
                  {formatMoney(filters.priceRange[0], currencyCode)} —{' '}
                  {formatMoney(filters.priceRange[1], currencyCode)}
                </span>
                <X className="w-3 h-3 text-text-muted hover:text-accent-cognac" />
              </button>
            )}

            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 min-h-8 px-2 text-accent-cognac hover:underline font-sans text-xs uppercase tracking-[0.14em] font-semibold ms-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{ui.clearAll}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
