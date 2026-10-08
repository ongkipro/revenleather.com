import React from 'react';
import {ShieldCheck, Award, Truck, Gift} from 'lucide-react';

export function ObjectionBadges() {
  return (
    <div className="py-3 my-3.5 grid grid-cols-2 gap-x-5 gap-y-3.5 text-xs text-text-secondary select-none">
      {/* 1. Genuine Leather */}
      <div className="flex items-center gap-2">
        <Award className="w-4 h-4 text-accent-cognac shrink-0" />
        <span className="font-medium text-text-primary text-[11px] font-mono uppercase tracking-wider">
          100% Full-Grain Cowhide
        </span>
      </div>

      {/* 2. Warranty */}
      <div className="flex items-center gap-2">
        <ShieldCheck className="w-4 h-4 text-accent-cognac shrink-0" />
        <span className="font-medium text-text-primary text-[11px] font-mono uppercase tracking-wider">
          1-Year Warranty
        </span>
      </div>

      {/* 3. Free Exclusive Gift */}
      <div className="flex items-center gap-2">
        <Gift className="w-4 h-4 text-accent-cognac shrink-0" />
        <span className="font-medium text-text-primary text-[11px] font-mono uppercase tracking-wider">
          Complimentary Hardbox
        </span>
      </div>

      {/* 4. Shipping */}
      <div className="flex items-center gap-2">
        <Truck className="w-4 h-4 text-accent-cognac shrink-0" />
        <span className="font-medium text-text-primary text-[11px] font-mono uppercase tracking-wider">
          Free Shipping Over $85
        </span>
      </div>
    </div>
  );
}
