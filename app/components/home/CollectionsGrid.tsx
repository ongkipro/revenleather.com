import React, {useRef, useState, useEffect} from 'react';
import {useRouteLoaderData} from 'react-router';
import {Link} from '~/components/ui/LocaleLink';
import {ArrowRight} from 'lucide-react';
import {getOptimizedShopifyImage, getShopifySrcSet} from '~/lib/images';
import {getTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';

interface CollectionItem {
  title: string;
  handle: string;
  description: string;
  image: string;
}

interface CollectionCardProps {
  collection: CollectionItem;
  archiveNumber: string;
  shouldLoadImage: boolean;
}

const CollectionCard: React.FC<CollectionCardProps> = ({
  collection,
  archiveNumber,
  shouldLoadImage,
}) => {
  return (
    <Link
      to={`/collections/${collection.handle}`}
      aria-label={collection.title}
      className="group flex flex-col bg-transparent"
    >
      {/* 1:1 Aspect Ratio Photo Container - Clean Borderless Flat Luxury */}
      <div className="relative aspect-square w-full rounded-none overflow-hidden bg-[#F5F2ED] transition-all duration-700">
        {shouldLoadImage && (
          <img
            src={getOptimizedShopifyImage(collection.image, 300)}
            srcSet={getShopifySrcSet(collection.image, [220, 300, 380])}
            sizes="(min-width: 768px) 220px, 42vw"
            alt={collection.title}
            width={400}
            height={400}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        )}
        {/* Subtle Natural Tint Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 group-hover:from-black/85" />

        {/* Top Floating Archive Tag */}
        <div className="absolute top-4 left-4 z-10">
          <span className="text-[10px] font-mono tracking-widest text-[#E5BA82] bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-none uppercase font-medium">
            N° {archiveNumber}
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

          {/* Clean Frameless Arrow with Subtle Hover Animation */}
          <div className="flex items-center text-white/70 group-hover:text-[#E5BA82] transition-colors duration-300 shrink-0 ml-2 mb-1">
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-300 ease-out rtl:-scale-x-100" />
          </div>
        </div>
      </div>
    </Link>
  );
};

export const CollectionsGrid: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [shouldLoadImages, setShouldLoadImages] = useState(false);

  useEffect(() => {
    let loaded = false;
    const triggerLoad = () => {
      if (loaded) return;
      loaded = true;
      setShouldLoadImages(true);
    };

    const events = ['scroll', 'pointermove', 'touchstart', 'keydown'] as const;
    events.forEach((evt) =>
      window.addEventListener(evt, triggerLoad, {once: true, passive: true}),
    );

    let observer: IntersectionObserver | undefined;
    if (sectionRef.current && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            triggerLoad();
            observer?.disconnect();
          }
        },
        {rootMargin: '0px', threshold: 0.1},
      );
      observer.observe(sectionRef.current);
    }

    return () => {
      events.forEach((evt) => window.removeEventListener(evt, triggerLoad));
      observer?.disconnect();
    };
  }, []);

  const rootData = useRouteLoaderData('root') as {
    locale?: {
      language?: string;
    };
    collections?: CollectionItem[];
  } | undefined;

  const rawLang = rootData?.locale?.language
    ? String(rootData.locale.language).toUpperCase()
    : 'EN';
  const currentLanguage: LanguageCode =
    rawLang === 'ID' ? 'ID' : rawLang === 'AR' ? 'AR' : 'EN';
  const t = getTranslations(currentLanguage).home.collections;

  const collections = rootData?.collections || [];
  // Duplicated set for seamless continuous marquee on desktop
  const marqueeCollections = [...collections, ...collections];

  return (
    <section
      ref={sectionRef}
      id="collections-grid"
      className="py-12 sm:py-16 lg:py-20 bg-canvas select-none overflow-hidden"
    >
      {/* Centered Clean Minimalist Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 px-4 sm:px-6">
        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight text-[#1A1614]">
          {t.title}
        </h2>
        <div className="w-12 h-px bg-[#C29B4A]/60 mx-auto mt-3" />
      </div>

      {/* 1. DESKTOP VIEW: Continuous Horizontal Infinite Marquee (1 Line) */}
      <div className="hidden md:block relative w-full overflow-hidden group/marquee">
        {/* Soft Left & Right Vignette Gradients */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 lg:w-28 bg-gradient-to-r from-[#F8F5F0] to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 lg:w-28 bg-gradient-to-l from-[#F8F5F0] to-transparent z-20" />

        {/* Continuous Flow Track */}
        <div className="animate-collections-marquee py-2">
          {marqueeCollections.map((col, idx) => {
            const rawIndex = (idx % collections.length) + 1;
            const archiveNumber = String(rawIndex).padStart(2, '0');

            return (
              <div
                key={`${col.handle}-${idx}`}
                className="w-72 lg:w-80 shrink-0 mx-3"
              >
                <CollectionCard
                  collection={col}
                  archiveNumber={archiveNumber}
                  shouldLoadImage={shouldLoadImages}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. MOBILE VIEW: 1-Line Native Horizontal Swipe / Scroll (Kiri Kanan) */}
      <div className="block md:hidden px-4 sm:px-6">
        <div className="flex overflow-x-auto snap-x snap-mandatory scrollbar-none gap-4 pb-4 -mx-4 px-4 touch-pan-x">
          {collections.map((col, idx) => {
            const archiveNumber = String(idx + 1).padStart(2, '0');

            return (
              <div
                key={col.handle}
                className="w-[74vw] sm:w-[50vw] shrink-0 snap-start"
              >
                <CollectionCard
                  collection={col}
                  archiveNumber={archiveNumber}
                  shouldLoadImage={shouldLoadImages}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
