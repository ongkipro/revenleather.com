import React from 'react';
import {Link} from '~/components/ui/LocaleLink';
import {SlidersHorizontal, RotateCcw, ArrowRight} from 'lucide-react';
import {Button} from '~/components/ui/Button';

interface EmptyFilterStateProps {
  onReset: () => void;
}

const POPULAR_COLLECTIONS = [
  {title: 'Clutches & Pouches', handle: 'handbag-clutch'},
  {title: 'Crossbody & Slings', handle: 'sling-bag'},
  {title: 'Wallets & Cardholders', handle: 'dompet-wallet'},
  {title: 'Leather Belts', handle: 'ikat-pinggang-belt'},
];

export function EmptyFilterState({onReset}: EmptyFilterStateProps) {
  return (
    <div className="text-center py-16 md:py-24 px-6 bg-[#FAF8F5] rounded-none border border-[#DCD5C8] my-8 max-w-2xl mx-auto select-none">
      <div className="w-14 h-14 mx-auto rounded-none bg-[#FAF8F5] border border-[#DCD5C8] flex items-center justify-center text-[#C29B4A] mb-5">
        <SlidersHorizontal className="w-6 h-6" />
      </div>

      <h3 className="font-serif text-xl sm:text-2xl text-[#1A1614] font-normal mb-2">
        No Matching Pieces Found
      </h3>
      <p className="text-[#57534E] text-sm max-w-md mx-auto mb-6 font-light leading-relaxed">
        Your current filter combination yielded no results. Try adjusting the price range or resetting your search filters.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
        <Button
          onClick={onReset}
          variant="primary"
          size="md"
          className="w-full sm:w-auto rounded-none bg-[#1A1614] hover:bg-[#8F4820] text-white font-mono uppercase tracking-[0.2em] text-xs transition-all duration-300 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Reset All Filters
        </Button>
      </div>

      {/* Quick Category Chips */}
      <div className="pt-6 border-t border-[#DCD5C8]/60">
        <p className="text-[10px] uppercase font-mono tracking-[0.25em] text-[#A69B89] font-semibold mb-3">
          Or Explore Curated Collections
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {POPULAR_COLLECTIONS.map((col) => (
            <Link
              key={col.handle}
              to={`/collections/${col.handle}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-none text-[10px] font-mono uppercase tracking-wider bg-[#FAF8F5] text-[#1A1614] hover:text-[#8F4820] hover:border-[#8F4820] border border-[#DCD5C8] transition-all duration-150"
            >
              <span>{col.title}</span>
              <ArrowRight className="w-3 h-3 text-[#C29B4A]" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
