import React from 'react';
import {Link} from 'react-router';
import {ArrowRight} from 'lucide-react';
import {Heading} from '~/components/ui/Heading';
import {COLLECTIONS_NAV} from '~/lib/navigation';

export const CollectionsGrid: React.FC = () => {
  return (
    <section className="py-20 bg-canvas border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-accent-cognac font-bold">
              Kurasi Mahakarya Kulit
            </span>
            <Heading variant="h2" className="mt-1">
              Koleksi Berdasarkan Kategori
            </Heading>
          </div>
          <p className="text-text-secondary text-sm max-w-md">
            Setiap kategori dibuat dengan spesifikasi ketebalan dan karakter kulit yang disesuaikan untuk fungsi optimal dan ketahanan bertahun-tahun.
          </p>
        </div>

        {/* 10-Tile Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {COLLECTIONS_NAV.map((col, idx) => {
            const isFeatured = idx === 0 || idx === 1; // Handbag & Sling Bag take prominent cards

            return (
              <Link
                key={col.handle}
                to={`/collections/${col.handle}`}
                className={`group relative rounded-2xl overflow-hidden border border-border-subtle hover:border-border-strong hover:shadow-lg transition-all duration-300 flex flex-col justify-end p-6 min-h-[260px] sm:min-h-[300px] bg-surface-elevated ${
                  isFeatured ? 'lg:col-span-2' : ''
                }`}
              >
                {/* Visual Ambient Tone */}
                <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/90 via-surface-dark/40 to-transparent z-10 transition-opacity duration-300 group-hover:from-surface-dark/95" />

                {/* Subdued Texture Pattern */}
                <div className="absolute inset-0 bg-[radial-gradient(#C27E47_1px,transparent_1px)] [background-size:16px_16px] opacity-15 group-hover:scale-105 transition-transform duration-700" />

                {/* Content Overlay */}
                <div className="relative z-20 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-accent-brass font-semibold">
                      {col.count} Produk Aktif
                    </span>
                    <span className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-accent-cognac group-hover:translate-x-1 transition-all">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-medium text-white tracking-tight group-hover:text-accent-brass transition-colors">
                    {col.title}
                  </h3>

                  <p className="text-xs text-neutral-300 line-clamp-2 leading-relaxed">
                    {col.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
