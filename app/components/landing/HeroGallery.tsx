import {useRef, useState, type ReactNode} from 'react';
import {ChevronLeft, ChevronRight} from 'lucide-react';
import {getOptimizedShopifyImage, getShopifySrcSet} from '~/lib/images';
import {useUi} from '~/lib/ui-strings';

/** Swipeable photos with small thumbnails below. `children` lies over the first photo only. */
export function HeroGallery({photos, heroSrcSet, alt, children}: {photos: string[]; heroSrcSet?: string; alt: string; children: ReactNode}) {
  const ui = useUi();
  const track = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    const el = track.current;
    if (!el || !el.clientWidth) return;
    const next = Math.max(0, Math.min(photos.length - 1, Math.round(el.scrollLeft / el.clientWidth)));
    if (next === active) return;
    setActive(next);
    const thumb = strip.current?.children[next] as HTMLElement | undefined;
    // Only the strip moves; scrollIntoView would also move the page.
    if (thumb && strip.current) {
      strip.current.scrollTo({left: thumb.offsetLeft - strip.current.clientWidth / 2 + thumb.clientWidth / 2, behavior: 'smooth'});
    }
  };

  const show = (index: number) => {
    const el = track.current;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // A long jump would load every photo on the way.
    el?.scrollTo({left: index * el.clientWidth, behavior: still || Math.abs(index - active) > 1 ? 'instant' : 'smooth'});
  };

  return (
    <>
      {/* The photo gives way on short screens so the price stays above the buy bar. */}
      <div className="relative h-[clamp(14.25rem,calc(100svh-18.25rem),calc(100cqw+3.25rem))]">
        <div ref={track} onScroll={onScroll} data-gallery="" className="flex h-full overflow-x-auto overscroll-x-contain snap-x snap-mandatory">
          {photos.map((src, i) => (
            <img
              key={src}
              src={getOptimizedShopifyImage(src, 960)}
              srcSet={i === 0 && heroSrcSet ? heroSrcSet : getShopifySrcSet(src, [480, 720, 960, 1200]) || undefined}
              sizes="(min-width: 480px) 480px, 100vw"
              alt={i === 0 ? alt : ui.viewPhoto.replace('{n}', String(i + 1))}
              width={900}
              height={900}
              fetchPriority={i === 0 ? 'high' : undefined}
              loading={i === 0 ? 'eager' : 'lazy'}
              decoding="async"
              // The thumbnail is already loaded and stands in until the large photo arrives.
              style={i === 0 ? undefined : {backgroundImage: `url("${getOptimizedShopifyImage(src, 120)}")`}}
              className={`bg-cover bg-center w-full h-full shrink-0 snap-center snap-always object-cover ${i === 0 ? 'object-[50%_72%]' : ''}`}
            />
          ))}
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#1A1411] via-[#1A1411]/65 to-transparent" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#1A1411] to-transparent" />
        {/* Below the middle, clear of the text over the first photo. An arrow with nowhere to go is hidden. */}
        {[
          {to: active - 1, label: ui.prevPhoto, side: 'left-0 justify-start ps-1.5', Icon: ChevronLeft},
          {to: active + 1, label: ui.nextPhoto, side: 'right-0 justify-end pe-1.5', Icon: ChevronRight},
        ].map(({to, label, side, Icon}) => (
          <button
            key={label}
            type="button"
            onClick={() => show(to)}
            disabled={!photos[to]}
            aria-label={label}
            className={`absolute top-[62%] -translate-y-1/2 w-12 h-16 flex items-center text-white touch-manipulation cursor-pointer transition-opacity duration-200 disabled:opacity-0 disabled:pointer-events-none ${side}`}
          >
            <Icon className="w-8 h-8 drop-shadow-[0_0_3px_rgba(26,20,17,0.9)]" strokeWidth={1.25} aria-hidden="true" />
          </button>
        ))}
        <div className={`pointer-events-none absolute inset-x-0 top-0 transition-opacity duration-200 ${active === 0 ? '' : 'opacity-0'}`}>{children}</div>
      </div>
      <div ref={strip} className="relative flex gap-2 overflow-x-auto overscroll-x-contain px-[clamp(1rem,5cqw,1.5rem)] pt-1 pb-1">
        {photos.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => show(i)}
            aria-label={ui.viewPhoto.replace('{n}', String(i + 1))}
            aria-current={i === active}
            className={`w-12 h-12 shrink-0 touch-manipulation cursor-pointer transition-opacity duration-200 ${
              i === active ? 'outline-2 outline-offset-1 outline-[#E5A970]' : 'opacity-65'
            }`}
          >
            <img src={getOptimizedShopifyImage(src, 120)} alt="" width={48} height={48} loading="lazy" fetchPriority="low" decoding="async" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </>
  );
}
