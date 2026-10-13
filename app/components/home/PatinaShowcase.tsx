import React, {useRef, useState, useEffect, useMemo} from 'react';
import {useRouteLoaderData} from 'react-router';
import {Pause, Play} from 'lucide-react';
import {getTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';
import patinaPosterUrl from '~/assets/videos/patina-aging-poster.webp?url';

export const PatinaShowcase: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  const rootData = useRouteLoaderData('root') as {
    locale?: {
      language?: string;
    };
  } | undefined;

  const rawLang = rootData?.locale?.language
    ? String(rootData.locale.language).toUpperCase()
    : 'EN';
  const currentLanguage: LanguageCode =
    rawLang === 'ID' ? 'ID' : rawLang === 'AR' ? 'AR' : 'EN';
  const t = getTranslations(currentLanguage).home.patina;

  const phases = useMemo(
    () => [
      {
        roman: 'I',
        duration: t.phase1Duration,
        name: t.phase1Name,
        desc: t.phase1Desc,
      },
      {
        roman: 'II',
        duration: t.phase2Duration,
        name: t.phase2Name,
        desc: t.phase2Desc,
      },
      {
        roman: 'III',
        duration: t.phase3Duration,
        name: t.phase3Name,
        desc: t.phase3Desc,
      },
    ],
    [t],
  );

  // Lazy-load video payload when approaching viewport
  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShouldLoadVideo(true);
          observer.disconnect();
        }
      },
      {rootMargin: '300px'},
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (shouldLoadVideo && videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  }, [shouldLoadVideo]);

  // Gentle Parallax effect on scroll
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (sectionRef.current) {
            const rect = sectionRef.current.getBoundingClientRect();
            const windowH = window.innerHeight;
            // When section is in view
            if (rect.top < windowH && rect.bottom > 0) {
              const progress = (windowH - rect.top) / (windowH + rect.height);
              // Subtle vertical parallax drift (-20px to +20px)
              const offset = (progress - 0.5) * 40;
              setParallaxOffset(offset);
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, {passive: true});
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const togglePlayback = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="patina-evolution"
      className="relative py-20 sm:py-28 bg-[#0E0C0A] text-[#F8F5F0] select-none overflow-hidden"
    >
      {/* 1. Full-Width Responsive Cinematic Video Background with Subtle Parallax */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster={shouldLoadVideo ? patinaPosterUrl : undefined}
          className="w-full h-full object-cover object-center scale-105 will-change-transform"
          style={{
            transform: `translate3d(0, ${parallaxOffset.toFixed(1)}px, 0) scale(1.06)`,
            transition: 'transform 0.1s ease-out',
          }}
          aria-label="Reven Leather - Full-Grain Leather Natural Patina Evolution"
        >
          {shouldLoadVideo && (
            <source src="/videos/patina-aging-bg.mp4" type="video/mp4" />
          )}
        </video>

        {/* Ultra-Light Scrim - Video is bright, colorful & vividly visible! */}
        <div className="absolute inset-0 bg-black/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0C0A]/80 via-transparent to-[#0E0C0A]/60" />
      </div>

      {/* 2. Floating Video Motion Toggle (Discreet Minimalist) */}
      <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-8 z-20">
        <button
          onClick={togglePlayback}
          aria-label={isPlaying ? t.pause : t.play}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-black/40 hover:bg-black/60 backdrop-blur-md text-[9px] font-mono uppercase tracking-[0.22em] text-neutral-300 hover:text-[#E5BA82] transition-colors duration-300 cursor-pointer select-none group"
        >
          {isPlaying ? (
            <>
              <Pause className="w-2.5 h-2.5 text-[#C29B4A]" />
              <span>{t.pause}</span>
            </>
          ) : (
            <>
              <Play className="w-2.5 h-2.5 text-[#C29B4A] translate-x-0.5" />
              <span>{t.play}</span>
            </>
          )}
        </button>
      </div>

      {/* 3. Foreground Content Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Header: Pure Classical Title */}
        <div className="mb-10 sm:mb-14">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
            {t.title}
          </h2>
          <div className="w-12 h-px bg-[#C29B4A] mx-auto mt-3 shadow-sm" />
        </div>

        {/* Vintage Horizon Timeline - 3 Steps with Pure Hairline & Diamonds (Frameless) */}
        <div className="relative mb-12 sm:mb-14">
          <div className="hidden sm:block absolute top-3 left-[15%] right-[15%] h-px bg-white/25" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6">
            {phases.map((phase) => (
              <div
                key={phase.roman}
                className="flex flex-col items-center space-y-2.5"
              >
                {/* Vintage Diamond Node */}
                <div className="w-6 h-6 flex items-center justify-center bg-black/40 backdrop-blur-xs relative z-10">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#C29B4A]" />
                </div>

                <span className="font-mono text-[10px] tracking-[0.25em] text-[#E5BA82] uppercase font-semibold drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                  {phase.roman} • {phase.duration}
                </span>

                <h3 className="font-serif text-xl sm:text-2xl font-normal text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
                  {phase.name}
                </h3>

                <p className="text-xs text-neutral-200 leading-relaxed font-light max-w-xs drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                  {phase.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Vintage Single-Line Epigram */}
        <div className="pt-6 border-t border-white/20 max-w-lg mx-auto">
          <p className="font-serif italic text-sm sm:text-base text-[#E5BA82] font-light drop-shadow-md">
            {t.quote}
          </p>
        </div>
      </div>
    </section>
  );
};
