import React from 'react';
import {ShieldCheck, Award, Truck, Gift} from 'lucide-react';

export function ObjectionBadges() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 pb-2 my-6">
      {/* 1. Genuine Leather Assurance */}
      <div className="flex items-start gap-3 p-3 rounded-xl bg-[#FAFAFA] border border-neutral-200/70">
        <Award className="w-4 h-4 text-accent-cognac shrink-0 mt-0.5" />
        <div>
          <span className="text-xs font-semibold text-text-primary block">
            100% Genuine Cowhide
          </span>
          <p className="text-[11px] text-text-secondary font-light mt-0.5">
            Garansi uang kembali penuh jika terbukti bukan kulit sapi asli.
          </p>
        </div>
      </div>

      {/* 2. Official 1-Year Warranty */}
      <div className="flex items-start gap-3 p-3 rounded-xl bg-[#FAFAFA] border border-neutral-200/70">
        <ShieldCheck className="w-4 h-4 text-accent-cognac shrink-0 mt-0.5" />
        <div>
          <span className="text-xs font-semibold text-text-primary block">
            Garansi Servis 1 Tahun
          </span>
          <p className="text-[11px] text-text-secondary font-light mt-0.5">
            Perbaikan gratis untuk jahitan, resleting, dan aksesoris logam.
          </p>
        </div>
      </div>

      {/* 3. Free Exclusive Gift Box */}
      <div className="flex items-start gap-3 p-3 rounded-xl bg-[#FAFAFA] border border-neutral-200/70">
        <Gift className="w-4 h-4 text-accent-cognac shrink-0 mt-0.5" />
        <div>
          <span className="text-xs font-semibold text-text-primary block">
            Hardbox &amp; Bonus Kulit
          </span>
          <p className="text-[11px] text-text-secondary font-light mt-0.5">
            Termasuk kotak kemasan eksklusif dan dompet STNK kulit asli.
          </p>
        </div>
      </div>

      {/* 4. Fast & Insured Shipping */}
      <div className="flex items-start gap-3 p-3 rounded-xl bg-[#FAFAFA] border border-neutral-200/70">
        <Truck className="w-4 h-4 text-accent-cognac shrink-0 mt-0.5" />
        <div>
          <span className="text-xs font-semibold text-text-primary block">
            Gratis Ongkir &amp; Asuransi
          </span>
          <p className="text-[11px] text-text-secondary font-light mt-0.5">
            Pengiriman berasuransi aman ke seluruh wilayah Indonesia.
          </p>
        </div>
      </div>
    </div>
  );
}
