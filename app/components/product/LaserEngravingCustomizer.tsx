import React from 'react';
import {Check, Info} from 'lucide-react';
import {formatMoney} from '~/lib/currency';
import {getTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';

interface LaserEngravingCustomizerProps {
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
  engravedName: string;
  onNameChange: (name: string) => void;
  currencyCode?: string;
  language?: LanguageCode;
}

export const ENGRAVING_FEES: Record<string, number> = {
  USD: 5,
  IDR: 75000,
  SAR: 20,
  AED: 20,
  GBP: 4,
  EUR: 5,
  AUD: 8,
  CAD: 7,
  SGD: 7,
  MYR: 25,
  JPY: 750,
  CHF: 5,
  NZD: 8,
};

export function getEngravingFee(currencyCode: string = 'USD'): number {
  return ENGRAVING_FEES[currencyCode.toUpperCase()] ?? 5;
}

export const ENGRAVING_FEE = 5;

export function LaserEngravingCustomizer({
  enabled,
  onToggle,
  engravedName,
  onNameChange,
  currencyCode = 'USD',
  language = 'EN',
}: LaserEngravingCustomizerProps) {
  const t = getTranslations(language).product;
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Alphanumeric + spaces only, uppercase, max 15 characters
    const cleanValue = e.target.value
      .replace(/[^a-zA-Z0-9 ]/g, '')
      .toUpperCase()
      .slice(0, 15);
    onNameChange(cleanValue);
  };

  return (
    <div className="rounded-none bg-canvas border border-neutral-200 p-4 sm:p-5 transition-all duration-200">
      {/* Toggle Checkbox Row */}
      <div className="flex items-start justify-between gap-3">
        <label className="flex items-start gap-3 cursor-pointer select-none flex-1">
          <div className="relative flex items-center justify-center mt-0.5">
            <input
              type="checkbox"
              checked={enabled}
              onChange={(e) => onToggle(e.target.checked)}
              className="sr-only"
            />
            <div
              className={`w-4 h-4 rounded-none border transition-all duration-150 flex items-center justify-center ${
                enabled
                  ? 'bg-accent-cognac border-accent-cognac text-white shadow-xs'
                  : 'bg-white border-neutral-300 hover:border-neutral-500'
              }`}
            >
              {enabled && <Check className="w-3 h-3 stroke-[3]" />}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-sm font-semibold text-text-primary">
                {t.laserEngravingTitle}
              </span>
              <span className="text-[10px] font-mono uppercase tracking-wider font-semibold px-2 py-0.5 rounded-none bg-accent-cognac/10 text-accent-cognac">
                +{formatMoney(getEngravingFee(currencyCode), currencyCode)}
              </span>
            </div>
            <p className="text-xs text-text-tertiary mt-0.5 font-light">
              {t.laserEngravingSubtitle}
            </p>
          </div>
        </label>
      </div>

      {/* Expanded Customizer Area */}
      {enabled && (
        <div className="mt-4 pt-4 border-t border-neutral-200/60 space-y-4 animate-in fade-in duration-200">
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <label
                htmlFor="engraving-name"
                className="font-mono text-[11px] uppercase tracking-wider text-text-secondary"
              >
                {t.laserEngravingInputLabel}
              </label>
              <span className="text-text-tertiary font-mono text-[11px]">
                {engravedName.length}/15
              </span>
            </div>

            <div className="relative">
              <input
                id="engraving-name"
                type="text"
                value={engravedName}
                onChange={handleInputChange}
                placeholder={t.laserEngravingPlaceholder}
                maxLength={15}
                className="w-full uppercase font-mono tracking-widest px-4 py-2.5 rounded-none bg-white border border-neutral-300 text-text-primary text-xs focus:outline-none focus:border-accent-cognac transition-all placeholder:text-text-tertiary"
              />
            </div>
            <p className="text-[11px] text-text-tertiary mt-1.5 flex items-start gap-1.5 leading-relaxed">
              <Info className="w-3.5 h-3.5 text-accent-cognac shrink-0 mt-0.5" />
              <span>{t.laserEngravingNote}</span>
            </p>
          </div>

          {/* Real-time Debossed Leather Surface Mockup Preview */}
          <div className="rounded-none bg-surface border border-neutral-200/60 p-3.5">
            <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-text-tertiary block mb-2">
              Real-Time Monogram Preview:
            </span>

            <div className="relative h-16 sm:h-20 rounded-none overflow-hidden flex items-center justify-center bg-gradient-to-r from-[#4A2810] via-[#5C3214] to-[#4A2810]">
              <div className="relative z-10 px-4 text-center">
                <span
                  className="font-serif tracking-[0.25em] text-sm sm:text-base md:text-lg font-bold select-none"
                  style={{
                    color: '#241208',
                    textShadow:
                      '0 1px 1px rgba(255, 255, 255, 0.15), 0 -1px 2px rgba(0, 0, 0, 0.8)',
                  }}
                >
                  {engravedName.trim() ? engravedName : 'MONOGRAM PREVIEW'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
