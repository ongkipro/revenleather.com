import React, {useState, useRef, useEffect} from 'react';
import {useRouteLoaderData} from 'react-router';
import {Link} from '~/components/ui/LocaleLink';
import {ArrowRight, Play, Pause, ChevronDown} from 'lucide-react';
import {Button} from '~/components/ui/Button';
import {formatMoney} from '~/lib/currency';
import {getTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';
import heroPosterUrl from '~/assets/videos/reven-hero-bg-poster.webp?url';
import heroPosterMobileUrl from '~/assets/videos/reven-hero-bg-poster-mobile.webp?url';

export const HeroBanner: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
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

  const rootData = useRouteLoaderData('root') as {
    locale?: {
      language?: string;
    };
    spotlightProduct?: {
      id: string;
      title: string;
      handle: string;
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
  } | undefined;

  const rawLang = rootData?.locale?.language
    ? String(rootData.locale.language).toUpperCase()
    : 'EN';
  const currentLanguage: LanguageCode =
    rawLang === 'ID' ? 'ID' : rawLang === 'AR' ? 'AR' : 'EN';
  const t = getTranslations(currentLanguage).home.hero;

  const FALLBACK_SPOTLIGHT_PRICES: Record<string, number> = {
    USD: 170,
    IDR: 1380000,
    GBP: 135,
    EUR: 158,
    AUD: 260,
    CAD: 235,
    SGD: 230,
    MYR: 750,
    JPY: 25500,
    AED: 625,
    SAR: 638,
  };

  const spotlight = rootData?.spotlightProduct;
  const spotlightPrice = spotlight?.priceRange?.minVariantPrice?.amount;
  const spotlightCurrency =
    spotlight?.priceRange?.minVariantPrice?.currencyCode ||
    rootData?.localization?.country?.currency?.isoCode ||
    'USD';
  const fallbackPrice =
    FALLBACK_SPOTLIGHT_PRICES[spotlightCurrency.toUpperCase()] ?? 170;
  const formattedSpotlightPrice = spotlightPrice
    ? formatMoney(spotlightPrice, spotlightCurrency)
    : formatMoney(fallbackPrice, spotlightCurrency);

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
    <section className="relative w-full h-[calc(100dvh-2rem)] sm:h-[calc(100dvh-2.25rem)] min-h-[580px] flex items-center justify-center bg-[#0E0C0A] text-white overflow-hidden select-none">
      {/* 1. Full-Width Uncropped Video Background with Explicit High-Priority LCP Poster */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src={heroPosterMobileUrl}
          srcSet={`${heroPosterMobileUrl} 640w, ${heroPosterUrl} 1600w`}
          sizes="100vw"
          alt="Reven Leather - Time to Explore Outdoor Expedition Heritage"
          width={1600}
          height={900}
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
        />
        {shouldLoadVideo && (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="none"
            poster={heroPosterUrl}
            className="relative w-full h-full object-cover object-center scale-[1.01] transition-transform duration-1000"
            aria-label="Reven Leather - Time to Explore Outdoor Expedition Heritage Video"
          >
            <source src="/videos/reven-hero-bg.mp4" type="video/mp4" />
          </video>
        )}

        {/* Dual Cinematic Scrim Overlays - Lighter & crystal clear for video appreciation */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0E0C0A]/85 via-transparent to-[#0E0C0A]/80" />
      </div>

      {/* 2. Ambient Motion Control (Bottom Left - Borderless Flat Smoked Glass) */}
      <div className="absolute bottom-5 left-5 lg:bottom-8 lg:left-8 z-20">
        <button
          onClick={togglePlayback}
          aria-label={isPlaying ? t.pause : t.play}
          className="inline-flex items-center gap-2 px-3 py-2 bg-black/40 hover:bg-black/60 backdrop-blur-md text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.25em] text-neutral-300 hover:text-[#E5BA82] transition-colors duration-300 cursor-pointer select-none group"
        >
          {isPlaying ? (
            <>
              <Pause className="w-3 h-3 text-[#C29B4A] group-hover:text-[#E5BA82] transition-colors" />
              <span>{t.pause}</span>
            </>
          ) : (
            <>
              <Play className="w-3 h-3 text-[#C29B4A] group-hover:text-[#E5BA82] transition-colors translate-x-0.5" />
              <span>{t.play}</span>
            </>
          )}
        </button>
      </div>

      {/* 3. Foreground Content Container (Responsive Vertical Balance) */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 lg:pt-28 pb-12 sm:pb-16 text-center flex flex-col items-center justify-center">
        {/* Vintage Hallmark Kicker - Pure Crisp Typography */}
        <div className="text-[#C29B4A] text-[10px] sm:text-xs font-mono tracking-[0.35em] uppercase font-medium mb-5 sm:mb-7">
          <span>{t.kicker}</span>
        </div>

        {/* Main Headline */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight leading-[1.06] sm:leading-[1.04] text-[#F8F5F0] mb-6 sm:mb-9 max-w-4xl">
          {t.headline1} <br />
          <span className="italic font-light text-[#E5BA82]">{t.headline2}</span>
        </h1>

        {/* Single Refined Action CTA */}
        <div className="flex items-center justify-center">
          <Button
            asChild
            variant="primary"
            size="lg"
            className="bg-[#8F4820] hover:bg-[#783915] text-white font-medium rounded-none px-8 sm:px-10 h-12 sm:h-13 tracking-[0.2em] font-mono text-xs uppercase cursor-pointer transition-all duration-300 shadow-xl"
          >
            <Link to="/collections" className="inline-flex items-center justify-center gap-3">
              <span>{t.exploreCta}</span>
              <ArrowRight className="w-4 h-4 text-[#C29B4A]" />
            </Link>
          </Button>
        </div>
      </div>

      {/* 4. Floating Discreet Atelier Spotlight (Bottom Right - Borderless Flat Glass Plaque) */}
      <div className="absolute bottom-5 right-5 lg:bottom-8 lg:right-8 z-20 hidden md:block">
        <Link
          to="/products/osiris-backpack"
          className="inline-flex items-center gap-3.5 bg-black/40 hover:bg-black/60 backdrop-blur-md p-2.5 pr-4 rounded-none transition-all duration-300 group select-none"
        >
          <div className="w-12 h-14 rounded-none overflow-hidden bg-neutral-900 shrink-0">
            <img
              src="https://cdn.shopify.com/s/files/1/0779/4281/6822/files/CcpurweM3sJIneCcpxlLLzFFiUn52QiuP800AFWXsA.jpg?v=1789990837&width=120&format=webp"
              alt="Osiris Backpack in Heritage Crazy Horse Leather"
              width={48}
              height={56}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
          </div>
          <div className="text-left space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-mono tracking-[0.2em] text-[#C29B4A] uppercase font-semibold">
                {t.inFilm}
              </span>
              <span className="text-white/20 text-[10px]">•</span>
              <span className="text-[11px] font-mono text-[#E5BA82] font-semibold">
                {formattedSpotlightPrice}
              </span>
            </div>
            <h4 className="font-serif text-sm font-normal text-[#F8F5F0] group-hover:text-[#E5BA82] transition-colors leading-tight">
              Osiris Backpack
            </h4>
            <p className="text-[10px] text-neutral-400 font-light">
              {t.spotlightMaterial}
            </p>
          </div>
          <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#E5BA82] transform group-hover:translate-x-1 transition-all duration-300 ml-1.5 shrink-0" />
        </Link>
      </div>

      {/* 5. Interactive Scroll Indicator (Mobile & Desktop - Atelier Horizon Line & Indicator) */}
      <button
        type="button"
        onClick={() => {
          const nextSection = document.getElementById('collections-grid') || document.querySelector('section:nth-of-type(2)');
          if (nextSection) {
            nextSection.scrollIntoView({behavior: 'smooth'});
          } else {
            window.scrollTo({top: window.innerHeight * 0.9, behavior: 'smooth'});
          }
        }}
        aria-label={t.scrollToExplore}
        className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer group outline-none select-none transition-transform duration-300 hover:translate-y-0.5"
      >
        {/* Minimalist Architectural Hairline Indicator */}
        <div className="w-px h-7 bg-white/25 group-hover:bg-[#C29B4A] transition-colors relative overflow-hidden">
          <div className="w-full h-2.5 bg-[#C29B4A] animate-scroll-wheel" />
        </div>

        {/* Text & Down Indicator */}
        <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
          <span className="text-[8.5px] sm:text-[9.5px] font-mono tracking-[0.28em] uppercase text-neutral-300 group-hover:text-white transition-colors">
            {t.scrollToExplore}
          </span>
          <ChevronDown className="w-3 h-3 text-[#C29B4A] animate-gentle-bounce shrink-0" />
        </div>
      </button>
    </section>
  );
};
