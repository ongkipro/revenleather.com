import React from 'react';
import {Link} from 'react-router';
import {ArrowRight} from 'lucide-react';
import {Heading} from '~/components/ui/Heading';
import {COLLECTIONS_NAV} from '~/lib/navigation';
import type {CollectionNavItem} from '~/lib/navigation';

interface CollectionCardProps {
  collection: CollectionNavItem;
  archiveNumber: string;
}

const CollectionCard: React.FC<CollectionCardProps> = ({
  collection,
  archiveNumber,
}) => {
  return (
    <Link
      to={`/collections/${collection.handle}`}
      className="group flex flex-col bg-transparent"
    >
      {/* 1:1 Aspect Ratio Photo Container - Clean Borderless Luxury */}
      <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-[#F5F2ED] shadow-sm group-hover:shadow-xl transition-all duration-700">
        <img
          src={collection.image}
          alt={collection.title}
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
            {collection.count} Produk
          </span>
        </div>

        {/* Bottom Title & Action Inside Frame */}
        <div className="absolute bottom-5 left-5 right-5 z-10 flex items-end justify-between">
          <div className="space-y-1 pr-2">
            <h3 className="font-serif text-xl sm:text-2xl font-normal text-white tracking-wide group-hover:text-[#E5BA82] transition-colors line-clamp-1">
              {collection.title}
            </h3>
            <p className="text-[11px] text-neutral-300 line-clamp-1 font-light">
              {collection.description}
            </p>
          </div>

          <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-accent-cognac group-hover:translate-x-1 transition-all shrink-0 ml-1">
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </Link>
  );
};

export const CollectionsGrid: React.FC = () => {
  // Duplicated set for seamless continuous marquee on desktop
  const marqueeCollections = [...COLLECTIONS_NAV, ...COLLECTIONS_NAV];

  return (
    <section id="collections-grid" className="py-20 lg:py-28 bg-canvas select-none overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Vintage Editorial Hallmark */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 lg:mb-12 gap-4">
          <div className="space-y-2 sm:space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-accent-cognac font-medium">
              Catalogue Archive • Series 2026
            </span>
            <Heading
              variant="h2"
              className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal tracking-tight text-text-primary"
            >
              Koleksi Pilihan Atelier
            </Heading>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 max-w-md">
            <p className="text-text-secondary text-xs sm:text-sm font-light leading-relaxed">
              Setiap kategori dirancang dari grade kulit sapi murni pilihan dengan ketahanan puluhan tahun.
            </p>
            {/* Mobile swipe hint */}
            <span className="md:hidden text-[10px] font-mono uppercase tracking-wider text-[#C29B4A] shrink-0">
              Geser 1 baris →
            </span>
          </div>
        </div>
      </div>

      {/* 1. DESKTOP VIEW: Continuous Horizontal Infinite Marquee (1 Line) */}
      <div className="hidden md:block relative w-full overflow-hidden group/marquee">
        {/* Soft Left & Right Vignette Gradients */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 lg:w-28 bg-gradient-to-r from-[#F8F5F0] to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 lg:w-28 bg-gradient-to-l from-[#F8F5F0] to-transparent z-20" />

        {/* Continuous Flow Track */}
        <div className="animate-collections-marquee py-2">
          {marqueeCollections.map((col, idx) => {
            const rawIndex = (idx % COLLECTIONS_NAV.length) + 1;
            const archiveNumber = String(rawIndex).padStart(2, '0');

            return (
              <div
                key={`${col.handle}-${idx}`}
                className="w-72 lg:w-80 shrink-0 mx-3"
              >
                <CollectionCard
                  collection={col}
                  archiveNumber={archiveNumber}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. MOBILE VIEW: 1-Line Native Horizontal Swipe / Scroll (Kiri Kanan) */}
      <div className="block md:hidden px-4 sm:px-6">
        <div className="flex overflow-x-auto snap-x snap-mandatory scrollbar-none gap-4 pb-4 -mx-4 px-4 touch-pan-x">
          {COLLECTIONS_NAV.map((col, idx) => {
            const archiveNumber = String(idx + 1).padStart(2, '0');

            return (
              <div
                key={col.handle}
                className="w-[74vw] sm:w-[50vw] shrink-0 snap-start"
              >
                <CollectionCard
                  collection={col}
                  archiveNumber={archiveNumber}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
