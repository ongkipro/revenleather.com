import React from 'react';
import {Check, Info} from 'lucide-react';
import {getTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';

interface LaserEngravingCustomizerProps {
  /** Formatted price of the add-on, per piece. Without it only the name field shows: the choice was made elsewhere. */
  fee?: string;
  enabled: boolean;
  onToggle?: (enabled: boolean) => void;
  engravedName: string;
  onNameChange: (name: string) => void;
  error?: string | null;
  language?: LanguageCode;
  /** Short form for the landing page sheet: no frame, description or preview, with this note instead. */
  note?: string;
}

export function LaserEngravingCustomizer({
  fee,
  enabled,
  onToggle,
  engravedName,
  onNameChange,
  error,
  language = 'EN',
  note,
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
    <div className={note ? 'bg-white px-3 py-2' : 'rounded-none bg-canvas border border-border-subtle p-4 sm:p-5 transition-colors duration-200'}>
      {fee && (
        <div className="flex items-start justify-between gap-3">
          <label className={`flex ${note ? 'items-center min-h-11' : 'items-start min-h-7'} gap-3 cursor-pointer select-none flex-1`}>
            <div className={`relative flex items-center justify-center ${note ? '' : 'mt-0.5'}`}>
              <input
                type="checkbox"
                checked={enabled}
                onChange={(e) => onToggle?.(e.target.checked)}
                className="sr-only peer"
              />
              <div
                className={`w-5 h-5 rounded-none border transition-colors duration-150 flex items-center justify-center peer-focus-visible:ring-1 peer-focus-visible:ring-accent-cognac peer-focus-visible:ring-offset-2 ${
                  enabled
                    ? 'bg-accent-cognac border-accent-cognac text-white'
                    : 'bg-white border-text-muted hover:border-text-primary'
                }`}
              >
                {enabled && <Check className="w-3.5 h-3.5 stroke-[3]" />}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-sans font-semibold text-text-primary">
                  {t.laserEngravingTitle}
                </span>
                <span className="text-xs font-sans font-semibold tabular-nums whitespace-nowrap px-2 py-0.5 rounded-none bg-accent-cognac/10 text-accent-cognac">
                  +{fee}
                </span>
              </div>
              {!note && (
                <span className="block text-xs font-sans text-text-secondary mt-0.5">
                  {t.laserEngravingSubtitle}
                </span>
              )}
            </div>
          </label>
        </div>
      )}

      {enabled && (
        <div className={note ? 'pt-1 pb-2' : 'mt-4 pt-1 space-y-4'}>
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <label
                htmlFor="engraving-name"
                className={`font-sans text-xs font-medium text-text-secondary ${note ? '' : 'uppercase tracking-[0.12em]'}`}
              >
                {t.laserEngravingInputLabel}
              </label>
              <span className="text-text-muted font-mono tabular-nums text-xs">
                {engravedName.length}/15
              </span>
            </div>

            <div className="relative">
              <input
                id="engraving-name"
                type="text"
                dir="ltr"
                value={engravedName}
                onChange={handleInputChange}
                placeholder={t.laserEngravingPlaceholder}
                maxLength={15}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'engraving-error' : undefined}
                className={`w-full uppercase font-sans tracking-[0.16em] px-4 py-2.5 min-h-11 rounded-none bg-white border text-text-primary text-base focus:outline-none transition-colors placeholder:text-text-muted ${
                  error
                    ? 'border-status-error focus:border-status-error'
                    : 'border-border-strong focus:border-accent-cognac'
                }`}
              />
            </div>

            {error ? (
              <p
                id="engraving-error"
                role="alert"
                className="text-xs font-sans font-medium text-status-error mt-1.5 leading-relaxed"
              >
                {error}
              </p>
            ) : null}

            <span className="text-xs font-sans text-text-muted mt-1.5 flex items-start gap-1.5 leading-relaxed">
              <Info className="w-3.5 h-3.5 text-accent-cognac shrink-0 mt-0.5" />
              <span>{note ?? t.laserEngravingNote}</span>
            </span>
          </div>

          {/* Real-time Embossed Leather Surface Preview (8.42:1 AAA foil contrast on saddle hide) */}
          {!note && <div className="pt-2">
            <span className="text-xs uppercase font-sans font-medium tracking-[0.12em] text-text-muted block mb-2">
              {t.laserEngravingPreview}
            </span>

            <div className="relative h-16 sm:h-20 rounded-none overflow-hidden flex items-center justify-center bg-gradient-to-r from-[#3A1F0D] via-[#4A2810] to-[#3A1F0D] border border-[#2A1508]">
              <div className="relative z-10 px-4 text-center">
                <span
                  dir="ltr"
                  className="font-serif tracking-[0.22em] text-base sm:text-lg font-semibold select-none text-[#E6C78B]"
                >
                  {engravedName.trim() ? engravedName : 'REVEN ATELIER'}
                </span>
              </div>
            </div>
          </div>}
        </div>
      )}
    </div>
  );
}
