import React from 'react';
import {X, RotateCcw, SlidersHorizontal} from 'lucide-react';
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
import {formatMoney} from '~/lib/currency';
import {useUi} from '~/lib/ui-strings';
import {fill} from '~/lib/translations';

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
  {id: 'featured', label: 'Featured', key: 'sortFeatured'},
  {id: 'price-low-high', label: 'Price: Low to High', key: 'sortPriceAsc'},
  {id: 'price-high-low', label: 'Price: High to Low', key: 'sortPriceDesc'},
  {id: 'newest', label: 'Newest Arrivals', key: 'sortNewest'},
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
  currencyCode?: string;
  minPriceLimit?: number;
  maxPriceLimit?: number;
}

export function FilterDrawer({
  filters,
  onFilterChange,
  onReset,
  totalFilteredCount,
  currencyCode = 'USD',
  minPriceLimit = 0,
  maxPriceLimit = 200,
}: FilterDrawerProps) {
  const ui = useUi();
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
      priceRange: [minPriceLimit, maxPriceLimit],
      sort: 'featured',
    };
    setLocalFilters(defaultFilters);
    onReset();
    setIsOpen(false);
  };

  const activeCount =
    filters.leatherTypes.length +
    filters.colors.length +
    (filters.priceRange[0] > minPriceLimit || filters.priceRange[1] < maxPriceLimit ? 1 : 0);

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      <DrawerTrigger asChild>
        <button
          type="button"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-none border border-[#DCD5C8] hover:border-[#1A1614] bg-[#FAF8F5] text-[#1A1614] text-xs font-mono uppercase tracking-[0.2em] transition-all duration-200 relative cursor-pointer select-none"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#C29B4A]" />
          <span>{ui.filterSort}</span>
          {activeCount > 0 && (
            <span className="min-w-4 h-4 px-1.5 rounded-none bg-[#8F4820] text-white text-[9px] font-mono font-bold flex items-center justify-center">
              {activeCount}
            </span>
          )}
        </button>
      </DrawerTrigger>

      <DrawerContent side="right" className="w-full sm:max-w-md bg-[#FAF8F5] border-l border-[#DCD5C8]">
        <DrawerHeader className="flex items-center justify-between border-b border-[#DCD5C8] py-4 px-6 bg-[#FAF8F5]">
          <div className="flex items-center gap-2.5">
            <SlidersHorizontal className="w-4 h-4 text-[#C29B4A]" />
            <DrawerTitle className="font-serif text-lg font-normal text-[#1A1614]">
              {ui.collectionFilters}
            </DrawerTitle>
          </div>
          <DrawerClose asChild>
            <button
              type="button"
              aria-label={ui.closeFilters}
              className="p-1.5 rounded-none text-[#A69B89] hover:text-[#1A1614] hover:bg-[#EFECE6] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </DrawerClose>
        </DrawerHeader>

        {/* Scrollable Filter Options */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6 bg-[#FAF8F5]">
          {/* 1. Sort By */}
          <div>
            <h4 className="text-[10px] uppercase font-mono tracking-[0.25em] font-semibold text-[#A69B89] mb-3">
              {ui.sortBy}
            </h4>
            <div className="grid grid-cols-1 gap-2">
              {SORT_OPTIONS.map((opt) => {
                const isSelected = localFilters.sort === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setLocalFilters((prev) => ({...prev, sort: opt.id}))
                    }
                    className={`flex items-center justify-between px-4 py-3 rounded-none border text-xs font-mono uppercase tracking-wider text-left transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? 'border-[#8F4820] bg-[#EFECE6] font-semibold text-[#8F4820]'
                        : 'border-[#DCD5C8] bg-[#FAF8F5] hover:bg-[#F2EEE6] text-[#1A1614]'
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
          </div>

          {/* 2. Leather Type */}
          <div className="pt-5 border-t border-[#DCD5C8]/70">
            <h4 className="text-[10px] uppercase font-mono tracking-[0.25em] font-semibold text-[#A69B89] mb-3">
              {ui.leatherType}
            </h4>
            <div className="flex flex-wrap gap-2">
              {LEATHER_TYPES.map((type) => {
                const isSelected = localFilters.leatherTypes.includes(type);
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => toggleLeather(type)}
                    className={`px-3.5 py-2.5 rounded-none text-xs font-mono uppercase tracking-wider border transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? 'border-[#8F4820] bg-[#8F4820] text-white shadow-xs'
                        : 'border-[#DCD5C8] bg-[#FAF8F5] text-[#1A1614] hover:border-[#1A1614]'
                    }`}
                  >
                    {type} Leather
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Color Palette */}
          <div className="pt-5 border-t border-[#DCD5C8]/70">
            <h4 className="text-[10px] uppercase font-mono tracking-[0.25em] font-semibold text-[#A69B89] mb-3">
              {ui.colorPalette}
            </h4>
            <div className="grid grid-cols-2 gap-2.5">
              {COLOR_OPTIONS.map((col) => {
                const isSelected = localFilters.colors.includes(col.label);
                return (
                  <button
                    key={col.label}
                    type="button"
                    onClick={() => toggleColor(col.label)}
                    className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-none border text-xs font-mono uppercase tracking-wider text-left transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? 'border-[#8F4820] bg-[#EFECE6] font-semibold text-[#8F4820]'
                        : 'border-[#DCD5C8] bg-[#FAF8F5] hover:bg-[#F2EEE6] text-[#1A1614]'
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

          {/* 4. Price Range Dual Slider */}
          <div className="pt-5 border-t border-[#DCD5C8]/70">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-[10px] uppercase font-mono tracking-[0.25em] font-semibold text-[#A69B89]">
                {ui.priceRange}
              </h4>
            </div>
            <div className="flex items-center justify-between text-xs text-[#1A1614] font-mono tracking-wider mb-3">
              <span>{formatMoney(localFilters.priceRange[0], currencyCode)}</span>
              <span className="text-[#A69B89]">—</span>
              <span>{formatMoney(localFilters.priceRange[1], currencyCode)}</span>
            </div>
            <Slider
              min={minPriceLimit}
              max={maxPriceLimit}
              step={maxPriceLimit > 10000 ? 25000 : maxPriceLimit > 1000 ? 50 : 5}
              value={localFilters.priceRange}
              onValueChange={handlePriceChange}
              className="py-2"
            />
          </div>
        </div>

        {/* Sticky Action Footer */}
        <div className="border-t border-[#DCD5C8] bg-[#FAF8F5] p-4 sm:px-6 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] flex items-center gap-3 select-none">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={handleLocalReset}
            className="flex-1 rounded-none border border-[#1A1614] bg-transparent text-[#1A1614] hover:bg-[#1A1614] hover:text-[#FAF8F5] font-mono tracking-[0.2em] uppercase text-xs transition-all duration-300"
          >
            <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
            {ui.reset}
          </Button>

          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={handleApply}
            className="flex-[2] rounded-none bg-[#1A1614] hover:bg-[#8F4820] text-white font-mono tracking-[0.2em] uppercase text-xs transition-all duration-300 shadow-xs active:scale-[0.99]"
          >
            {fill(ui.applyFilters, {count: String(totalFilteredCount)})}
          </Button>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
