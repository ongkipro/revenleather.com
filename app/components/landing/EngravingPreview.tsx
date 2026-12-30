import leatherUrl from '~/assets/lp/engraving-leather.webp?url';
import {LandingIcon} from '~/components/landing/LandingIcon';
import {cleanEngraving, ENGRAVING_MAX} from '~/lib/engraving';
import {LANDING_LABELS, type LandingIconName} from '~/lib/landing-pages';

/** Where the hero banner leads. */
export const ENGRAVING_SECTION = 'engraving';

interface EngravingPreviewProps {
  name: string;
  onNameChange: (name: string) => void;
  language: 'EN' | 'ID';
}

/** Type a name and see it on leather; the buy sheet opens with the same name. */
export function EngravingPreview({name, onNameChange, language}: EngravingPreviewProps) {
  const t = LANDING_LABELS[language];
  const shown = name.trim() || t.engravingSample;
  const facts: {icon: LandingIconName; text: string}[] = [
    {icon: 'gift', text: t.engravingFactFree},
    {icon: 'engraving', text: t.engravingFactLength},
    {icon: 'box', text: t.engravingFactTime},
  ];

  return (
    <section id={ENGRAVING_SECTION} data-engraving-preview="" className="scroll-mt-4 px-[clamp(1rem,5cqw,1.5rem)] pt-12 pb-10 bg-[#EAE2D3]">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A4D31]">{t.engraving}</p>
      <h2 className="mt-3 font-serif font-medium text-[clamp(1.75rem,8.4cqw,2.5rem)] leading-[1.08] tracking-[-0.015em] text-balance">{t.engravingTitle}</h2>
      <p className="mt-3 text-[0.9375rem] leading-relaxed text-text-secondary">{t.engravingText}</p>

      <div
        aria-hidden="true"
        className="mt-6 aspect-[5/2] flex items-center justify-center px-4 bg-[#A8693C] bg-cover bg-center shadow-[inset_0_0_36px_rgba(26,20,17,0.45),0_10px_24px_rgba(26,20,17,0.18)]"
        style={{backgroundImage: `url(${leatherUrl})`}}
      >
        {/* Long names get smaller letters, so 24 characters stay on one line. */}
        <span
          data-engraved=""
          className={`font-serif font-bold leading-tight tracking-[0.06em] text-center wrap-anywhere text-[#1F0C03] [text-shadow:0_1px_0_rgba(255,222,184,0.6)] ${name.trim() ? '' : 'opacity-70'}`}
          style={{fontSize: `${Math.min(10, 108 / shown.length).toFixed(2)}cqw`}}
        >
          {shown}
        </span>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-3">
        <label htmlFor="engraving-preview-name" className="text-sm font-bold">
          {t.engravingLabel}
        </label>
        <span className="text-xs tabular-nums text-text-secondary">
          {name.length}/{ENGRAVING_MAX}
        </span>
      </div>
      <input
        id="engraving-preview-name"
        type="text"
        dir="ltr"
        value={name}
        onChange={(event) => onNameChange(cleanEngraving(event.target.value))}
        maxLength={ENGRAVING_MAX}
        placeholder={t.engravingPlaceholder}
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        enterKeyHint="done"
        onKeyDown={(event) => event.key === 'Enter' && event.currentTarget.blur()}
        aria-describedby="engraving-preview-note"
        className="mt-2 w-full h-13 px-4 bg-white border border-[#8A5A3B] rounded-none text-base font-semibold uppercase tracking-[0.08em] text-[#1A1411] placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-text-muted focus:outline-2 focus:outline-[#8A5A3B]"
      />
      <p id="engraving-preview-note" className="mt-2 text-[0.8125rem] leading-relaxed text-text-secondary">
        {name.trim() ? t.engravingCarried : t.engravingExample}
      </p>

      <ul className="mt-7 grid grid-cols-3 gap-2 text-center text-xs font-semibold leading-snug">
        {facts.map((fact) => (
          <li key={fact.text} className="flex flex-col items-center gap-2">
            <LandingIcon name={fact.icon} className="w-7 h-7 text-[#7A4D31]" />
            {fact.text}
          </li>
        ))}
      </ul>
    </section>
  );
}
