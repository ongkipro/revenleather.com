import React, {useState, useRef, useEffect} from 'react';
import {useRouteLoaderData} from 'react-router';
import {Link} from '~/components/ui/LocaleLink';
import {ArrowRight, Play, Pause} from 'lucide-react';
import {Button} from '~/components/ui/Button';
import {formatMoney} from '~/lib/currency';
import {getTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';
import {getOptimizedShopifyImage} from '~/lib/images';
import heroPosterUrl from '~/assets/videos/reven-hero-bg-poster.webp?url';
import heroPosterMobileUrl from '~/assets/videos/reven-hero-bg-poster-mobile.webp?url';
import heroVideoUrl from '~/assets/videos/reven-hero-bg.mp4?url';

const DEFAULT_SPOTLIGHT_IMG =
  'https://cdn.shopify.com/s/files/1/0779/4281/6822/files/CcpurweM3sJIneCcpxlLLzFFiUn52QiuP800AFWXsA.jpg?v=1789990837';

export const HeroBanner: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsPlaying(false);
      return;
    }

    let loaded = false;
    const triggerVideoLoad = () => {
      if (loaded) return;
      loaded = true;
      setShouldLoadVideo(true);
    };

    const events = ['scroll', 'pointermove', 'touchstart', 'keydown'] as const;
    events.forEach((evt) =>
      window.addEventListener(evt, triggerVideoLoad, {once: true, passive: true}),
    );

    return () => {
      events.forEach((evt) => window.removeEventListener(evt, triggerVideoLoad));
    };
  }, []);

  useEffect(() => {
    if (shouldLoadVideo && videoRef.current) {
      videoRef.current.load();
      if (isPlaying) {
        videoRef.current.play().catch(() => {});
      }
    }
  }, [shouldLoadVideo]);

  const rootData = useRouteLoaderData('root') as
    | {
        locale?: {
          language?: string;
        };
        spotlightProduct?: {
          id: string;
          title: string;
          handle: string;
          featuredImage?: {
            url: string;
            altText?: string | null;
          } | null;
          priceRange: {
            minVariantPrice: {
              amount: string;
              currencyCode: string;
            };
          };
        } | null;
        localization?: {
          country?: {
            currency?: {
              isoCode?: string;
            };
          };
        } | null;
      }
    | undefined;

  const rawLang = rootData?.locale?.language
    ? String(rootData.locale.language).toUpperCase()
    : 'EN';
  const currentLanguage: LanguageCode =
    rawLang === 'ID' ? 'ID' : rawLang === 'AR' ? 'AR' : 'EN';
  const t = getTranslations(currentLanguage).home.hero;

  const spotlight = rootData?.spotlightProduct;
  const spotlightHandle = spotlight?.handle || 'osiris-backpack';
  const spotlightTitle = spotlight?.title || 'Osiris Backpack';
  const spotlightThumb = getOptimizedShopifyImage(
    spotlight?.featuredImage?.url || DEFAULT_SPOTLIGHT_IMG,
    140,
  );
  const spotlightPrice = spotlight?.priceRange?.minVariantPrice?.amount;
  const spotlightCurrency =
    spotlight?.priceRange?.minVariantPrice?.currencyCode ||
    rootData?.localization?.country?.currency?.isoCode ||
    'USD';
  const formattedSpotlightPrice = spotlightPrice
    ? formatMoney(spotlightPrice, spotlightCurrency)
    : '';

  const togglePlayback = () => {
    if (!shouldLoadVideo) {
      setShouldLoadVideo(true);
      setIsPlaying(true);
      return;
    }
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  return (
    <section className="relative w-full min-h-[580px] h-[calc(100svh-2.25rem)] flex items-center justify-center bg-[#0E0C0A] text-white overflow-hidden select-none">
      {/* 1. Full-Viewport Video Background with High-Priority LCP Poster */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src={heroPosterMobileUrl}
          srcSet={`${heroPosterMobileUrl} 800w, ${heroPosterUrl} 1600w`}
          sizes="(max-width: 767px) 420px, 100vw"
          alt="Reven Leather — Handcrafted Full-Grain Leather Expedition Goods"
          width={1600}
          height={900}
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {shouldLoadVideo && (
          <video
            ref={videoRef}
            autoPlay={isPlaying}
            loop
            muted
            playsInline
            preload="none"
            poster={heroPosterUrl}
            className="relative w-full h-full object-cover object-center"
            aria-label="Reven Leather workshop and expedition showcase video"
          >
            <source src={heroVideoUrl} type="video/mp4" />
          </video>
        )}

        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0E0C0A]/85 via-black/20 to-[#0E0C0A]/85" />
      </div>

      {/* 2. Foreground Editorial Lockup */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-20 text-center flex flex-col items-center justify-center">
        <div className="text-[#E5BA82] text-xs font-sans tracking-[0.22em] uppercase font-semibold mb-4 sm:mb-6">
          <span>{t.kicker}</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-normal tracking-[-0.015em] leading-[1.05] text-[#F8F5F0] mb-7 sm:mb-9 max-w-4xl">
          {t.headline1} <br />
          <span className="italic font-light text-[#E5BA82]">{t.headline2}</span>
        </h1>

        <div className="flex items-center justify-center">
          <Button
            asChild
            variant="primary"
            size="lg"
            className="bg-accent-cognac hover:bg-[#733918] text-white font-medium rounded-none px-8 sm:px-10 h-12 tracking-[0.16em] font-sans text-xs uppercase cursor-pointer transition-colors duration-200 shadow-lg"
          >
            <Link to="/collections/all" className="inline-flex items-center justify-center gap-3">
              <span>{t.exploreCta}</span>
              <ArrowRight className="w-4 h-4 text-[#E5BA82] rtl:-scale-x-100" />
            </Link>
          </Button>
        </div>
      </div>

      {/* 3. Aligned Bottom Horizon Rail (Motion Control + Atelier Spotlight) */}
      <div className="absolute inset-x-0 bottom-5 sm:bottom-7 z-20 pointer-events-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-end justify-between gap-4">
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? t.pause : t.play}
            className="pointer-events-auto inline-flex items-center gap-2 min-h-10 px-3.5 py-2 bg-[#120F0D]/90 hover:bg-[#120F0D] border border-white/15 text-xs font-sans font-medium uppercase tracking-[0.16em] text-neutral-200 hover:text-[#E5BA82] transition-colors duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C29B4A]"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 text-[#C29B4A]" />
                <span>{t.pause}</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-[#C29B4A]" />
                <span>{t.play}</span>
              </>
            )}
          </button>

          <Link
            to={`/products/${spotlightHandle}`}
            className="pointer-events-auto hidden md:inline-flex items-center gap-3.5 bg-[#120F0D]/90 hover:bg-[#120F0D] border border-white/15 hover:border-[#C29B4A]/50 p-2.5 pe-4 rounded-none transition-colors duration-200 group select-none"
          >
            <div className="w-12 h-14 rounded-none overflow-hidden bg-[#1A1512] shrink-0">
              <img
                src={spotlightThumb}
                alt={spotlight?.featuredImage?.altText || spotlightTitle}
                width={48}
                height={56}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ease-out"
                loading="lazy"
              />
            </div>
            <div className="text-start space-y-0.5">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-sans tracking-[0.14em] text-[#E5BA82] uppercase font-medium">
                  {t.inFilm}
                </span>
                {formattedSpotlightPrice && (
                  <>
                    <span className="text-white/30" aria-hidden="true">•</span>
                    <span className="font-sans tabular-nums text-[#F8F5F0] font-semibold">
                      {formattedSpotlightPrice}
                    </span>
                  </>
                )}
              </div>
              <span className="font-serif text-base font-normal text-[#F8F5F0] group-hover:text-[#E5BA82] transition-colors leading-tight block">
                {spotlightTitle}
              </span>
              <span className="text-xs text-neutral-300 block">
                {t.spotlightMaterial}
              </span>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#E5BA82] group-hover:translate-x-0.5 transition-transform duration-200 ms-1 shrink-0 rtl:-scale-x-100" />
          </Link>
        </div>
      </div>
    </section>
  );
};
