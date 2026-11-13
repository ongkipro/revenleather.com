import React, {useRef, useState, useEffect, useMemo} from 'react';
import {useRouteLoaderData} from 'react-router';
import {Pause, Play} from 'lucide-react';
import {getTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';
import patinaPosterUrl from '~/assets/videos/patina-aging-poster.webp?url';
import patinaVideoUrl from '~/assets/videos/patina-aging-bg.mp4?url';

export const PatinaShowcase: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  const rootData = useRouteLoaderData('root') as
    | {
        locale?: {
          language?: string;
        };
      }
    | undefined;

  const rawLang = rootData?.locale?.language
    ? String(rootData.locale.language).toUpperCase()
    : 'EN';
  const currentLanguage: LanguageCode =
    rawLang === 'ID' ? 'ID' : rawLang === 'AR' ? 'AR' : 'EN';
  const t = getTranslations(currentLanguage).home.patina;

  const phases = useMemo(
    () => [
      {
        id: 'phase-1',
        duration: t.phase1Duration,
        name: t.phase1Name,
        desc: t.phase1Desc,
      },
      {
        id: 'phase-2',
        duration: t.phase2Duration,
        name: t.phase2Name,
        desc: t.phase2Desc,
      },
      {
        id: 'phase-3',
        duration: t.phase3Duration,
        name: t.phase3Name,
        desc: t.phase3Desc,
      },
    ],
    [t],
  );

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsPlaying(false);
    }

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
      if (isPlaying) {
        videoRef.current.play().catch(() => {});
      }
    }
  }, [shouldLoadVideo]);

  const togglePlayback = () => {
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
    <section
      ref={sectionRef}
      id="patina-evolution"
      className="relative py-20 sm:py-28 bg-[#0E0C0A] text-[#F8F5F0] select-none overflow-hidden"
    >
      {/* 1. Full-Width Video Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <video
          ref={videoRef}
          autoPlay={isPlaying}
          muted
          loop
          playsInline
          preload="none"
          poster={shouldLoadVideo ? patinaPosterUrl : undefined}
          className="w-full h-full object-cover object-center"
          aria-label="Reven Leather natural full-grain leather patina aging showcase"
        >
          {shouldLoadVideo && (
            <source src={patinaVideoUrl} type="video/mp4" />
          )}
        </video>

        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0C0A]/90 via-black/30 to-[#0E0C0A]/75" />
      </div>

      {/* 2. Discreet Video Motion Toggle (Opaque Plaque) */}
      <div className="absolute bottom-5 end-5 sm:bottom-6 sm:end-8 z-20">
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? t.pause : t.play}
          className="inline-flex items-center gap-2 min-h-9 px-3.5 py-2 bg-[#120F0D]/90 hover:bg-[#120F0D] border border-white/15 text-xs font-sans font-medium uppercase tracking-[0.16em] text-neutral-200 hover:text-[#E5BA82] transition-colors duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C29B4A]"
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
      </div>

      {/* 3. Foreground Content Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="mb-10 sm:mb-14">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white tracking-[-0.015em]">
            {t.title}
          </h2>
          <div className="w-12 h-px bg-[#C29B4A] mx-auto mt-3" />
        </div>

        {/* Horizon Timeline — 3 Phases */}
        <div className="relative mb-12 sm:mb-14">
          <div className="hidden sm:block absolute top-3 left-[15%] right-[15%] h-px bg-white/25" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6">
            {phases.map((phase) => (
              <div
                key={phase.id}
                className="flex flex-col items-center space-y-2.5"
              >
                <div className="w-6 h-6 flex items-center justify-center bg-[#120F0D] border border-white/20 relative z-10">
                  <div className="w-2.5 h-2.5 rotate-45 bg-[#C29B4A]" />
                </div>

                <span className="font-sans text-xs tracking-[0.16em] text-[#E5BA82] uppercase font-semibold">
                  {phase.duration}
                </span>

                <h3 className="font-serif text-xl sm:text-2xl font-normal text-white">
                  {phase.name}
                </h3>

                <p className="text-base text-neutral-200 leading-relaxed font-light max-w-xs">
                  {phase.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-white/20 max-w-lg mx-auto">
          <p className="font-serif italic text-base sm:text-lg text-[#E5BA82] font-light">
            {t.quote}
          </p>
        </div>
      </div>
    </section>
  );
};
