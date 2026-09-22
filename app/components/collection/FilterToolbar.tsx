import React from 'react';
import {X, RotateCcw, ArrowUpDown} from 'lucide-react';
import {
  FilterDrawer,
  SORT_OPTIONS,
} from './FilterDrawer';
import type {FilterValues} from './FilterDrawer';
import {formatIDR} from '~/lib/currency';

interface FilterToolbarProps {
  totalCount: number;
  filteredCount: number;
  filters: FilterValues;
  onFilterChange: (filters: FilterValues) => void;
  onReset: () => void;
}

export function FilterToolbar({
  totalCount,
  filteredCount,
  filters,
  onFilterChange,
  onReset,
}: FilterToolbarProps) {
  const hasActiveFilters =
    filters.leatherTypes.length > 0 ||
    filters.colors.length > 0 ||
    filters.priceRange[0] > 15000 ||
    filters.priceRange[1] < 2500000;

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
      priceRange: [15000, 2500000],
    });
  };

  return (
    <div className="w-full bg-surface border-b border-border-subtle py-4 sticky top-16 z-20 backdrop-blur-md bg-surface/95 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          {/* Product Count Display */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-text-primary">
              Menampilkan {filteredCount} Produk
            </span>
            {hasActiveFilters && (
              <span className="text-xs text-text-tertiary">
                (dari total {totalCount})
              </span>
            )}
          </div>

          {/* Controls: Filter Button + Sort Select */}
          <div className="flex items-center gap-3">
            {/* Filter Drawer Trigger */}
            <FilterDrawer
              filters={filters}
              onFilterChange={onFilterChange}
              onReset={onReset}
              totalFilteredCount={filteredCount}
            />

            {/* Desktop Quick Sort Dropdown */}
            <div className="relative inline-flex items-center">
              <label htmlFor="sort-select" className="sr-only">
                Urutkan produk
              </label>
              <div className="relative flex items-center">
                <select
                  id="sort-select"
                  value={filters.sort}
                  onChange={(e) =>
                    onFilterChange({...filters, sort: e.target.value})
                  }
                  className="appearance-none bg-surface border border-border-strong text-text-primary text-xs font-mono uppercase tracking-wider rounded-none pl-3.5 pr-8 py-2 hover:border-accent-cognac focus:outline-none focus:border-accent-cognac cursor-pointer transition-colors"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ArrowUpDown className="w-3.5 h-3.5 text-text-tertiary absolute right-3 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Active Filter Badges Pill Bar */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 pt-3 mt-2 border-t border-border-subtle/50 text-xs">
            <span className="text-text-tertiary font-mono text-[10px] uppercase tracking-wider">Filter Aktif:</span>

            {/* Leather badges */}
            {filters.leatherTypes.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => removeLeather(type)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-none font-mono text-[10px] uppercase tracking-wider bg-surface-elevated border border-border-strong text-text-primary hover:border-accent-cognac transition-colors cursor-pointer"
              >
                <span>{type}</span>
                <X className="w-3 h-3 text-text-tertiary hover:text-text-primary" />
              </button>
            ))}

            {/* Color badges */}
            {filters.colors.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => removeColor(color)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-none font-mono text-[10px] uppercase tracking-wider bg-surface-elevated border border-border-strong text-text-primary hover:border-accent-cognac transition-colors cursor-pointer"
              >
                <span>{color}</span>
                <X className="w-3 h-3 text-text-tertiary hover:text-text-primary" />
              </button>
            ))}

            {/* Price badge */}
            {(filters.priceRange[0] > 15000 || filters.priceRange[1] < 2500000) && (
              <button
                type="button"
                onClick={resetPrice}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-none font-mono text-[10px] uppercase tracking-wider bg-surface-elevated border border-border-strong text-text-primary hover:border-accent-cognac transition-colors cursor-pointer"
              >
                <span>
                  {formatIDR(filters.priceRange[0])} - {formatIDR(filters.priceRange[1])}
                </span>
                <X className="w-3 h-3 text-text-tertiary hover:text-text-primary" />
              </button>
            )}

            {/* Clear All */}
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 text-accent-cognac hover:underline font-medium ml-2 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Hapus Semua</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
