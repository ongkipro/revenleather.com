import React from 'react';
import {Link} from 'react-router';
import {COLLECTIONS_NAV} from '~/lib/navigation';
import {ArrowRight, Sparkles} from 'lucide-react';

export interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({isOpen, onClose}) => {
  if (!isOpen) return null;

  return (
    <div
      onMouseLeave={onClose}
      className="absolute top-full left-0 w-full bg-surface/95 backdrop-blur-xl border-b border-border-subtle shadow-xl transition-all duration-300 z-40"
    >
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-border-subtle/60">
          <div>
            <span className="text-xs uppercase tracking-widest text-accent-cognac font-semibold">
              Katalog Eksklusif
            </span>
            <h3 className="font-serif text-2xl text-text-primary mt-1">
              Jelajahi 10 Koleksi Kulit Pilihan
            </h3>
          </div>
          <Link
            to="/collections/handbag-clutch"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-cognac hover:underline uppercase tracking-wider"
          >
            Lihat Semua Koleksi <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {COLLECTIONS_NAV.map((col) => (
            <Link
              key={col.handle}
              to={`/collections/${col.handle}`}
              onClick={onClose}
              className="group p-3 rounded-xl hover:bg-surface-elevated transition-colors"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-serif text-base font-medium text-text-primary group-hover:text-accent-cognac transition-colors">
                  {col.title}
                </span>
                <span className="text-[11px] font-mono text-text-muted bg-canvas px-2 py-0.5 rounded-full border border-border-subtle">
                  {col.count}
                </span>
              </div>
              <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">
                {col.description}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-border-subtle/60 bg-surface-elevated/50 p-4 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-accent-cognac/10 flex items-center justify-center text-accent-cognac">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-medium text-text-primary">
                Personalisasi Hadiah Spesial
              </p>
              <p className="text-xs text-text-secondary">
                Tambahkan grafir nama laser permanen pada setiap tas dan dompet pesanan Anda.
              </p>
            </div>
          </div>
          <Link
            to="/products/grafir-nama"
            onClick={onClose}
            className="text-xs font-medium text-accent-cognac hover:underline whitespace-nowrap"
          >
            Pelajari Layanan Grafir →
          </Link>
        </div>
      </div>
    </div>
  );
};
