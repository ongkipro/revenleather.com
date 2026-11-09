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
  workshopCare: string;
  image: string;
  linkText: string;
  linkUrl: string;
}

export const ScrollingHeroImages: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [shouldLoadScenes, setShouldLoadScenes] = useState(false);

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
        workshopCare: '',
        image: crazyHorseUrl,
        linkText: t.crazyHorse.linkText,
        linkUrl: '/collections/handbag-clutch',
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
        workshopCare: '',
        image: fullGrainUrl,
        linkText: t.fullGrain.linkText,
        linkUrl: '/collections/backpack-tas-ransel',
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
        workshopCare: '',
        image: nappaUrl,
        linkText: t.nappa.linkText,
        linkUrl: '/collections/sling-bag',
      },
    ],
    [t],
  );

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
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

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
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

  const totalScenes = leatherScenes.length;

  const scrollToChapter = (index: number) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      const targetOffset = (index / (totalScenes - 1)) * totalScrollable;
      const absoluteTop = window.scrollY + rect.top + targetOffset;
      window.scrollTo({top: absoluteTop, behavior: 'smooth'});
    }
  };

  return (
    <section
      ref={containerRef}
      id="scrolling-hero-images"
      className="relative w-full h-[330vh] bg-[#0E0C0A] text-[#F8F5F0] select-none"
    >
      {/* Pinned Viewport Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Full-Width Background Visuals with Soft Zoom & Crossfade */}
        {leatherScenes.map((scene, idx) => {
          const slotSize = 1 / totalScenes;
          const slotStart = idx * slotSize;
          const slotEnd = (idx + 1) * slotSize;

          // Compute smooth background opacity
          let bgOpacity = 0;
          if (idx === 0) {
            if (scrollProgress < slotEnd - 0.08) {
              bgOpacity = 1;
            } else if (scrollProgress <= slotEnd + 0.04) {
              bgOpacity = 1 - (scrollProgress - (slotEnd - 0.08)) / 0.12;
            } else {
              bgOpacity = 0;
            }
          } else if (idx === totalScenes - 1) {
            if (scrollProgress < slotStart - 0.04) {
              bgOpacity = 0;
            } else if (scrollProgress <= slotStart + 0.08) {
              bgOpacity = (scrollProgress - (slotStart - 0.04)) / 0.12;
            } else {
              bgOpacity = 1;
            }
          } else {
            if (scrollProgress < slotStart - 0.04) {
              bgOpacity = 0;
            } else if (scrollProgress <= slotStart + 0.08) {
              bgOpacity = (scrollProgress - (slotStart - 0.04)) / 0.12;
            } else if (scrollProgress < slotEnd - 0.08) {
              bgOpacity = 1;
            } else if (scrollProgress <= slotEnd + 0.04) {
              bgOpacity = 1 - (scrollProgress - (slotEnd - 0.08)) / 0.12;
            } else {
              bgOpacity = 0;
            }
          }
          bgOpacity = Math.max(0, Math.min(1, bgOpacity));

          // Soft cinematic zoom from 1.00 to 1.08 as visitor scrolls through scene
          const sceneProgress = Math.max(0, Math.min(1, (scrollProgress - slotStart) / slotSize));
          const scale = 1.0 + sceneProgress * 0.08;

          return (
            <div
              key={scene.id}
              className="absolute inset-0 pointer-events-none transition-opacity duration-300 ease-out"
              style={{
                opacity: bgOpacity,
                zIndex: bgOpacity > 0 ? 5 : 0,
              }}
            >
              {shouldLoadScenes && (
                <img
                  src={scene.image}
                  alt={`${scene.title} - ${scene.tagline}`}
                  width={1440}
                  height={810}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transform will-change-transform"
                  style={{
                    transform: `scale(${scale.toFixed(4)})`,
                    transition: 'transform 0.15s ease-out',
                  }}
                />
              )}

              {/* Clean Atmospheric Scrim - Background photo is bright, clear & textured! */}
              <div className="absolute inset-0 bg-black/25" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0C0A]/95 via-transparent to-[#0E0C0A]/60" />
            </div>
          );
        })}

        {/* Ambient Top Archive Hallmark */}
        <div className="absolute top-6 left-6 sm:top-10 sm:left-10 z-20 flex items-center gap-3">
          <div className="w-1.5 h-1.5 bg-[#C29B4A] rotate-45" />
          <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.3em] uppercase text-[#E5BA82] font-semibold">
            {t.archiveHallmark}
          </span>
        </div>

        {/* Top-Right Historical Chronicle Compass */}
        <div className="absolute top-6 right-6 sm:top-10 sm:right-10 z-20 hidden sm:flex items-center gap-2 text-neutral-400">
          <Compass className="w-3.5 h-3.5 text-[#C29B4A]" />
          <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-neutral-300">
            {t.historicalStory}
          </span>
        </div>

        {/* Foreground Content: Smoothly Rising & Fading Historical Stories */}
        <div className="relative z-20 max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 text-center pointer-events-none">
          {leatherScenes.map((scene, idx) => {
            const slotSize = 1 / totalScenes;
            const slotStart = idx * slotSize;
            const slotEnd = (idx + 1) * slotSize;

            // Physics calculation for rising & fading text
            let textOpacity = 0;
            let translateY = 36; // Starts below

            if (idx === 0) {
              if (scrollProgress < 0.05) {
                textOpacity = 1;
                translateY = 0;
              } else if (scrollProgress < slotEnd - 0.10) {
                textOpacity = 1;
                translateY = 0;
              } else if (scrollProgress <= slotEnd + 0.02) {
                const exitT = (scrollProgress - (slotEnd - 0.10)) / 0.12;
                textOpacity = 1 - exitT;
                translateY = -exitT * 32; // Rises while fading
              } else {
                textOpacity = 0;
                translateY = -32;
              }
            } else if (idx === totalScenes - 1) {
              if (scrollProgress < slotStart - 0.04) {
                textOpacity = 0;
                translateY = 36;
              } else if (scrollProgress < slotStart + 0.08) {
                const enterT = (scrollProgress - (slotStart - 0.04)) / 0.12;
                textOpacity = enterT;
                translateY = (1 - enterT) * 36; // Rises into place
              } else {
                textOpacity = 1;
                translateY = 0;
              }
            } else {
              if (scrollProgress < slotStart - 0.04) {
                textOpacity = 0;
                translateY = 36;
              } else if (scrollProgress < slotStart + 0.08) {
                const enterT = (scrollProgress - (slotStart - 0.04)) / 0.12;
                textOpacity = enterT;
                translateY = (1 - enterT) * 36;
              } else if (scrollProgress < slotEnd - 0.10) {
                textOpacity = 1;
                translateY = 0;
              } else if (scrollProgress <= slotEnd + 0.02) {
                const exitT = (scrollProgress - (slotEnd - 0.10)) / 0.12;
                textOpacity = 1 - exitT;
                translateY = -exitT * 32;
              } else {
                textOpacity = 0;
                translateY = -32;
              }
            }

            textOpacity = Math.max(0, Math.min(1, textOpacity));

            return (
              <div
                key={`story-${scene.id}`}
                className="transition-opacity duration-300 ease-out will-change-transform"
                style={{
                  display: textOpacity > 0.01 ? 'block' : 'none',
                  opacity: textOpacity,
                  transform: `translate3d(0, ${translateY.toFixed(1)}px, 0)`,
                }}
              >
                {/* Historical Archive Kicker */}
                <div className="inline-flex items-center gap-2.5 mb-3 sm:mb-4">
                  <span className="text-[10px] sm:text-xs font-mono tracking-[0.32em] text-[#C29B4A] uppercase font-semibold">
                    {scene.code} • {scene.historicalEra}
                  </span>
                </div>

                {/* Main Leather Title */}
                <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#F8F5F0] tracking-tight leading-[1.1] mb-4 sm:mb-6 max-w-3xl mx-auto">
                  {scene.title}
                </h2>

                {/* Narrative Historical Story */}
                <p className="text-xs sm:text-sm lg:text-base text-neutral-300 font-light leading-relaxed max-w-2xl mx-auto mb-6 sm:mb-8">
                  {scene.story}
                </p>

                {/* Atelier Specs Hairline Ledger */}
                <div className="max-w-2xl mx-auto mb-6 sm:mb-8 border-y border-white/15 divide-y divide-white/10 text-left bg-black/35 backdrop-blur-sm px-4 sm:px-6 py-1">
                  <div className="flex items-center justify-between py-2.5 text-[11px] sm:text-xs">
                    <span className="text-neutral-400 font-mono uppercase tracking-wider">
                      {t.specsThickness}
                    </span>
                    <span className="font-mono text-[#E5BA82] font-medium">
                      {scene.specs.thickness}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2.5 text-[11px] sm:text-xs">
                    <span className="text-neutral-400 font-mono uppercase tracking-wider">
                      {t.specsFinish}
                    </span>
                    <span className="font-mono text-white font-medium">
                      {scene.specs.finish}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2.5 text-[11px] sm:text-xs">
                    <span className="text-neutral-400 font-mono uppercase tracking-wider">
                      {t.specsTouch}
                    </span>
                    <span className="font-mono text-neutral-200">
                      {scene.specs.touch}
                    </span>
                  </div>
                </div>

                {/* Frameless Action Link with Subtle Hover Animation */}
                <div className="pointer-events-auto inline-block">
                  <Link
                    to={scene.linkUrl}
                    className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-mono tracking-[0.2em] uppercase text-white/90 hover:text-[#E5BA82] transition-colors duration-300 group select-none"
                  >
                    <span>{scene.linkText}</span>
                    <ArrowRight className="w-4 h-4 text-[#C29B4A] group-hover:text-[#E5BA82] transform group-hover:translate-x-1.5 transition-all duration-300 ease-out rtl:-scale-x-100" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Archival HUD & Chapter Stepper (Flat Hairline Ledger) */}
        <div className="absolute bottom-6 sm:bottom-8 inset-x-6 sm:inset-x-12 z-20 flex items-center justify-between pointer-events-auto">
          {/* Chapter Navigation Chips */}
          <div className="flex items-center gap-4 sm:gap-8">
            {leatherScenes.map((scene, idx) => {
              const slotSize = 1 / totalScenes;
              const slotStart = idx * slotSize;
              const slotEnd = (idx + 1) * slotSize;
              const isActive =
                scrollProgress >= slotStart - 0.05 && scrollProgress <= slotEnd + 0.05;

              return (
                <button
                  key={`btn-${scene.id}`}
                  type="button"
                  onClick={() => scrollToChapter(idx)}
                  className={`flex items-center gap-2 text-left cursor-pointer transition-all duration-300 outline-none group ${
                    isActive ? 'text-[#E5BA82]' : 'text-white/40 hover:text-white/80'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rotate-45 transition-colors ${
                      isActive ? 'bg-[#C29B4A]' : 'bg-white/20 group-hover:bg-white/50'
                    }`}
                  />
                  <span className="text-[10px] sm:text-xs font-mono tracking-[0.2em] uppercase font-semibold">
                    {scene.code}
                  </span>
                  <span className="sr-only md:not-sr-only md:inline text-[9px] font-mono tracking-wider uppercase text-neutral-300">
                    {' - '}
                    {scene.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Continuous Hairline Progress Bar */}
          <div className="w-24 sm:w-44 h-px bg-white/20 relative overflow-hidden hidden xs:block">
            <div
              className="absolute inset-y-0 left-0 bg-[#C29B4A] transition-all duration-100 ease-out"
              style={{width: `${(scrollProgress * 100).toFixed(1)}%`}}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
