import React from 'react';
import {Link, useLocation} from 'react-router';
import {ArrowRight, ShieldCheck, Truck, PenTool} from 'lucide-react';
import {COLLECTIONS_NAV} from '~/lib/navigation';

export interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({isOpen, onClose}) => {
  const location = useLocation();
  const isHome = location.pathname === '/' || location.pathname === '';

  if (!isOpen) return null;

  // Group collections logically for clean hierarchy
  const bagCollections = COLLECTIONS_NAV.filter((c) =>
    [
      'handbag-clutch',
      'sling-bag',
      'backpack-tas-ransel',
      'waist-bag',
      'laptop-sleeve',
      'totebag',
    ].includes(c.handle),
  );

  const accessoryCollections = COLLECTIONS_NAV.filter((c) =>
    ['dompet-wallet', 'ikat-pinggang-belt', 'aksesoris-kulit'].includes(c.handle),
  );

  const leatherSeries = [
    {
      title: 'Crazy Horse Series',
      subtitle: 'Vintage Waxed Pull-Up Patina',
      handle: 'sling-bag',
    },
    {
      title: 'Full Grain Classic',
      subtitle: 'Tough & Structured Cowhide',
      handle: 'backpack-tas-ransel',
    },
    {
      title: 'Nappa Executive',
      subtitle: 'Supple & Ultra-Soft Finish',
      handle: 'handbag-clutch',
    },
    {
      title: 'Curated Bestsellers',
      subtitle: 'Most Revered Collector Pieces',
      handle: 'handbag-clutch',
    },
  ];

  // Smoked Obsidian Glass Theme on Home (82% opacity) vs Pure Atelier White Theme on Subpages
  const theme = isHome
    ? {
        bg: 'bg-[#0E0C0A]/82 backdrop-blur-2xl text-[#F8F5F0] shadow-[0_30px_90px_rgba(0,0,0,0.7)]',
        headerText: 'text-[#C29B4A]',
        titleText: 'text-white',
        linkText: 'text-neutral-300 hover:text-white',
        subtext: 'text-neutral-400',
        cardBg: 'bg-white/[0.04] backdrop-blur-md border border-white/[0.07] hover:bg-white/[0.08] hover:border-[#C29B4A]/30 shadow-sm',
        spotlightCardBg: 'bg-gradient-to-b from-white/[0.07] via-white/[0.03] to-transparent backdrop-blur-md border border-white/[0.08] hover:border-[#C29B4A]/40 shadow-xl',
        spotlightImgBg: 'bg-neutral-900 border-white/[0.06]',
        priceText: 'text-[#E5BA82]',
        hoverAccent: 'group-hover:text-[#E5BA82]',
        iconAccent: 'text-[#C29B4A]',
        dotAccent: 'bg-[#C29B4A]',
        footerText: 'text-neutral-400',
        allLink: 'text-[#E5BA82] hover:text-white',
      }
    : {
        bg: 'bg-white/98 backdrop-blur-2xl text-text-primary border-b border-black/[0.06] shadow-[0_30px_70px_rgba(0,0,0,0.08)]',
        headerText: 'text-accent-cognac',
        titleText: 'text-text-primary',
        linkText: 'text-neutral-700 hover:text-accent-cognac',
        subtext: 'text-neutral-500',
        cardBg: 'bg-[#F9F8F6] border border-neutral-200/80 hover:bg-[#F2EFE9] hover:border-accent-cognac/40 shadow-xs',
        spotlightCardBg: 'bg-[#F9F8F6] border border-neutral-200/80 hover:border-accent-cognac/40 shadow-sm',
        spotlightImgBg: 'bg-neutral-100 border-black/[0.06]',
        priceText: 'text-accent-cognac',
        hoverAccent: 'group-hover:text-accent-cognac',
        iconAccent: 'text-accent-cognac',
        dotAccent: 'bg-accent-cognac',
        footerText: 'text-neutral-600',
        allLink: 'text-accent-cognac hover:text-accent-cognac/80',
      };

  return (
    <div
      onMouseLeave={onClose}
      className={`absolute top-full left-0 w-full transition-all duration-300 z-50 animate-in fade-in slide-in-from-top-2 select-none ${theme.bg}`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-8 lg:py-10">
        {/* Top Header & Direct Handoff (Borderless & Clean) */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <span
              className={`text-[11px] font-mono uppercase tracking-[0.28em] font-medium block mb-1 ${theme.headerText}`}
            >
              Catalogue Archive Series
            </span>
            <h3 className={`font-serif text-2xl sm:text-3xl font-normal tracking-tight ${theme.titleText}`}>
              Eksplorasi Mahakarya Kulit Sapi Asli
            </h3>
          </div>
          <Link
            to="/collections/handbag-clutch"
            onClick={onClose}
            className={`inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase font-semibold transition-all group ${theme.allLink}`}
          >
            <span>Semua Produk</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
          </Link>
        </div>

        {/* 4-Column Structured Departmental Grid (Flat Minimalist with Glass Trays) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Column 1: Bags & Carry (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <span
              className={`text-[10px] font-mono uppercase tracking-[0.22em] font-semibold block ${theme.headerText}`}
            >
              01 • Tas &amp; Ransel
            </span>
            <ul className="space-y-2.5 text-sm">
              {bagCollections.map((col) => (
                <li key={col.handle}>
                  <Link
                    to={`/collections/${col.handle}`}
                    onClick={onClose}
                    className={`group flex items-center py-1 transition-all ${theme.linkText}`}
                  >
                    <span className="group-hover:translate-x-1.5 transition-transform font-medium">
                      {col.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Small Leather Goods (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <span
              className={`text-[10px] font-mono uppercase tracking-[0.22em] font-semibold block ${theme.headerText}`}
            >
              02 • Dompet &amp; Aksesoris
            </span>
            <ul className="space-y-2.5 text-sm">
              {accessoryCollections.map((col) => (
                <li key={col.handle}>
                  <Link
                    to={`/collections/${col.handle}`}
                    onClick={onClose}
                    className={`group flex items-center py-1 transition-all ${theme.linkText}`}
                  >
                    <span className="group-hover:translate-x-1.5 transition-transform font-medium">
                      {col.title}
                    </span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/products/grafir-nama"
                  onClick={onClose}
                  className={`group flex items-center py-1 transition-all ${theme.linkText}`}
                >
                  <span className="group-hover:translate-x-1.5 transition-transform font-medium">
                    Grafir Inisial Laser
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Karakter Kulit Series (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <span
              className={`text-[10px] font-mono uppercase tracking-[0.22em] font-semibold block ${theme.headerText}`}
            >
              03 • Karakter Kulit
            </span>
            <div className="space-y-2.5">
              {leatherSeries.map((item) => (
                <Link
                  key={item.title}
                  to={`/collections/${item.handle}`}
                  onClick={onClose}
                  className={`group block p-2.5 rounded-none border border-border-subtle/30 transition-all ${theme.cardBg}`}
                >
                  <span className={`font-serif text-sm font-normal ${theme.hoverAccent} transition-colors block`}>
                    {item.title}
                  </span>
                  <p className={`text-[11px] font-light mt-0.5 ${theme.subtext}`}>
                    {item.subtitle}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Column 4: Editorial Spotlight (3 cols - Refined Glass Display) */}
          <div className="lg:col-span-3">
            <Link
              to="/products/osiris-backpack"
              onClick={onClose}
              className={`group block p-3.5 rounded-none transition-all overflow-hidden ${theme.spotlightCardBg}`}
            >
              <div className={`aspect-[4/3] rounded-none overflow-hidden mb-3 ${theme.spotlightImgBg}`}>
                <img
                  src="https://cdn.shopify.com/s/files/1/0779/4281/6822/files/CcpurweM3sJIneCcpxlLLzFFiUn52QiuP800AFWXsA.jpg?v=1789990837"
                  alt="Reven Osiris Backpack"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className={theme.headerText}>Atelier Spotlight</span>
                  <span className={`font-semibold font-mono ${theme.priceText}`}>Rp 1.380.000</span>
                </div>
                <h4 className={`font-serif text-base font-normal ${theme.hoverAccent} transition-colors`}>
                  Reven Osiris Backpack
                </h4>
                <p className={`text-[11px] font-light line-clamp-2 ${theme.subtext}`}>
                  Crazy Horse Cowhide berkapasitas laptop 15 inci dengan ketahanan seumur hidup.
                </p>
              </div>
            </Link>
          </div>
        </div>

        {/* Bottom Reassurance Bar (Clean Whitespace, No Divider Line) */}
        <div
          className={`mt-10 pt-4 flex flex-wrap items-center justify-between gap-4 text-xs font-light ${theme.footerText}`}
        >
          <div className="flex flex-wrap items-center gap-6">
            <span className="flex items-center gap-2">
              <ShieldCheck className={`w-3.5 h-3.5 ${theme.iconAccent}`} />
              <span>Garansi Servis 1 Tahun</span>
            </span>
            <span className="text-current/30 hidden sm:inline">•</span>
            <span className="flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rotate-45 ${theme.dotAccent}`} />
              <span>100% Genuine Cowhide Guaranteed</span>
            </span>
            <span className="text-current/30 hidden sm:inline">•</span>
            <span className="flex items-center gap-2">
              <Truck className={`w-3.5 h-3.5 ${theme.iconAccent}`} />
              <span>Bisa COD Se-Indonesia</span>
            </span>
          </div>

          <Link
            to="/products/grafir-nama"
            onClick={onClose}
            className={`inline-flex items-center gap-1.5 font-medium transition-colors ${theme.headerText} hover:underline`}
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>Layanan Grafir Inisial Laser Permanen</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
