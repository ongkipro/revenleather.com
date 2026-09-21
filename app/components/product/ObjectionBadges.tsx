import React from 'react';
import {ShieldCheck, Award, Truck, Gift} from 'lucide-react';

export function ObjectionBadges() {
  return (
    <div className="space-y-3 pt-4 pb-2 border-t border-b border-border-subtle my-5">
      {/* 1. Genuine Leather Assurance */}
      <div className="flex items-center gap-3 text-xs text-text-secondary">
        <div className="w-7 h-7 rounded-full bg-accent-cognac/10 text-accent-cognac flex items-center justify-center shrink-0">
          <Award className="w-4 h-4" />
        </div>
        <div>
          <span className="font-semibold text-text-primary">
            100% Kulit Sapi Asli Garansi Uang Kembali
          </span>
          <p className="text-[11px] text-text-tertiary">
            Garansi uang kembali 100% jika terbukti bukan kulit asli.
          </p>
        </div>
      </div>

      {/* 2. Official 1-Year Warranty */}
      <div className="flex items-center gap-3 text-xs text-text-secondary">
        <div className="w-7 h-7 rounded-full bg-accent-brass/15 text-accent-brass flex items-center justify-center shrink-0">
          <ShieldCheck className="w-4 h-4 text-accent-cognac" />
        </div>
        <div>
          <span className="font-semibold text-text-primary">
            Garansi Resmi 1 Tahun
          </span>
          <p className="text-[11px] text-text-tertiary">
            Perbaikan gratis untuk kerusakan jahitan, resleting, dan aksesoris logam.
          </p>
        </div>
      </div>

      {/* 3. Free Exclusive Gift Box */}
      <div className="flex items-center gap-3 text-xs text-text-secondary">
        <div className="w-7 h-7 rounded-full bg-surface-elevated text-text-primary border border-border-subtle flex items-center justify-center shrink-0">
          <Gift className="w-4 h-4 text-accent-cognac" />
        </div>
        <div>
          <span className="font-semibold text-text-primary">
            Kemasan Kotak Mewah & Free Bonus Kulit
          </span>
          <p className="text-[11px] text-text-tertiary">
            Dilengkapi hardbox eksklusif dan dompet STNK/kartu kulit gratis.
          </p>
        </div>
      </div>

      {/* 4. Fast & Insured Shipping */}
      <div className="flex items-center gap-3 text-xs text-text-secondary">
        <div className="w-7 h-7 rounded-full bg-surface-elevated text-text-primary border border-border-subtle flex items-center justify-center shrink-0">
          <Truck className="w-4 h-4 text-accent-cognac" />
        </div>
        <div>
          <span className="font-semibold text-text-primary">
            Pengiriman Cepat & Berasuransi
          </span>
          <p className="text-[11px] text-text-tertiary">
            Dikirim dalam 1x24 jam via kurir terpercaya JNE, SiCepat, & J&T.
          </p>
        </div>
      </div>
    </div>
  );
}
