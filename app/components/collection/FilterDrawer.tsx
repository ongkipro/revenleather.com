import React from 'react';
import {useRouteLoaderData} from 'react-router';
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
import {getCanonicalColorLabel} from '~/lib/colors';
import {useUi} from '~/lib/ui-strings';
import {fill} from '~/lib/translations';

export const LEATHER_TYPES = [
  'Crazy Horse',
  'Nappa',
  'Full Grain',
  'Pull-Up',
] as const;

const LEATHER_LABELS: Record<string, {EN: string; ID: string; AR: string}> = {
  'Crazy Horse': {
    EN: 'Crazy Horse Hide',
    ID: 'Kulit Crazy Horse',
    AR: 'جلد كريزي هورس',
  },
  Nappa: {
    EN: 'Nappa Hide',
    ID: 'Kulit Nappa',
    AR: 'جلد نابا',
  },
  'Full Grain': {
    EN: 'Full Grain Hide',
    ID: 'Kulit Full Grain',
    AR: 'جلد فول غرين',
  },
  'Pull-Up': {
    EN: 'Pull-Up Hide',
    ID: 'Kulit Pull-Up',
    AR: 'جلد بول-أب',
  },
};

export function getLocalizedLeatherLabel(type: string, language?: string): string {
  const lang = (language?.toUpperCase() === 'ID'
    ? 'ID'
    : language?.toUpperCase() === 'AR'
      ? 'AR'
      : 'EN') as 'EN' | 'ID' | 'AR';
  return LEATHER_LABELS[type]?.[lang] || type;
}

export const COLOR_OPTIONS = [
  {key: 'Black', hex: '#1C1917', border: '#44403C'},
  {key: 'Brown', hex: '#5C3317', border: '#7F4F24'},
  {key: 'Tan', hex: '#A35D2E', border: '#C08552'},
  {key: 'Dark Brown', hex: '#3B2314', border: '#5C3821'},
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
  getFilteredCount?: (draft: FilterValues) => number;
  currencyCode?: string;
  minPriceLimit?: number;
  maxPriceLimit?: number;
}

export function FilterDrawer({
  filters,
  onFilterChange,
  onReset,
  totalFilteredCount,
  getFilteredCount,
  currencyCode = 'USD',
  minPriceLimit = 0,
  maxPriceLimit = 200,
}: FilterDrawerProps) {
  const ui = useUi();
  const rootData = useRouteLoaderData('root') as {locale?: {language?: string}} | undefined;
  const lang = rootData?.locale?.language || 'EN';
  const isRTL = lang.toUpperCase() === 'AR';

  const [isOpen, setIsOpen] = React.useState(false);
  const [localFilters, setLocalFilters] = React.useState<FilterValues>(filters);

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

  // 0.5% to 5% of the top price, whatever the currency.
  const priceStep = [5, 50, 500, 5000].find((step) => maxPriceLimit <= step * 200) ?? 25000;

  const clampPrice = (price: number) => Math.min(Math.max(price, minPriceLimit), maxPriceLimit);

  const handlePriceChange = (value: number[]) => {
    if (value.length >= 2) {
      setLocalFilters((prev) => ({
        ...prev,
        // The slider ends on whole steps outside the real bounds; keep the real prices.
        priceRange: [clampPrice(value[0]), clampPrice(value[1])],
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
          className="inline-flex items-center gap-2 min-h-10 px-4 py-2 rounded-none border border-border-strong hover:border-text-primary bg-surface text-text-primary text-xs font-sans font-medium uppercase tracking-[0.14em] transition-colors duration-150 relative cursor-pointer select-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-cognac"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-accent-cognac" />
          <span>{ui.filterSort}</span>
          {activeCount > 0 && (
            <span className="min-w-5 h-5 px-1.5 rounded-none bg-accent-cognac text-white text-xs font-mono tabular-nums font-semibold flex items-center justify-center">
              {activeCount}
            </span>
          )}
        </button>
      </DrawerTrigger>

      <DrawerContent
        side={isRTL ? 'left' : 'right'}
        className="w-full sm:max-w-md bg-canvas border-s border-border-strong"
      >
        <DrawerHeader className="flex items-center justify-between border-b border-border-subtle h-16 px-5 sm:px-6 bg-canvas">
          <DrawerTitle className="font-serif text-xl font-normal flex items-baseline gap-2 text-text-primary">
            <span>{ui.collectionFilters}</span>
            {activeCount > 0 && (
              <span className="text-sm font-sans tabular-nums font-normal text-accent-cognac">
                ({activeCount})
              </span>
            )}
          </DrawerTitle>
          <DrawerClose asChild>
            <button
              type="button"
              aria-label={ui.closeFilters}
              className="w-11 h-11 -me-2 inline-flex items-center justify-center rounded-none text-text-secondary hover:text-text-primary hover:bg-surface-elevated transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-cognac"
            >
              <X className="w-5 h-5" />
            </button>
          </DrawerClose>
        </DrawerHeader>

        {/* Scrollable Filter Options */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-6 py-5 space-y-6 bg-canvas">
          {/* 1. Sort By */}
          <div>
            <h4 className="text-xs uppercase font-sans tracking-[0.16em] font-semibold text-text-muted mb-3">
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
                    className={`flex items-center justify-between min-h-11 px-4 py-2.5 rounded-none border text-xs font-sans uppercase tracking-[0.12em] text-start transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'border-accent-cognac bg-surface-elevated font-semibold text-accent-cognac'
                        : 'border-border-strong bg-surface hover:bg-surface-elevated text-text-primary'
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
          </div>

          {/* 2. Leather Type */}
          <div className="pt-5 border-t border-border-subtle">
            <h4 className="text-xs uppercase font-sans tracking-[0.16em] font-semibold text-text-muted mb-3">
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
                    className={`min-h-10 px-3.5 py-2 rounded-none text-xs font-sans font-medium uppercase tracking-[0.12em] border transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'border-accent-cognac bg-accent-cognac text-white'
                        : 'border-border-strong bg-surface text-text-primary hover:border-text-primary'
                    }`}
                  >
                    {getLocalizedLeatherLabel(type, lang)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Color Palette */}
          <div className="pt-5 border-t border-border-subtle">
            <h4 className="text-xs uppercase font-sans tracking-[0.16em] font-semibold text-text-muted mb-3">
              {ui.colorPalette}
            </h4>
            <div className="grid grid-cols-2 gap-2.5">
              {COLOR_OPTIONS.map((col) => {
                const isSelected = localFilters.colors.includes(col.key);
                return (
                  <button
                    key={col.key}
                    type="button"
                    onClick={() => toggleColor(col.key)}
                    className={`flex items-center gap-2.5 min-h-11 px-3.5 py-2.5 rounded-none border text-xs font-sans uppercase tracking-[0.12em] text-start transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'border-accent-cognac bg-surface-elevated font-semibold text-accent-cognac'
                        : 'border-border-strong bg-surface hover:bg-surface-elevated text-text-primary'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-none shrink-0 border"
                      style={{
                        backgroundColor: col.hex,
                        borderColor: col.border,
                      }}
                    />
                    <span className="truncate">{getCanonicalColorLabel(col.key, lang)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Price Range Dual Slider */}
          <div className="pt-5 border-t border-border-subtle">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs uppercase font-sans tracking-[0.16em] font-semibold text-text-muted">
                {ui.priceRange}
              </h4>
            </div>
            <div className="flex items-center justify-between text-xs text-text-primary font-sans tabular-nums tracking-wide mb-3">
              <span>{formatMoney(localFilters.priceRange[0], currencyCode)}</span>
              <span className="text-text-muted">—</span>
              <span>{formatMoney(localFilters.priceRange[1], currencyCode)}</span>
            </div>
            <Slider
              dir={isRTL ? 'rtl' : 'ltr'}
              min={Math.floor(minPriceLimit / priceStep) * priceStep}
              max={Math.ceil(maxPriceLimit / priceStep) * priceStep}
              step={priceStep}
              value={localFilters.priceRange}
              onValueChange={handlePriceChange}
              className="py-2"
            />
          </div>
        </div>

        {/* Sticky Action Footer */}
        <div className="border-t border-border-subtle bg-canvas p-4 sm:px-6 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] flex items-center gap-3 select-none">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={handleLocalReset}
            className="flex-1"
          >
            <RotateCcw className="w-3.5 h-3.5 me-1.5" />
            {ui.reset}
          </Button>

          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={handleApply}
            className="flex-[2]"
          >
            {fill(ui.applyFilters, {
              count: String(
                getFilteredCount ? getFilteredCount(localFilters) : totalFilteredCount,
              ),
            })}
          </Button>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
