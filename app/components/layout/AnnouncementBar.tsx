import React from 'react';

export const AnnouncementBar: React.FC = () => {
  return (
    <aside
      role="region"
      aria-label="Atelier Announcement"
      className="bg-[#0E0C0A] text-[#C29B4A] text-[10px] sm:text-[11px] font-mono tracking-[0.22em] uppercase px-4 select-none relative z-50 h-8 sm:h-9 flex items-center justify-center"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center truncate">
        <span>
          EST. 2014 <span className="text-white/20 mx-2">•</span> 100% FULL-GRAIN COWHIDE <span className="text-white/20 mx-2">•</span> 1-YEAR CRAFTSMANSHIP WARRANTY <span className="text-white/20 mx-2 hidden sm:inline">•</span> <span className="hidden sm:inline">BESPOKE LASER MONOGRAMMING</span> <span className="text-white/20 mx-2 hidden md:inline">•</span> <span className="hidden md:inline">FREE WORLDWIDE SHIPPING OVER $85</span>
        </span>
      </div>
    </aside>
  );
};
