import React, {useRef, useState, useEffect} from 'react';
import {Link} from '~/components/ui/LocaleLink';
import {ArrowRight, Compass} from 'lucide-react';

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

const LEATHER_STORY_SCENES: LeatherStoryScene[] = [
  {
    id: 'crazy-horse',
    code: '01',
    title: 'Crazy Horse Leather',
    historicalEra: '19TH-CENTURY EXPEDITION SADDLERY HERITAGE',
    tagline: 'Rugged Character with a Rich Vintage Patina',
    story:
      'Born from the saddlery traditions of 19th-century explorers, full-grain cowhides are steeped in specialized natural oils and waxes. This infusion imparts organic water resistance, while daily scuffs and creases develop an iconic pull-up effect — deepening into an antique, glossy patina through years of exploration.',
    specs: {
      thickness: '1.6 — 1.8 mm',
      finish: 'Waxed Pull-Up',
      touch: 'Velvety Matte to Glossy Patina',
    },
    workshopCare: 'Condition with beeswax leather balm every 3–6 months.',
    image: '/images/leather/crazy-horse.webp',
    linkText: 'Explore Crazy Horse Pieces',
    linkUrl: '/collections/handbag-clutch',
  },
  {
    id: 'full-grain',
    code: '02',
    title: 'Full Grain Leather',
    historicalEra: 'HIGHEST NATURAL FIBER PURITY WITHOUT SANDING',
    tagline: 'The Strongest Unaltered Layer with Dense Collagen Fibers',
    story:
      'Following the world\'s oldest artisanal leathercraft traditions, the uppermost layer of the hide remains completely unbuffed and uncorrected. Natural pores and organic grain patterns stand as undeniable hallmarks of authenticity. Its exceptional collagen density guarantees structural stability and decades of mechanical resilience.',
    specs: {
      thickness: '1.8 — 2.0 mm',
      finish: 'Natural Grain Aniline',
      touch: 'Substantial, Rich & Structured',
    },
    workshopCare: 'Clean with a damp cloth, then apply pure leather conditioner.',
    image: '/images/leather/full-grain.webp',
    linkText: 'Discover Full-Grain Craft',
    linkUrl: '/collections/backpack-tas-ransel',
  },
  {
    id: 'nappa',
    code: '03',
    title: 'Nappa Leather',
    historicalEra: 'MODERN CONTINENTAL ATELIER REFINEMENT',
    tagline: 'Supple & Delicate Handfeel for Formal Elegance',
    story:
      'Originating from drum-dyeing techniques refined for aristocrats in the late 19th century, select hides are milled to achieve extraordinary softness without compromising structural fiber density. It yields sleek, uniform micro-pores that feel silky in the hand — refined luxury for modern formal carry.',
    specs: {
      thickness: '1.4 — 1.6 mm',
      finish: 'Smooth Drum-Dyed',
      touch: 'Supple & Ultra-Soft',
    },
    workshopCare: 'Apply protective leather cream to maintain fiber hydration.',
    image: '/images/leather/nappa.webp',
    linkText: 'Experience Milled Nappa',
    linkUrl: '/collections/sling-bag',
  },
];

export const ScrollingHeroImages: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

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

  const totalScenes = LEATHER_STORY_SCENES.length;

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
        {LEATHER_STORY_SCENES.map((scene, idx) => {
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
              <img
                src={scene.image}
                alt={`${scene.title} - ${scene.tagline}`}
                width={1440}
                height={810}
                loading="lazy"
                className="w-full h-full object-cover object-center transform will-change-transform"
                style={{
                  transform: `scale(${scale.toFixed(4)})`,
                  transition: 'transform 0.15s ease-out',
                }}
              />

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
            Three Signatures of Authentic Leather • Reven Atelier
          </span>
        </div>

        {/* Top-Right Historical Chronicle Compass */}
        <div className="absolute top-6 right-6 sm:top-10 sm:right-10 z-20 hidden sm:flex items-center gap-2 text-neutral-400">
          <Compass className="w-3.5 h-3.5 text-[#C29B4A]" />
          <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-neutral-300">
            Historical Story
          </span>
        </div>

        {/* Foreground Content: Smoothly Rising & Fading Historical Stories */}
        <div className="relative z-20 max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 text-center pointer-events-none">
          {LEATHER_STORY_SCENES.map((scene, idx) => {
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
                      Grain Thickness
                    </span>
                    <span className="font-mono text-[#E5BA82] font-medium">
                      {scene.specs.thickness}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2.5 text-[11px] sm:text-xs">
                    <span className="text-neutral-400 font-mono uppercase tracking-wider">
                      Finishing Formulation
                    </span>
                    <span className="font-mono text-white font-medium">
                      {scene.specs.finish}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2.5 text-[11px] sm:text-xs">
                    <span className="text-neutral-400 font-mono uppercase tracking-wider">
                      Tactile Feel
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
                    <ArrowRight className="w-4 h-4 text-[#C29B4A] group-hover:text-[#E5BA82] transform group-hover:translate-x-1.5 transition-all duration-300 ease-out" />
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
            {LEATHER_STORY_SCENES.map((scene, idx) => {
              const slotSize = 1 / totalScenes;
              const slotStart = idx * slotSize;
              const slotEnd = (idx + 1) * slotSize;
              const isActive =
                scrollProgress >= slotStart - 0.05 && scrollProgress <= slotEnd + 0.05;

              return (
                <button
                  key={`btn-${scene.id}`}
                  onClick={() => scrollToChapter(idx)}
                  className={`flex items-center gap-2 text-left cursor-pointer transition-all duration-300 outline-none group ${
                    isActive ? 'text-[#E5BA82]' : 'text-white/40 hover:text-white/80'
                  }`}
                  aria-label={`Navigate to chapter ${scene.title}`}
                >
                  <span
                    className={`w-1.5 h-1.5 rotate-45 transition-colors ${
                      isActive ? 'bg-[#C29B4A]' : 'bg-white/20 group-hover:bg-white/50'
                    }`}
                  />
                  <span className="text-[10px] sm:text-xs font-mono tracking-[0.2em] uppercase font-semibold">
                    {scene.code}
                  </span>
                  <span className="hidden md:inline text-[9px] font-mono tracking-wider uppercase text-neutral-300">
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
