import React from 'react';
import {X, RotateCcw, SlidersHorizontal, Check} from 'lucide-react';
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerClose,
} from '~/components/ui/Drawer';
import {Button} from '~/components/ui/Button';
import {Slider} from '~/components/ui/Slider';
import {formatIDR} from '~/lib/currency';

export const LEATHER_TYPES = [
  'Crazy Horse',
  'Nappa',
  'Full Grain',
  'Pull-Up',
] as const;

export const COLOR_OPTIONS = [
  {label: 'Black', hex: '#1C1917', border: '#44403C'},
  {label: 'Brown', hex: '#582F0E', border: '#7F4F24'},
  {label: 'Tan', hex: '#A35D2E', border: '#C08552'},
  {label: 'Walnut Brown', hex: '#3B2314', border: '#5C3821'},
] as const;

export const SORT_OPTIONS = [
  {id: 'terlaris', label: 'Terlaris'},
  {id: 'harga-terendah', label: 'Harga: Terendah ke Tertinggi'},
  {id: 'harga-tertinggi', label: 'Harga: Tertinggi ke Terendah'},
  {id: 'terbaru', label: 'Produk Terbaru'},
] as const;

export interface FilterValues {
  leatherTypes: string[];
  colors: string[];
  priceRange: [number, number];
  sort: string;
}

interface FilterDrawerProps {
  filters: FilterValues;
  onFilterChange: (filters: FilterValues) => void;
  onReset: () => void;
  totalFilteredCount: number;
}

export function FilterDrawer({
  filters,
  onFilterChange,
  onReset,
  totalFilteredCount,
}: FilterDrawerProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [localFilters, setLocalFilters] = React.useState<FilterValues>(filters);

  // Sync local filters when props change
  React.useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const toggleLeather = (type: string) => {
    setLocalFilters((prev) => {
      const exists = prev.leatherTypes.includes(type);
      return {
        ...prev,
        leatherTypes: exists
          ? prev.leatherTypes.filter((t) => t !== type)
          : [...prev.leatherTypes, type],
      };
    });
  };

  const toggleColor = (color: string) => {
    setLocalFilters((prev) => {
      const exists = prev.colors.includes(color);
      return {
        ...prev,
        colors: exists
          ? prev.colors.filter((c) => c !== color)
          : [...prev.colors, color],
      };
    });
  };

  const handlePriceChange = (value: number[]) => {
    if (value.length >= 2) {
      setLocalFilters((prev) => ({
        ...prev,
        priceRange: [value[0], value[1]],
      }));
    }
  };

  const handleApply = () => {
    onFilterChange(localFilters);
    setIsOpen(false);
  };

  const handleLocalReset = () => {
    const defaultFilters: FilterValues = {
      leatherTypes: [],
      colors: [],
      priceRange: [15000, 2500000],
      sort: 'terlaris',
    };
    setLocalFilters(defaultFilters);
    onReset();
    setIsOpen(false);
  };

  const activeCount =
    filters.leatherTypes.length +
    filters.colors.length +
    (filters.priceRange[0] > 15000 || filters.priceRange[1] < 2500000 ? 1 : 0);

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      <DrawerTrigger asChild>
        <button
          type="button"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-none border border-border-strong bg-surface text-text-primary text-xs font-mono uppercase tracking-wider hover:border-accent-cognac transition-colors duration-150 relative cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent-cognac" />
          <span>Filter & Urutkan</span>
          {activeCount > 0 && (
            <span className="min-w-4 h-4 px-1 rounded-none bg-accent-cognac text-white text-[9px] font-mono font-bold flex items-center justify-center -ml-0.5">
              {activeCount}
            </span>
          )}
        </button>
      </DrawerTrigger>

      <DrawerContent side="right" className="w-full sm:max-w-md">
        <DrawerHeader className="flex items-center justify-between border-b border-border-subtle py-4 px-6">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-accent-cognac" />
            <DrawerTitle className="font-serif text-lg font-normal text-text-primary">
              Filter Koleksi
            </DrawerTitle>
          </div>
          <DrawerClose asChild>
            <button
              type="button"
              className="p-1.5 rounded-none text-text-tertiary hover:text-text-primary hover:bg-surface-elevated transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </DrawerClose>
        </DrawerHeader>

        {/* Scrollable Filter Options */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* 1. Urutkan Berdasarkan (Sort) */}
          <div>
            <h4 className="text-xs uppercase font-mono tracking-wider font-semibold text-text-primary mb-3">
              Urutkan Berdasarkan
            </h4>
            <div className="grid grid-cols-1 gap-2">
              {SORT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    setLocalFilters((prev) => ({...prev, sort: opt.id}))
                  }
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-none border text-xs sm:text-sm text-left transition-all duration-150 cursor-pointer ${
                    localFilters.sort === opt.id
                      ? 'border-accent-cognac bg-accent-cognac/5 font-medium text-text-primary'
                      : 'border-border-subtle bg-surface hover:bg-surface-elevated text-text-secondary'
                  }`}
                >
                  <span>{opt.label}</span>
                  {localFilters.sort === opt.id && (
                    <Check className="w-4 h-4 text-accent-cognac" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Jenis Kulit (Leather Type) */}
          <div className="pt-4 border-t border-border-subtle/70">
            <h4 className="text-xs uppercase font-mono tracking-wider font-semibold text-text-primary mb-3">
              Jenis Kulit Asli
            </h4>
            <div className="flex flex-wrap gap-2">
              {LEATHER_TYPES.map((type) => {
                const isSelected = localFilters.leatherTypes.includes(type);
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => toggleLeather(type)}
                    className={`px-3.5 py-2 rounded-none text-xs font-mono uppercase tracking-wider border transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? 'border-accent-cognac bg-accent-cognac text-white shadow-xs'
                        : 'border-border-strong bg-surface text-text-secondary hover:border-accent-cognac hover:text-text-primary'
                    }`}
                  >
                    {type} Leather
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Pilihan Warna (Color Swatches) */}
          <div className="pt-4 border-t border-border-subtle/70">
            <h4 className="text-xs uppercase font-mono tracking-wider font-semibold text-text-primary mb-3">
              Pilihan Warna
            </h4>
            <div className="grid grid-cols-2 gap-2.5">
              {COLOR_OPTIONS.map((col) => {
                const isSelected = localFilters.colors.includes(col.label);
                return (
                  <button
                    key={col.label}
                    type="button"
                    onClick={() => toggleColor(col.label)}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-none border text-xs text-left transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? 'border-accent-cognac bg-accent-cognac/5 font-medium text-text-primary ring-1 ring-accent-cognac'
                        : 'border-border-subtle bg-surface hover:bg-surface-elevated text-text-secondary'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-none shrink-0 border"
                      style={{
                        backgroundColor: col.hex,
                        borderColor: col.border,
                      }}
                    />
                    <span className="truncate">{col.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Rentang Harga (Price Range Dual Slider) */}
          <div className="pt-4 border-t border-border-subtle/70">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs uppercase tracking-wider font-semibold text-text-primary">
                Rentang Harga
              </h4>
            </div>
            <div className="flex items-center justify-between text-xs text-text-secondary font-medium mb-3">
              <span>{formatIDR(localFilters.priceRange[0])}</span>
              <span>-</span>
              <span>{formatIDR(localFilters.priceRange[1])}</span>
            </div>
            <Slider
              min={15000}
              max={2500000}
              step={25000}
              value={localFilters.priceRange}
              onValueChange={handlePriceChange}
              className="py-2"
            />
          </div>
        </div>

        {/* Sticky Action Footer */}
        <div className="border-t border-border-subtle bg-surface p-4 sm:px-6 flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={handleLocalReset}
            className="flex-1"
          >
            <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
            Reset
          </Button>

          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={handleApply}
            className="flex-[2] bg-accent-cognac text-white"
          >
            Terapkan Filter ({totalFilteredCount})
          </Button>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
