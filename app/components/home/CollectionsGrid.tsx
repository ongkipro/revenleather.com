import React from 'react';
import {Link} from 'react-router';
import {ArrowRight} from 'lucide-react';
import {Heading} from '~/components/ui/Heading';
import {COLLECTIONS_NAV} from '~/lib/navigation';

export const CollectionsGrid: React.FC = () => {
  return (
    <section id="collections-grid" className="py-20 lg:py-28 bg-canvas select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Vintage Editorial Hallmark */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 lg:mb-16 gap-6">
          <div className="space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-accent-cognac font-medium">
              Catalogue Archive • Series 2026
            </span>
            <Heading variant="h2" className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal tracking-tight text-text-primary">
              Koleksi Pilihan Atelier
            </Heading>
          </div>
          <p className="text-text-secondary text-sm sm:text-base max-w-md font-light leading-relaxed">
            Setiap kategori dirancang dari grade kulit sapi murni pilihan dengan ketebalan dan karakter spesifik untuk ketahanan puluhan tahun.
          </p>
        </div>

        {/* Modern Vintage Collection Grid - Clean Borderless with Aspect Ratio Simplicity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {COLLECTIONS_NAV.map((col, idx) => {
            const archiveNumber = String(idx + 1).padStart(2, '0');

            return (
              <Link
                key={col.handle}
                to={`/collections/${col.handle}`}
                className="group flex flex-col bg-transparent"
              >
                {/* 1:1 Aspect Ratio Photo Container - Clean Borderless */}
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-[#F5F2ED] shadow-sm group-hover:shadow-xl transition-all duration-700">
                  <img
                    src={col.image}
                    alt={col.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {/* Subtle Natural Tint Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 group-hover:from-black/85" />

                  {/* Top Floating Archive Tag */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <span className="text-[10px] font-mono tracking-widest text-[#E5BA82] bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full uppercase font-medium">
                      N° {archiveNumber}
                    </span>
                    <span className="text-[10px] font-mono tracking-wider text-white/90 bg-white/15 backdrop-blur-md px-2.5 py-1 rounded-full">
                      {col.count} Produk
                    </span>
                  </div>

                  {/* Bottom Title & Action Inside Frame */}
                  <div className="absolute bottom-5 left-5 right-5 z-10 flex items-end justify-between">
                    <div className="space-y-1">
                      <h3 className="font-serif text-xl sm:text-2xl font-normal text-white tracking-wide group-hover:text-[#E5BA82] transition-colors">
                        {col.title}
                      </h3>
                      <p className="text-[11px] text-neutral-300 line-clamp-1 font-light">
                        {col.description}
                      </p>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-accent-cognac group-hover:translate-x-1 transition-all shrink-0 ml-2">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
