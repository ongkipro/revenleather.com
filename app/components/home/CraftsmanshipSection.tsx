import React, {useState} from 'react';
import {Heading} from '~/components/ui/Heading';

const LEATHER_TYPES = [
  {
    id: 'crazy-horse',
    code: '01',
    name: 'Waxed Crazy Horse Leather',
    tagline: 'Rugged Character with a Rich Vintage Patina',
    summary:
      'Infused with specialized natural oils and artisanal waxes. Features an authentic pull-up effect where surface marks can be softly buffed with a finger, transforming into a deep, glossy patina over years of journeying.',
    characteristics: [
      'Natural wax saturation imparts an organic hydrophobic shield against moisture and sudden rain.',
      'Signature pull-up effect: daily creases and wear compose an authentic vintage texture personal to you.',
      'The premier choice for everyday crossbodies, rucksacks, and rugged bifold wallets.',
    ],
    care: 'Apply a beeswax or natural oil leather balm every 3–6 months to nourish fiber elasticity.',
    specs: {
      thickness: '1.6 — 1.8 mm',
      finish: 'Waxed Pull-Up',
      touch: 'Velvety Matte to Glossy Patina',
    },
  },
  {
    id: 'full-grain',
    code: '02',
    name: 'Full-Grain Steerhide',
    tagline: 'The Strongest Unaltered Layer with Dense Natural Fibers',
    summary:
      'Harvested from the uppermost layer of the hide without buffing or artificial sanding. Retains the complete density of natural collagen fibers, delivering unmatched tensile strength and abrasion resistance.',
    characteristics: [
      'Visible natural pores and subtle grain variations verify 100% genuine, unadulterated cowhide.',
      'Dense fiber network maintains architectural shape and integrity under heavy everyday loads.',
      'Exceptional resilience for solid single-strip belts and structured executive briefcases.',
    ],
    care: 'Wipe surface clean with a damp cotton cloth, dry away from direct heat, and condition periodically.',
    specs: {
      thickness: '1.8 — 2.0 mm',
      finish: 'Natural Grain Aniline',
      touch: 'Substantial, Rich & Structured',
    },
  },
  {
    id: 'nappa',
    code: '03',
    name: 'Milled Nappa Leather',
    tagline: 'Supple & Delicate Handfeel for Modern Formal Silhouettes',
    summary:
      'Milled through specialized drum-dyeing to achieve exceptional tactile softness without sacrificing natural fiber resilience. Imparts a sleek, lightweight, and understated luxury in the hand.',
    characteristics: [
      'Ultra-supple handfeel with clean, uniform micro-pores for refined daily tactile comfort.',
      'Lighter carry weight while preserving the organic strength of authentic cowhide grain.',
      'The definitive choice for formal evening clutches, slim envelopes, and executive cardholders.',
    ],
    care: 'Avoid abrasive surfaces and apply delicate leather cream to preserve micro-pore hydration.',
    specs: {
      thickness: '1.4 — 1.6 mm',
      finish: 'Smooth Drum-Dyed',
      touch: 'Supple & Ultra-Soft',
    },
  },
];

export const CraftsmanshipSection: React.FC = () => {
  const [activeId, setActiveId] = useState('crazy-horse');
  const activeLeather =
    LEATHER_TYPES.find((l) => l.id === activeId) || LEATHER_TYPES[0];

  return (
    <section id="craftsmanship" className="py-20 lg:py-28 bg-canvas select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16 space-y-3">
          <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-accent-cognac font-medium">
            Materials &amp; Atelier Standards
          </span>
          <Heading
            variant="h2"
            className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal tracking-tight text-text-primary"
          >
            Three Signatures of Authentic Leather
          </Heading>
          <p className="text-text-secondary text-sm sm:text-base font-light leading-relaxed">
            We craft exclusively with 100% genuine full-grain cowhide, never blended or synthetic. Each leather style undergoes dedicated tanning formulations engineered to endure for decades.
          </p>
        </div>

        {/* Minimalist Architectural Tab Navigation */}
        <div className="border-b border-border-subtle flex justify-center overflow-x-auto scrollbar-none mb-12">
          <div className="flex gap-8 sm:gap-12 px-4">
            {LEATHER_TYPES.map((leather) => {
              const isSelected = leather.id === activeId;
              return (
                <button
                  key={leather.id}
                  onClick={() => setActiveId(leather.id)}
                  className={`group pb-4 flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-wider transition-all duration-200 cursor-pointer border-b-2 -mb-[2px] ${
                    isSelected
                      ? 'border-accent-cognac text-text-primary font-medium'
                      : 'border-transparent text-text-muted hover:text-text-primary'
                  }`}
                >
                  <span
                    className={`text-[10px] ${
                      isSelected ? 'text-accent-brass' : 'text-text-muted/60 group-hover:text-text-primary'
                    }`}
                  >
                    {leather.code}
                  </span>
                  <span>{leather.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Ledger View - Flat & Frameless */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-4">
          {/* Left Column: Workshop Ledger Specifications */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-accent-brass">
                Tanning Specifications • {activeLeather.code}
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-normal text-text-primary tracking-tight">
                {activeLeather.name}
              </h3>
              <p className="font-serif italic text-base text-text-secondary">
                {activeLeather.tagline}
              </p>
            </div>

            {/* Micro Specs Table with Subtle Hairlines */}
            <div className="border-y border-border-subtle divide-y divide-border-subtle/70 py-1">
              <div className="flex items-center justify-between py-3 text-xs">
                <span className="text-text-muted font-mono uppercase tracking-wider">
                  Grain Thickness
                </span>
                <span className="font-mono text-text-primary font-medium">
                  {activeLeather.specs.thickness}
                </span>
              </div>
              <div className="flex items-center justify-between py-3 text-xs">
                <span className="text-text-muted font-mono uppercase tracking-wider">
                  Finishing Type
                </span>
                <span className="font-mono text-text-primary font-medium">
                  {activeLeather.specs.finish}
                </span>
              </div>
              <div className="flex items-center justify-between py-3 text-xs">
                <span className="text-text-muted font-mono uppercase tracking-wider">
                  Tactile Feel
                </span>
                <span className="font-mono text-text-primary font-medium">
                  {activeLeather.specs.touch}
                </span>
              </div>
            </div>

            {/* Care Guide Note */}
            <div className="space-y-1.5 pt-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-accent-cognac block">
                Workshop Care Recommendation
              </span>
              <p className="text-xs text-text-secondary leading-relaxed font-light">
                {activeLeather.care}
              </p>
            </div>
          </div>

          {/* Right Column: Narrative & Craftsmanship Standards */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-10">
            <div className="space-y-6">
              <p className="font-serif text-xl sm:text-2xl text-text-primary leading-relaxed font-normal">
                {activeLeather.summary}
              </p>

              {/* Numbered Characteristics (No SaaS green badges) */}
              <div className="space-y-4 pt-4">
                {activeLeather.characteristics.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <span className="font-mono text-xs text-accent-brass pt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <p className="text-sm text-text-secondary leading-relaxed font-light">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Workshop Assembly Standards (Hardware & Stitching) */}
            <div className="border-t border-border-subtle pt-8 grid grid-cols-1 sm:grid-cols-2 gap-8 text-xs">
              <div className="space-y-1.5">
                <span className="font-mono uppercase tracking-wider text-text-primary font-semibold block text-[11px]">
                  Solid Antique Brass Hardware
                </span>
                <p className="text-text-secondary leading-relaxed font-light">
                  Hooks, D-rings, and buckles cast in corrosion-resistant solid alloys with precision locking mechanisms covered under warranty.
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="font-mono uppercase tracking-wider text-text-primary font-semibold block text-[11px]">
                  High-Tensile Bonded Thread
                </span>
                <p className="text-text-secondary leading-relaxed font-light">
                  Double-stitched with bonded nylon thread engineered to resist mechanical tension, fraying, and years of friction.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
