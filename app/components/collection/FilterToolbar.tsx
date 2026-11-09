import React, {useState, useRef, useEffect} from 'react';
import {X, RotateCcw, ChevronDown} from 'lucide-react';
import {
  FilterDrawer,
  SORT_OPTIONS,
} from './FilterDrawer';
import type {FilterValues} from './FilterDrawer';
import {formatMoney} from '~/lib/currency';
import {useUi} from '~/lib/ui-strings';
import {fill} from '~/lib/translations';

interface FilterToolbarProps {
  totalCount: number;
  filteredCount: number;
  visibleCount?: number;
  filters: FilterValues;
  onFilterChange: (filters: FilterValues) => void;
  onReset: () => void;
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
  currencyCode = 'USD',
  minPriceLimit = 0,
  maxPriceLimit = 200,
}: FilterToolbarProps) {
  const ui = useUi();
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  // Close sort dropdown when clicked outside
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
    <div className="w-full bg-[#FAF8F5]/98 border-b border-[#DCD5C8] py-3.5 sticky top-16 z-20 backdrop-blur-md select-none transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          {/* Product Count Display */}
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#1A1614] font-medium">
              {visibleCount && visibleCount < filteredCount
                ? fill(ui.showingOf, {visible: String(visibleCount), total: String(filteredCount)})
                : fill(ui.showingCount, {count: String(filteredCount)})}
            </span>
            {hasActiveFilters && (
              <span className="font-mono text-[11px] text-[#A69B89]">
                ({totalCount})
              </span>
            )}
          </div>

          {/* Controls: Filter Button + Custom Luxury Sort Dropdown */}
          <div className="flex items-center gap-2.5">
            {/* Filter Drawer Trigger */}
            <FilterDrawer
              filters={filters}
              onFilterChange={onFilterChange}
              onReset={onReset}
              totalFilteredCount={filteredCount}
              currencyCode={currencyCode}
              minPriceLimit={minPriceLimit}
              maxPriceLimit={maxPriceLimit}
            />

            {/* Custom Luxury Sort Dropdown */}
            <div ref={sortRef} className="relative inline-block text-left">
              <button
                type="button"
                onClick={() => setIsSortOpen((prev) => !prev)}
                aria-expanded={isSortOpen}
                aria-haspopup="true"
                className="inline-flex items-center justify-between gap-2.5 px-4 py-2.5 bg-[#FAF8F5] border border-[#DCD5C8] hover:border-[#1A1614] text-[#1A1614] text-xs font-mono uppercase tracking-[0.2em] rounded-none transition-all duration-200 cursor-pointer select-none"
              >
                <span className="text-[#A69B89] text-[10px] hidden sm:inline">{ui.sortLabel}</span>
                <span className="font-semibold truncate max-w-[140px] sm:max-w-none">
                  {ui[currentSort.key]}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#C29B4A] transition-transform duration-300 shrink-0 ${
                    isSortOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Luxury Dropdown Menu Popover */}
              {isSortOpen && (
                <div className="absolute top-full right-0 mt-1.5 w-64 sm:w-72 bg-[#FAF8F5] border border-[#DCD5C8] shadow-[0_12px_36px_rgba(0,0,0,0.12)] rounded-none z-30 py-1 animate-in fade-in duration-150 select-none">
                  <div className="px-4 py-2 border-b border-[#DCD5C8]/60 text-[10px] font-mono uppercase tracking-[0.25em] text-[#A69B89]">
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
                        className={`w-full flex items-center justify-between px-4 py-3 text-left text-xs font-mono tracking-wider uppercase transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#EFECE6] text-[#8F4820] font-semibold'
                            : 'text-[#1A1614] hover:bg-[#F2EEE6] hover:text-[#8F4820]'
                        }`}
                      >
                        <span>{ui[opt.key]}</span>
                        {isSelected && (
                          <div className="w-1.5 h-1.5 rotate-45 bg-[#C29B4A] shrink-0 ml-2" />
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
          <div className="flex flex-wrap items-center gap-2 pt-3 mt-3 border-t border-[#DCD5C8]/60 text-xs">
            <span className="text-[#A69B89] font-mono text-[10px] uppercase tracking-[0.2em]">{ui.activeFilters}</span>

            {/* Leather badges */}
            {filters.leatherTypes.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => removeLeather(type)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-none font-mono text-[10px] uppercase tracking-wider bg-[#FAF8F5] border border-[#DCD5C8] text-[#1A1614] hover:border-[#8F4820] transition-colors cursor-pointer shadow-2xs"
              >
                <span>{type}</span>
                <X className="w-3 h-3 text-[#A69B89] hover:text-[#8F4820]" />
              </button>
            ))}

            {/* Color badges */}
            {filters.colors.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => removeColor(color)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-none font-mono text-[10px] uppercase tracking-wider bg-[#FAF8F5] border border-[#DCD5C8] text-[#1A1614] hover:border-[#8F4820] transition-colors cursor-pointer shadow-2xs"
              >
                <span>{color}</span>
                <X className="w-3 h-3 text-[#A69B89] hover:text-[#8F4820]" />
              </button>
            ))}

            {/* Price badge */}
            {(filters.priceRange[0] > minPriceLimit || filters.priceRange[1] < maxPriceLimit) && (
              <button
                type="button"
                onClick={resetPrice}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-none font-mono text-[10px] uppercase tracking-wider bg-[#FAF8F5] border border-[#DCD5C8] text-[#1A1614] hover:border-[#8F4820] transition-colors cursor-pointer shadow-2xs"
              >
                <span>
                  {formatMoney(filters.priceRange[0], currencyCode)} - {formatMoney(filters.priceRange[1], currencyCode)}
                </span>
                <X className="w-3 h-3 text-[#A69B89] hover:text-[#8F4820]" />
              </button>
            )}

            {/* Clear All */}
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 text-[#8F4820] hover:underline font-mono text-[10px] uppercase tracking-wider font-semibold ml-2 cursor-pointer"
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
