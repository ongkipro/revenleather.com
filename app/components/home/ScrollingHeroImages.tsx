import React, {useRef, useState, useEffect, useMemo} from 'react';
import {useRouteLoaderData} from 'react-router';
import {Link} from '~/components/ui/LocaleLink';
import {ArrowRight, Compass} from 'lucide-react';
import {getTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';
import crazyHorseUrl from '~/assets/leather/crazy-horse.webp?url';
import fullGrainUrl from '~/assets/leather/full-grain.webp?url';
import nappaUrl from '~/assets/leather/nappa.webp?url';

interface LeatherStoryScene {
  id: string;
  code: string;
  title: string;
  historicalEra: string;
  tagline: string;
  story: string;
  specs: {
    thickness: string;
    finish: string;
    touch: string;
  };
  image: string;
  linkText: string;
  linkUrl: string;
}

export const ScrollingHeroImages: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [shouldLoadScenes, setShouldLoadScenes] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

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
  const t = getTranslations(currentLanguage).home.leatherStories;

  const leatherScenes: LeatherStoryScene[] = useMemo(
    () => [
      {
        id: 'crazy-horse',
        code: '01',
        title: t.crazyHorse.title,
        historicalEra: t.crazyHorse.era,
        tagline: t.crazyHorse.tagline,
        story: t.crazyHorse.story,
        specs: {
          thickness: '1.6 — 1.8 mm',
          finish: t.crazyHorse.finish,
          touch: t.crazyHorse.touch,
        },
        image: crazyHorseUrl,
        linkText: t.crazyHorse.linkText,
        linkUrl: '/collections/all?leather=Crazy+Horse',
      },
      {
        id: 'full-grain',
        code: '02',
        title: t.fullGrain.title,
        historicalEra: t.fullGrain.era,
        tagline: t.fullGrain.tagline,
        story: t.fullGrain.story,
        specs: {
          thickness: '1.8 — 2.0 mm',
          finish: t.fullGrain.finish,
          touch: t.fullGrain.touch,
        },
        image: fullGrainUrl,
        linkText: t.fullGrain.linkText,
        linkUrl: '/collections/all?leather=Full+Grain',
      },
      {
        id: 'nappa',
        code: '03',
        title: t.nappa.title,
        historicalEra: t.nappa.era,
        tagline: t.nappa.tagline,
        story: t.nappa.story,
        specs: {
          thickness: '1.4 — 1.6 mm',
          finish: t.nappa.finish,
          touch: t.nappa.touch,
        },
        image: nappaUrl,
        linkText: t.nappa.linkText,
        linkUrl: '/collections/all?leather=Nappa',
      },
    ],
    [t],
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoadScenes(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadScenes(true);
          observer.disconnect();
        }
      },
      {rootMargin: '400px'},
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let ticking = false;
    let rafId = 0;

    const updateProgress = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const totalScrollable = rect.height - window.innerHeight;
        if (totalScrollable > 0) {
          const current = -rect.top;
          const progress = Math.max(0, Math.min(1, current / totalScrollable));
          setScrollProgress(progress);
        }
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        rafId = window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, {passive: true});
    window.addEventListener('resize', handleScroll, {passive: true});
    updateProgress();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const totalScenes = leatherScenes.length;

  const activeChapterIndex =
    scrollProgress < 1 / 3 - 0.02
      ? 0
      : scrollProgress < 2 / 3 - 0.02
        ? 1
        : 2;

  const scrollToChapter = (index: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const totalScrollable = rect.height - window.innerHeight;
    if (totalScrollable <= 0) return;
    const targetOffset = (index / (totalScenes - 1)) * totalScrollable;
    const absoluteTop = window.scrollY + rect.top + targetOffset;
    window.scrollTo({
      top: absoluteTop,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      ref={containerRef}
      id="scrolling-hero-images"
      className="relative w-full h-[330svh] bg-[#0E0C0A] text-[#F8F5F0] select-none"
    >
      {/* Pinned Viewport Container */}
      <div className="sticky top-0 h-svh w-full overflow-hidden flex items-center justify-center">
        {/* Full-Width Background Visuals with Soft Zoom & Opacity Crossfade */}
        {leatherScenes.map((scene, idx) => {
          const slotSize = 1 / totalScenes;
          const slotStart = idx * slotSize;

          let bgOpacity = 1;
          if (idx > 0) {
            if (scrollProgress < slotStart - 0.04) {
              bgOpacity = 0;
            } else if (scrollProgress <= slotStart + 0.08) {
              bgOpacity = (scrollProgress - (slotStart - 0.04)) / 0.12;
            } else {
              bgOpacity = 1;
            }
          }
          bgOpacity = Math.max(0, Math.min(1, bgOpacity));

          const sceneProgress = Math.max(
            0,
            Math.min(1, (scrollProgress - slotStart) / slotSize),
          );
          const scale = prefersReducedMotion ? 1 : 1.0 + sceneProgress * 0.08;

          return (
            <div
              key={scene.id}
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                opacity: bgOpacity,
                zIndex: idx + 1,
              }}
            >
              {(shouldLoadScenes || idx === 0) && (
                <img
                  src={scene.image}
                  alt={`${scene.title} — ${scene.tagline}`}
                  width={1440}
                  height={810}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center will-change-transform"
                  style={
                    prefersReducedMotion
                      ? undefined
                      : {
                          transform: `scale(${scale.toFixed(4)})`,
                          transition: 'transform 150ms ease-out',
                        }
                  }
                />
              )}

              {/* Atmospheric Scrim */}
              <div className="absolute inset-0 bg-black/30" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0C0A]/95 via-[#0E0C0A]/35 to-[#0E0C0A]/65" />
            </div>
          );
        })}

        {/* Ambient Top Archive Hallmark (desktop/tablet below fixed 72px header) */}
        <div className="hidden sm:flex absolute top-24 start-10 lg:start-12 z-20 items-center gap-3 pointer-events-none">
          <div className="w-1.5 h-1.5 bg-[#C29B4A] rotate-45" aria-hidden="true" />
          <span className="text-xs font-sans tracking-[0.2em] uppercase text-[#E5BA82] font-semibold">
            {t.archiveHallmark}
          </span>
        </div>

        {/* Top-End Historical Chronicle Compass (below fixed 72px header) */}
        <div className="hidden sm:flex absolute top-24 end-10 lg:end-12 z-20 items-center gap-2 text-neutral-300 pointer-events-none">
          <Compass className="w-3.5 h-3.5 text-[#C29B4A]" aria-hidden="true" />
          <span className="text-xs font-sans tracking-[0.18em] uppercase text-neutral-300">
            {t.historicalStory}
          </span>
        </div>

        {/* Foreground Content: Smoothly Rising & Fading Historical Stories */}
        <div className="relative z-20 w-full max-w-4xl mx-auto px-4 sm:px-10 lg:px-12 pt-16 sm:pt-24 pb-16 sm:pb-20 text-center pointer-events-none grid items-center">
          {leatherScenes.map((scene, idx) => {
            const slotSize = 1 / totalScenes;
            const slotStart = idx * slotSize;
            const slotEnd = (idx + 1) * slotSize;

            let textOpacity = 0;
            let translateY = 36;

            if (idx === 0) {
              if (scrollProgress < slotEnd - 0.1) {
                textOpacity = 1;
                translateY = 0;
              } else if (scrollProgress <= slotEnd - 0.02) {
                const exitT = (scrollProgress - (slotEnd - 0.1)) / 0.08;
                textOpacity = 1 - exitT;
                translateY = -exitT * 32;
              } else {
                textOpacity = 0;
                translateY = -32;
              }
            } else if (idx === totalScenes - 1) {
              if (scrollProgress < slotStart - 0.02) {
                textOpacity = 0;
                translateY = 36;
              } else if (scrollProgress < slotStart + 0.08) {
                const enterT = (scrollProgress - (slotStart - 0.02)) / 0.1;
                textOpacity = enterT;
                translateY = (1 - enterT) * 36;
              } else {
                textOpacity = 1;
                translateY = 0;
              }
            } else {
              if (scrollProgress < slotStart - 0.02) {
                textOpacity = 0;
                translateY = 36;
              } else if (scrollProgress < slotStart + 0.08) {
                const enterT = (scrollProgress - (slotStart - 0.02)) / 0.1;
                textOpacity = enterT;
                translateY = (1 - enterT) * 36;
              } else if (scrollProgress < slotEnd - 0.1) {
                textOpacity = 1;
                translateY = 0;
              } else if (scrollProgress <= slotEnd - 0.02) {
                const exitT = (scrollProgress - (slotEnd - 0.1)) / 0.08;
                textOpacity = 1 - exitT;
                translateY = -exitT * 32;
              } else {
                textOpacity = 0;
                translateY = -32;
              }
            }

            textOpacity = Math.max(0, Math.min(1, textOpacity));
            const effectiveTranslateY = prefersReducedMotion ? 0 : translateY;
            const isPrimaryCta = idx === activeChapterIndex && textOpacity > 0.01;

            return (
              <div
                key={`story-${scene.id}`}
                aria-hidden={isPrimaryCta ? undefined : true}
                className="col-start-1 row-start-1 will-change-transform"
                style={{
                  display: textOpacity > 0.01 ? 'block' : 'none',
                  opacity: textOpacity,
                  transform: prefersReducedMotion
                    ? undefined
                    : `translate3d(0, ${effectiveTranslateY.toFixed(1)}px, 0)`,
                }}
              >
                {/* Historical Archive Kicker */}
                <div className="inline-flex items-center gap-2.5 mb-2.5 sm:mb-4">
                  <span className="text-xs font-sans tracking-[0.22em] text-[#E5BA82] uppercase font-semibold">
                    {scene.code} • {scene.historicalEra}
                  </span>
                </div>

                {/* Main Leather Title */}
                <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#F8F5F0] tracking-[-0.015em] leading-[1.1] mb-3 sm:mb-6 max-w-3xl mx-auto">
                  {scene.title}
                </h2>

                {/* Narrative Historical Story */}
                <p className="text-sm sm:text-base text-neutral-200 font-light leading-relaxed max-w-2xl mx-auto mb-4 sm:mb-8">
                  {scene.story}
                </p>

                {/* Atelier Specs Hairline Ledger */}
                <div className="max-w-2xl mx-auto mb-4 sm:mb-8 border-y border-white/15 divide-y divide-white/10 text-start bg-[#120F0D]/80 px-4 sm:px-6 py-1">
                  <div className="flex items-center justify-between gap-4 py-2 sm:py-2.5 text-xs">
                    <span className="text-neutral-300 font-sans uppercase tracking-[0.14em]">
                      {t.specsThickness}
                    </span>
                    <span className="font-mono tabular-nums text-[#E5BA82] font-medium" dir="ltr">
                      {scene.specs.thickness}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-2 sm:py-2.5 text-xs">
                    <span className="text-neutral-300 font-sans uppercase tracking-[0.14em]">
                      {t.specsFinish}
                    </span>
                    <span className="font-sans text-white font-medium text-end">
                      {scene.specs.finish}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-2 sm:py-2.5 text-xs">
                    <span className="text-neutral-300 font-sans uppercase tracking-[0.14em]">
                      {t.specsTouch}
                    </span>
                    <span className="font-sans text-neutral-200 text-end">
                      {scene.specs.touch}
                    </span>
                  </div>
                </div>

                {/* Frameless Action Link with Subtle Hover Animation */}
                <div
                  className={`inline-block ${
                    isPrimaryCta ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                >
                  <Link
                    to={scene.linkUrl}
                    tabIndex={isPrimaryCta ? undefined : -1}
                    aria-hidden={isPrimaryCta ? undefined : true}
                    className="inline-flex items-center gap-2.5 min-h-11 px-2 text-xs sm:text-sm font-sans font-medium tracking-[0.18em] uppercase text-[#F8F5F0] hover:text-[#E5BA82] transition-colors duration-200 group select-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C29B4A]"
                  >
                    <span>{scene.linkText}</span>
                    <ArrowRight
                      className="w-4 h-4 text-[#E5BA82] group-hover:translate-x-1.5 rtl:group-hover:-translate-x-1.5 transition-transform duration-300 ease-out rtl:-scale-x-100"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Archival HUD & Chapter Stepper */}
        <div className="absolute bottom-3 sm:bottom-8 inset-x-4 sm:inset-x-12 z-20 flex items-center justify-between gap-4 pointer-events-auto">
          {/* Chapter Navigation Chips */}
          <div className="flex items-center gap-2 sm:gap-6">
            {leatherScenes.map((scene, idx) => {
              const isActive = idx === activeChapterIndex;

              return (
                <button
                  key={`btn-${scene.id}`}
                  type="button"
                  onClick={() => scrollToChapter(idx)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`inline-flex items-center gap-2 min-h-11 px-2 text-start cursor-pointer transition-colors duration-200 outline-none focus-visible:ring-1 focus-visible:ring-[#C29B4A] group ${
                    isActive ? 'text-[#E5BA82]' : 'text-white/50 hover:text-white/85'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rotate-45 transition-colors duration-200 ${
                      isActive ? 'bg-[#C29B4A]' : 'bg-white/25 group-hover:bg-white/55'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-mono tabular-nums tracking-[0.16em] uppercase font-semibold">
                    {scene.code}
                  </span>
                  <span className="sr-only md:not-sr-only md:inline text-xs font-sans tracking-[0.12em] uppercase text-neutral-300">
                    {' — '}
                    {scene.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Continuous Hairline Progress Bar */}
          <div
            className="w-20 sm:w-44 h-px bg-white/20 relative overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="absolute inset-y-0 start-0 bg-[#C29B4A] transition-[width] duration-150 ease-out"
              style={{width: `${(scrollProgress * 100).toFixed(1)}%`}}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
