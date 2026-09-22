import React from 'react';
import {Link} from 'react-router';
import {SlidersHorizontal, RotateCcw, ArrowRight} from 'lucide-react';
import {Button} from '~/components/ui/Button';

interface EmptyFilterStateProps {
  onReset: () => void;
}

const POPULAR_COLLECTIONS = [
  {title: 'Handbag & Clutch', handle: 'handbag-clutch'},
  {title: 'Sling Bag', handle: 'sling-bag'},
  {title: 'Dompet & Wallet', handle: 'dompet-wallet'},
  {title: 'Ikat Pinggang / Belt', handle: 'ikat-pinggang-belt'},
];

export function EmptyFilterState({onReset}: EmptyFilterStateProps) {
  return (
    <div className="text-center py-16 md:py-24 px-4 bg-surface rounded-none border border-border-subtle my-8 max-w-2xl mx-auto">
      <div className="w-14 h-14 mx-auto rounded-none bg-surface-elevated border border-border-subtle flex items-center justify-center text-text-tertiary mb-5">
        <SlidersHorizontal className="w-6 h-6" />
      </div>

      <h3 className="font-serif text-xl sm:text-2xl text-text-primary font-normal mb-2">
        Tidak Ada Produk Yang Cocok
      </h3>
      <p className="text-text-secondary text-sm max-w-md mx-auto mb-6 font-light leading-relaxed">
        Kombinasi filter yang Anda pilih saat ini tidak menghasilkan produk. Coba ubah rentang harga atau reset filter pencarian Anda.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
        <Button
          onClick={onReset}
          variant="primary"
          size="md"
          className="w-full sm:w-auto rounded-none font-mono uppercase tracking-widest text-xs"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Reset Semua Filter
        </Button>
      </div>

      {/* Quick Category Chips */}
      <div className="pt-6 border-t border-border-subtle/60">
        <p className="text-[10px] uppercase font-mono tracking-widest text-text-tertiary font-semibold mb-3">
          Atau Jelajahi Kategori Populer
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {POPULAR_COLLECTIONS.map((col) => (
            <Link
              key={col.handle}
              to={`/collections/${col.handle}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-none text-[10px] font-mono uppercase tracking-wider bg-surface-elevated text-text-secondary hover:text-accent-cognac hover:border-accent-cognac border border-border-subtle transition-all duration-150"
            >
              <span>{col.title}</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
