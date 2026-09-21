import React, {useState} from 'react';
import {Sparkles, Check, Info} from 'lucide-react';
import {formatIDR} from '~/lib/currency';

interface LaserEngravingCustomizerProps {
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
  engravedName: string;
  onNameChange: (name: string) => void;
}

export const ENGRAVING_FEE = 15000;

export function LaserEngravingCustomizer({
  enabled,
  onToggle,
  engravedName,
  onNameChange,
}: LaserEngravingCustomizerProps) {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Alphanumeric + spaces only, uppercase, max 15 characters
    const cleanValue = e.target.value
      .replace(/[^a-zA-Z0-9 ]/g, '')
      .toUpperCase()
      .slice(0, 15);
    onNameChange(cleanValue);
  };

  return (
    <div className="rounded-2xl border border-accent-cognac/30 bg-surface p-4 sm:p-5 transition-all duration-200">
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
              className={`w-5 h-5 rounded-md border transition-all duration-150 flex items-center justify-center ${
                enabled
                  ? 'bg-accent-cognac border-accent-cognac text-white shadow-xs'
                  : 'border-border-strong bg-canvas hover:border-accent-cognac'
              }`}
            >
              {enabled && <Check className="w-3.5 h-3.5 stroke-[3]" />}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-sm font-semibold text-text-primary">
                Layanan Grafir Nama Laser
              </span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-accent-cognac/10 text-accent-cognac">
                +{formatIDR(ENGRAVING_FEE)}
              </span>
            </div>
            <p className="text-xs text-text-tertiary mt-0.5 font-light">
              Personalisasi eksklusif ukiran nama permanen dengan teknologi laser CNC presisi.
            </p>
          </div>
        </label>

        <Sparkles className="w-4 h-4 text-accent-brass shrink-0 mt-0.5" />
      </div>

      {/* Expanded Customizer Area */}
      {enabled && (
        <div className="mt-4 pt-4 border-t border-border-subtle/80 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <label
                htmlFor="engraving-name"
                className="font-medium text-text-secondary"
              >
                Tuliskan Nama / Inisial (Maks. 15 Karakter):
              </label>
              <span className="text-text-tertiary font-mono">
                {engravedName.length}/15
              </span>
            </div>

            <div className="relative">
              <input
                id="engraving-name"
                type="text"
                value={engravedName}
                onChange={handleInputChange}
                placeholder="CONTOH: RADITYA O."
                maxLength={15}
                className="w-full uppercase font-mono tracking-widest px-4 py-2.5 rounded-xl border border-border-strong bg-canvas text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-accent-cognac/50 focus:border-accent-cognac transition-all placeholder:text-text-tertiary"
              />
            </div>
            <p className="text-[11px] text-text-tertiary mt-1 flex items-center gap-1">
              <Info className="w-3 h-3 text-accent-cognac" />
              <span>Hanya huruf kapital, angka, dan spasi. Nama akan diukir permanen di permukaan kulit produk.</span>
            </p>
          </div>

          {/* Real-time Debossed Leather Surface Mockup Preview */}
          <div className="rounded-xl overflow-hidden border border-border-subtle bg-surface-elevated p-4">
            <span className="text-[10px] uppercase font-bold tracking-wider text-text-tertiary block mb-2">
              Simulasi Tampilan Grafir Laser di Kulit:
            </span>

            <div className="relative h-16 sm:h-20 rounded-lg overflow-hidden flex items-center justify-center shadow-inner border border-amber-950/40 bg-gradient-to-r from-[#4A2810] via-[#5C3214] to-[#4A2810]">
              {/* Leather grain subtle texture overlay */}
              <div
                className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay"
                style={{
                  backgroundImage: `radial-gradient(#000 1px, transparent 1px)`,
                  backgroundSize: '4px 4px',
                }}
              />

              {/* Stitched leather patch border */}
              <div className="absolute inset-1.5 rounded-md border border-dashed border-amber-900/60 pointer-events-none" />

              {/* Debossed burned laser typography */}
              <div className="relative z-10 px-4 text-center">
                <span
                  className="font-serif tracking-[0.25em] text-sm sm:text-base md:text-lg font-bold select-none"
                  style={{
                    color: '#241208',
                    textShadow:
                      '0 1px 1px rgba(255, 255, 255, 0.15), 0 -1px 2px rgba(0, 0, 0, 0.8)',
                  }}
                >
                  {engravedName.trim() ? engravedName : 'PREVIEW NAMA'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
