import React from 'react';
import {ShieldCheck, Award, Truck, Gift} from 'lucide-react';

export function ObjectionBadges() {
  return (
    <div className="py-4 border-y border-neutral-200/80 my-5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-text-secondary select-none">
      {/* 1. Genuine Leather */}
      <div className="flex items-center gap-2">
        <Award className="w-4 h-4 text-accent-cognac shrink-0" />
        <span className="font-medium text-text-primary text-[11px] font-mono uppercase tracking-wider">
          100% Kulit Sapi Asli
        </span>
      </div>

      {/* 2. Warranty */}
      <div className="flex items-center gap-2">
        <ShieldCheck className="w-4 h-4 text-accent-cognac shrink-0" />
        <span className="font-medium text-text-primary text-[11px] font-mono uppercase tracking-wider">
          Garansi 1 Tahun
        </span>
      </div>

      {/* 3. Free Exclusive Gift */}
      <div className="flex items-center gap-2">
        <Gift className="w-4 h-4 text-accent-cognac shrink-0" />
        <span className="font-medium text-text-primary text-[11px] font-mono uppercase tracking-wider">
          Free Hardbox &amp; Bonus
        </span>
      </div>

      {/* 4. Shipping */}
      <div className="flex items-center gap-2">
        <Truck className="w-4 h-4 text-accent-cognac shrink-0" />
        <span className="font-medium text-text-primary text-[11px] font-mono uppercase tracking-wider">
          Bisa COD Se-Indonesia
        </span>
      </div>
    </div>
  );
}
