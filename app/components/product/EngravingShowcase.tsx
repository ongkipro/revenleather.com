import laserUrl from '~/assets/lp/engraving-laser.webp?url';
import resultUrl from '~/assets/lp/engraving-result.webp?url';
import {LandingIcon} from '~/components/landing/LandingIcon';
import {EngravedLeather} from '~/components/product/EngravedLeather';
import {cleanEngraving, ENGRAVING_MAX} from '~/lib/engraving';
import {getOptimizedShopifyImage, getShopifySrcSet} from '~/lib/images';
import type {LandingIconName} from '~/lib/landing-pages';
import {useUi} from '~/lib/ui-strings';

/** Where the landing page banner and the product page's example link lead. */
export const ENGRAVING_SECTION = 'engraving';

interface EngravingShowcaseProps {
  name: string;
  onNameChange: (name: string) => void;
  /** Product page: go back up to the order box. The landing page has its buy bar on screen. */
  onContinue?: () => void;
  className?: string;
}

/**
 * Free engraving, shown on the landing page and the product page: type a name and see it on leather,
 * then our own photos of a finished piece and of the laser. The name is shared with the order form.
 * Sized by its own width, not the screen's: the landing page is a phone column on every screen.
 */
export function EngravingShowcase({name, onNameChange, onContinue, className = 'scroll-mt-4'}: EngravingShowcaseProps) {
  const ui = useUi();
  const typed = Boolean(name.trim());
  const facts: {icon: LandingIconName; text: string}[] = [
    {icon: 'gift', text: ui.engravingFactFree},
    {icon: 'engraving', text: ui.engravingFactLength},
    {icon: 'box', text: ui.engravingFactTime},
  ];
  const photos = [
    {src: resultUrl, alt: ui.engravingResultAlt, caption: ui.engravingResult},
    {src: laserUrl, alt: ui.engravingLaserAlt, caption: ui.engravingLaser},
  ];

  return (
    <section id={ENGRAVING_SECTION} data-engraving-preview="" className={`@container bg-[#EAE2D3] text-[#1A1411] ${className}`}>
      <div className="mx-auto max-w-7xl px-[clamp(1rem,5cqw,2rem)] pt-12 pb-10 @4xl:py-20 grid gap-8 @4xl:grid-cols-2 @4xl:gap-14 @4xl:items-center">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.2em] rtl:tracking-normal text-[#7A4D31]">{ui.metaEngravingFree}</p>
          <h2 className="mt-3 font-serif font-medium text-[clamp(1.75rem,8.4cqw,2.5rem)] leading-[1.08] tracking-[-0.015em] text-balance">{ui.engravingTitle}</h2>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-text-secondary">{ui.engravingText}</p>

          <EngravedLeather name={name} sample={ui.engravingSample} className="mt-6 aspect-[5/2] shadow-[0_10px_24px_rgba(26,20,17,0.18)]" />

          <div className="mt-4 flex items-baseline justify-between gap-3">
            <label htmlFor="engraving-preview-name" className="text-sm font-bold">
              {ui.engravingLabel}
            </label>
            <span dir="ltr" className="text-xs tabular-nums text-text-secondary">
              {name.length}/{ENGRAVING_MAX}
            </span>
          </div>
          <input
            id="engraving-preview-name"
            type="text"
            dir={typed ? 'ltr' : undefined}
            value={name}
            onChange={(event) => onNameChange(cleanEngraving(event.target.value))}
            maxLength={ENGRAVING_MAX}
            placeholder={ui.engravingPlaceholder}
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            enterKeyHint="done"
            onKeyDown={(event) => event.key === 'Enter' && event.currentTarget.blur()}
            aria-describedby="engraving-preview-note"
            className="mt-2 w-full h-13 px-4 bg-white border border-[#8A5A3B] rounded-none text-base font-semibold uppercase tracking-[0.08em] text-[#1A1411] placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-text-muted focus:outline-2 focus:outline-[#8A5A3B]"
          />
          <p id="engraving-preview-note" className="mt-2 text-[0.8125rem] leading-relaxed text-text-secondary">
            {typed ? ui.engravingCarried : ui.engravingExample}
          </p>
          {typed && onContinue && (
            <button
              type="button"
              onClick={onContinue}
              className="mt-4 min-h-12 px-6 w-full @xl:w-auto bg-[#1A1411] text-[#F4EEE6] text-sm font-semibold cursor-pointer transition-colors duration-200 hover:bg-[#3A2A20]"
            >
              {ui.engravingContinue}
            </button>
          )}
        </div>

        <div className="min-w-0">
          <ul className="grid grid-cols-2 gap-2 @4xl:gap-3">
            {photos.map((photo) => (
              <li key={photo.src}>
                <figure>
                  <img
                    src={getOptimizedShopifyImage(photo.src, 480)}
                    srcSet={getShopifySrcSet(photo.src, [240, 360, 480, 600]) || undefined}
                    sizes="(min-width: 896px) 280px, 45vw"
                    alt={photo.alt}
                    width={600}
                    height={600}
                    loading="lazy"
                    fetchPriority="low"
                    decoding="async"
                    className="w-full aspect-square object-cover"
                  />
                  <figcaption className="mt-2.5 text-[0.8125rem] font-semibold leading-snug">{photo.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <ul className="mt-8 grid grid-cols-3 gap-2 text-center text-xs font-semibold leading-snug">
            {facts.map((fact) => (
              <li key={fact.text} className="flex flex-col items-center gap-2">
                <LandingIcon name={fact.icon} className="w-7 h-7 text-[#7A4D31]" />
                {fact.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
