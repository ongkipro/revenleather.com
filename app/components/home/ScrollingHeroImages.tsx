import React, {useState, useMemo, useRef} from 'react';
import {useRouteLoaderData} from 'react-router';
import {Link} from '~/components/ui/LocaleLink';
import {ArrowRight} from 'lucide-react';
import {getTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';
import crazyHorseUrl from '~/assets/leather/crazy-horse.webp?url';
import fullGrainUrl from '~/assets/leather/full-grain.webp?url';
import nappaUrl from '~/assets/leather/nappa.webp?url';

interface LeatherStoryScene {
  id: string;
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
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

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

  const activeScene = leatherScenes[activeIndex] || leatherScenes[0];

  const isRtl = currentLanguage === 'AR';

  const selectAndFocusTab = (nextIdx: number) => {
    setActiveIndex(nextIdx);
    tabRefs.current[nextIdx]?.focus();
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const count = leatherScenes.length;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const forward = e.key === 'ArrowRight' ? !isRtl : isRtl;
      const next = forward ? (idx + 1) % count : (idx - 1 + count) % count;
      selectAndFocusTab(next);
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectAndFocusTab(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      selectAndFocusTab(count - 1);
    }
  };

  return (
    <section
      id="atelier-leather-materials"
      className="py-16 sm:py-24 bg-[#120F0D] text-[#F8F5F0] select-none border-y border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header + Accessible Material Switcher Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="space-y-2">
            <span className="text-xs font-sans uppercase tracking-[0.18em] text-[#E5BA82] font-semibold block">
              {t.archiveHallmark}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.015em] text-[#F8F5F0]">
              {activeScene.title}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={t.archiveHallmark}
            className="flex flex-wrap sm:flex-nowrap items-center gap-2 border-b border-white/15 pb-px"
          >
            {leatherScenes.map((scene, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={scene.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`leather-tab-${scene.id}`}
                  type="button"
                  role="tab"
                  tabIndex={isSelected ? 0 : -1}
                  aria-selected={isSelected}
                  aria-controls={`leather-panel-${scene.id}`}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`min-h-11 px-4 py-2.5 text-xs font-sans font-medium uppercase tracking-[0.14em] transition-colors duration-200 cursor-pointer border-b-2 -mb-[2px] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C29B4A] ${
                    isSelected
                      ? 'border-[#C29B4A] text-[#E5BA82] bg-white/[0.04]'
                      : 'border-transparent text-neutral-400 hover:text-white'
                  }`}
                >
                  {scene.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Material Panel — 2-Column Editorial Split */}
        <div
          id={`leather-panel-${activeScene.id}`}
          role="tabpanel"
          aria-labelledby={`leather-tab-${activeScene.id}`}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          {/* Left: Macro Hide Photograph */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1A1512] border border-white/15">
              <img
                src={activeScene.image}
                alt={`${activeScene.title} — ${activeScene.tagline}`}
                width={960}
                height={720}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center transition-opacity duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#120F0D]/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 start-4 end-4 flex items-center justify-between gap-2">
                <span className="text-xs font-sans uppercase tracking-[0.16em] text-[#E5BA82] bg-[#120F0D]/90 px-3 py-1.5 font-medium">
                  {activeScene.historicalEra}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Story, Technical Ledger & Direct Filtered Collection Handoff */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
            <p className="text-base sm:text-lg text-neutral-200 font-light leading-relaxed">
              {activeScene.story}
            </p>

            <div className="border-y border-white/15 divide-y divide-white/10 bg-[#1A1512]/80 px-5 py-1">
              <div className="flex items-center justify-between gap-4 py-3 text-xs sm:text-sm">
                <span className="text-neutral-400 font-sans uppercase tracking-[0.14em]">
                  {t.specsThickness}
                </span>
                <span className="font-mono tabular-nums text-[#E5BA82] font-medium" dir="ltr">
                  {activeScene.specs.thickness}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 py-3 text-xs sm:text-sm">
                <span className="text-neutral-400 font-sans uppercase tracking-[0.14em]">
                  {t.specsFinish}
                </span>
                <span className="font-sans text-white font-medium text-end">
                  {activeScene.specs.finish}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 py-3 text-xs sm:text-sm">
                <span className="text-neutral-400 font-sans uppercase tracking-[0.14em]">
                  {t.specsTouch}
                </span>
                <span className="font-sans text-neutral-200 text-end">
                  {activeScene.specs.touch}
                </span>
              </div>
            </div>

            <div>
              <Link
                to={activeScene.linkUrl}
                className="inline-flex items-center gap-3 min-h-11 px-6 py-3 bg-accent-cognac hover:bg-[#783915] text-white text-xs font-sans font-medium uppercase tracking-[0.16em] transition-colors duration-200 group"
              >
                <span>{activeScene.linkText}</span>
                <ArrowRight className="w-4 h-4 text-[#E5BA82] group-hover:translate-x-1 transition-transform duration-200 rtl:-scale-x-100" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
