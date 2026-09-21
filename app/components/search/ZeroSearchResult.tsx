import React from 'react';
import {SearchX, MessageCircle, ArrowRight, Sparkles} from 'lucide-react';
import {Button} from '~/components/ui/Button';

interface ZeroSearchResultProps {
  query: string;
  onSelectSuggestion: (keyword: string) => void;
}

const TRENDING_SEARCHES = [
  'Clutch Pria',
  'Tas Laptop Kulit',
  'Dompet Bifold',
  'Ikat Pinggang',
  'Crazy Horse',
  'Sling Bag',
];

export function ZeroSearchResult({
  query,
  onSelectSuggestion,
}: ZeroSearchResultProps) {
  return (
    <div className="py-8 px-4 text-center">
      <div className="w-12 h-12 rounded-full bg-surface-elevated border border-border-subtle flex items-center justify-center mx-auto mb-3 text-text-tertiary">
        <SearchX className="w-6 h-6" />
      </div>

      <h3 className="font-serif text-lg text-text-primary font-normal mb-1">
        Tidak Ditemukan Hasil
      </h3>
      <p className="text-xs text-text-secondary max-w-sm mx-auto mb-5 font-light">
        Tidak ada produk atau koleksi kulit yang cocok dengan kata kunci &ldquo;{query}&rdquo;. Coba periksa ejaan atau gunakan saran pencarian populer di bawah ini.
      </p>

      {/* Trending Search Chips */}
      <div className="mb-6">
        <span className="text-[11px] uppercase tracking-wider font-semibold text-text-tertiary block mb-2.5">
          Pencarian Populer:
        </span>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {TRENDING_SEARCHES.map((keyword) => (
            <button
              key={keyword}
              type="button"
              onClick={() => onSelectSuggestion(keyword)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs bg-surface-elevated text-text-secondary hover:text-accent-cognac hover:border-accent-cognac border border-border-subtle transition-all cursor-pointer"
            >
              <Sparkles className="w-3 h-3 text-accent-cognac" />
              <span>{keyword}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Direct WhatsApp Customer Care Handoff */}
      <div className="pt-4 border-t border-border-subtle/70 max-w-sm mx-auto">
        <p className="text-xs text-text-tertiary mb-2 font-light">
          Mencari model atau ukuran kustom tertentu?
        </p>
        <a
          href="https://wa.me/6281234567890?text=Halo%20Reven%20Leather,%20saya%20mencari%20produk%20kulit%20dengan%20spesifikasi%20khusus"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-emerald-600/10 text-emerald-700 hover:bg-emerald-600/20 text-xs font-semibold border border-emerald-600/20 transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Tanyakan ke CS WhatsApp Reven Leather</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
