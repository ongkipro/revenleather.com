import React, {useRef, useState, useEffect} from 'react';
import {Link} from 'react-router';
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
    historicalEra: 'WARISAN PELANA EKSPEDISI ABAD KE-19',
    tagline: 'Karakter Tangguh dengan Efek Patina Vintage',
    story:
      'Lahir dari tradisi penyamakan pelana kuda para penjelajah abad ke-19, lembaran kulit sapi murni utuh ini direndam dalam lilin dan minyak alami (natural waxes). Resapan lilin menghasilkan proteksi hidrofobik natural terhadap percikan air, sementara setiap goresan pemakaian tidak merusaknya, melainkan membangkitkan efek pull-up legendaris yang warnanya bertransformasi semakin gelap, mengilap, dan antik seiring perjalanan hidup Anda.',
    specs: {
      thickness: '1.6 — 1.8 mm',
      finish: 'Waxed Pull-Up',
      touch: 'Velvety Matte to Glossy Patina',
    },
    workshopCare: 'Oleskan leather balm berbahan beeswax setiap 3–6 bulan.',
    image: '/images/leather/crazy-horse.webp',
    linkText: 'Jelajahi Koleksi Crazy Horse',
    linkUrl: '/collections/handbag-clutch',
  },
  {
    id: 'full-grain',
    code: '02',
    title: 'Full Grain Leather',
    historicalEra: 'KEMURNIAN SERAT TERTINGGI TANPA AMPELAS',
    tagline: 'Lapisan Terluar Terkuat dengan Serat Kolagen Terpadat',
    story:
      'Mengikuti kaidah kriya kulit tertua di dunia, lapisan teratas kulit sapi murni ini dipertahankan seutuhnya tanpa proses ampelas (buffing) ataupun lapisan plastik sintetis. Struktur pori dan corak alami yang bernapas menjadi saksi otentisitas mutlak. Kepadatan serat kolagen tertinggi di alam memberikan stabilitas bentuk kokoh dan ketahanan mekanis mutlak terhadap tarikan beban berat puluhan tahun.',
    specs: {
      thickness: '1.8 — 2.0 mm',
      finish: 'Natural Grain Aniline',
      touch: 'Substantial, Rich & Structured',
    },
    workshopCare: 'Bersihkan dengan kain lembap lembut, lalu aplikasikan pelembap kulit murni.',
    image: '/images/leather/full-grain.webp',
    linkText: 'Lihat Mahakarya Full Grain',
    linkUrl: '/collections/backpack-tas-ransel',
  },
  {
    id: 'nappa',
    code: '03',
    title: 'Nappa Leather',
    historicalEra: 'KEMEWAHAN KELAS ATELIER EROPA MODERN',
    tagline: 'Sentuhan Lentur & Lembut untuk Siluet Formal Berkelas',
    story:
      'Bermula dari penemuan teknik penyamakan drum-dyeing khusus di akhir abad ke-19 untuk kaum aristokrat, struktur kulit sapi diproses secara teliti agar mencapai kelembutan sentuhan maksimal tanpa mengorbankan integritas serat murni. Menghadirkan siluet ramping dengan mikro-pori seragam yang selembut sutra saat digenggam tangan — kemewahan harian untuk clutch formal dan cardholder eksekutif modern.',
    specs: {
      thickness: '1.4 — 1.6 mm',
      finish: 'Smooth Drum-Dyed',
      touch: 'Supple & Ultra-Soft',
    },
    workshopCare: 'Gunakan cream pelindung kulit untuk menjaga hidrasi mikro-pori serat.',
    image: '/images/leather/nappa.webp',
    linkText: 'Sentuhan Lembut Nappa',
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
            Tiga Karakter Kulit Asli • Atelier Reven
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
                      Ketebalan Serat
                    </span>
                    <span className="font-mono text-[#E5BA82] font-medium">
                      {scene.specs.thickness}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2.5 text-[11px] sm:text-xs">
                    <span className="text-neutral-400 font-mono uppercase tracking-wider">
                      Formulasi Finishing
                    </span>
                    <span className="font-mono text-white font-medium">
                      {scene.specs.finish}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2.5 text-[11px] sm:text-xs">
                    <span className="text-neutral-400 font-mono uppercase tracking-wider">
                      Sensasi Sentuhan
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
                  aria-label={`Navigasi ke kisah ${scene.title}`}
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
