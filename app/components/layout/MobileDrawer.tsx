import React, {useEffect} from 'react';
import {Link, useLocation} from 'react-router';
import {
  X,
  ArrowRight,
  ShieldCheck,
  User,
} from 'lucide-react';
import {ACCOUNT_URL} from '~/lib/domain';
import {Drawer, DrawerContent} from '~/components/ui/Drawer';
import {COLLECTIONS_NAV} from '~/lib/navigation';

export interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({isOpen, onClose}) => {
  const location = useLocation();
  const isHome = location.pathname === '/' || location.pathname === '';

  // Automatically close drawer when route changes
  useEffect(() => {
    if (isOpen) {
      onClose();
    }
  }, [location.pathname]);

  // Dynamic Theme: Smoked Obsidian Glass for Homepage, Pure Canvas Glass for Non-Homepage
  // STRICT RULE: No card, no line, no border anywhere.
  const theme = isHome
    ? {
        bg: 'bg-[#0E0C0A]/95 backdrop-blur-2xl text-white',
        logoSrc: '/logo-header-white.webp?v=white',
        logoFilter: 'brightness-0 invert',
        closeBtn:
          'text-neutral-300 hover:text-white bg-white/10 hover:bg-white/15',
        primaryLink:
          'text-neutral-100 hover:text-[#C29B4A]',
        secondaryLink:
          'text-neutral-400 hover:text-neutral-200',
        kicker: 'text-[#C29B4A]',
        categoryLink:
          'text-neutral-300 hover:text-[#E5BA82]',
        guaranteeIcon: 'text-[#C29B4A]',
        guaranteeTitle: 'text-white',
        guaranteeDesc: 'text-neutral-400',
        stickyFade:
          'bg-gradient-to-t from-[#0E0C0A] via-[#0E0C0A]/95 to-transparent',
        accountCapsule:
          'bg-white/[0.06] hover:bg-white/[0.1] text-white',
        accountAvatar: 'bg-[#C29B4A] text-[#0E0C0A]',
        accountBadge: 'bg-[#C29B4A]/20 text-[#E5BA82]',
        accountTitle: 'text-white',
        accountSub: 'text-neutral-400',
        accountArrow: 'text-[#C29B4A]',
        pillBadge: 'bg-white/10 text-neutral-300',
        goldBadge: 'bg-[#C29B4A]/20 text-[#E5BA82]',
      }
    : {
        bg: 'bg-[#FAF8F5]/96 backdrop-blur-2xl text-neutral-900',
        logoSrc: '/logo-header.webp',
        logoFilter: '',
        closeBtn:
          'text-neutral-600 hover:text-neutral-900 bg-black/[0.05] hover:bg-black/[0.08]',
        primaryLink:
          'text-neutral-900 hover:text-accent-cognac',
        secondaryLink:
          'text-neutral-600 hover:text-neutral-900',
        kicker: 'text-accent-cognac',
        categoryLink:
          'text-neutral-800 hover:text-accent-cognac',
        guaranteeIcon: 'text-accent-cognac',
        guaranteeTitle: 'text-neutral-900',
        guaranteeDesc: 'text-neutral-600',
        stickyFade:
          'bg-gradient-to-t from-[#FAF8F5] via-[#FAF8F5]/95 to-transparent',
        accountCapsule:
          'bg-black/[0.04] hover:bg-black/[0.07] text-neutral-900',
        accountAvatar: 'bg-neutral-900 text-white',
        accountBadge: 'bg-black/[0.06] text-neutral-700',
        accountTitle: 'text-neutral-900',
        accountSub: 'text-neutral-500',
        accountArrow: 'text-neutral-400 group-hover:text-neutral-900',
        pillBadge: 'bg-neutral-200/70 text-neutral-700',
        goldBadge: 'bg-accent-cognac/10 text-accent-cognac',
      };

  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DrawerContent
        side="full"
        className={`w-full h-[100dvh] flex flex-col select-none border-none outline-none ${theme.bg}`}
      >
        {/* 1. Header: Perfectly Centered Brand Logo + Tactile Close Action (No Line, No Border) */}
        <div className="relative flex items-center justify-between px-6 pt-5 pb-3 sticky top-0 z-20 shrink-0 select-none">
          {/* Symmetrical Left Spacer */}
          <div className="w-9 h-9" aria-hidden="true" />

          {/* Centered Brand Logo */}
          <Link
            to="/"
            onClick={onClose}
            className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
            aria-label="Reven Leather - Beranda"
          >
            <img
              src={theme.logoSrc}
              alt="Reven Leather"
              width={895}
              height={1161}
              className={`h-11 sm:h-12 w-auto object-contain transition-all ${theme.logoFilter}`}
            />
          </Link>

          {/* Right Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup menu navigasi"
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all active:scale-90 active:rotate-90 duration-200 cursor-pointer outline-none ${theme.closeBtn}`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2. Scrollable Body: Pure Atelier Typography & Spacious Rhythm (No Card, No Line, No Border) */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-9">
          {/* Primary Editorial Navigation Links */}
          <nav className="flex flex-col space-y-4">
            <Link
              to="/"
              onClick={onClose}
              className={`text-2xl sm:text-3xl font-serif font-normal tracking-tight transition-all active:scale-[0.98] animate-mobile-reveal delay-50 ${theme.primaryLink}`}
            >
              Beranda
            </Link>

            <Link
              to="/collections/all"
              onClick={onClose}
              className={`flex items-center justify-between text-2xl sm:text-3xl font-serif font-normal tracking-tight transition-all active:scale-[0.98] animate-mobile-reveal delay-100 ${theme.primaryLink}`}
            >
              <span>Semua Koleksi</span>
              <span
                className={`text-[9px] font-mono tracking-widest uppercase px-2.5 py-0.5 rounded-full font-semibold ${theme.pillBadge}`}
              >
                Archive
              </span>
            </Link>

            <Link
              to="/products/grafir-nama"
              onClick={onClose}
              className={`flex items-center justify-between text-2xl sm:text-3xl font-serif font-normal tracking-tight transition-all active:scale-[0.98] animate-mobile-reveal delay-150 ${theme.primaryLink}`}
            >
              <span>Layanan Grafir Laser</span>
              <span
                className={`text-[9px] font-mono tracking-widest uppercase px-2.5 py-0.5 rounded-full font-semibold ${theme.goldBadge}`}
              >
                Personal
              </span>
            </Link>

            <Link
              to="/#craftsmanship"
              onClick={onClose}
              className={`text-base sm:text-lg font-serif font-light transition-all active:scale-[0.98] pt-1 animate-mobile-reveal delay-200 ${theme.secondaryLink}`}
            >
              Kisah Atelier (Our Story)
            </Link>

            <Link
              to="/#features"
              onClick={onClose}
              className={`text-base sm:text-lg font-serif font-light transition-all active:scale-[0.98] animate-mobile-reveal delay-250 ${theme.secondaryLink}`}
            >
              Karakter &amp; Durabilitas Kulit
            </Link>
          </nav>

          {/* Catalogue Archive Categories (Pure Typography Grid, No Card, No Border, No Numbers) */}
          <div className="pt-2 animate-mobile-reveal delay-200">
            <div className="flex items-center justify-between mb-4">
              <span
                className={`text-[10px] font-mono uppercase tracking-[0.28em] font-semibold ${theme.kicker}`}
              >
                Katalog Produk Kulit
              </span>
              <Link
                to="/collections/all"
                onClick={onClose}
                className={`text-[11px] font-mono tracking-wider uppercase transition-opacity hover:underline active:opacity-75 ${theme.secondaryLink}`}
              >
                Lihat Semua
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5">
              {COLLECTIONS_NAV.map((col) => (
                <Link
                  key={col.handle}
                  to={`/collections/${col.handle}`}
                  onClick={onClose}
                  className={`group flex items-center justify-between py-1.5 transition-all active:scale-[0.98] ${theme.categoryLink}`}
                >
                  <span className="text-lg sm:text-xl font-serif font-normal tracking-tight group-hover:translate-x-1 transition-transform">
                    {col.title}
                  </span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-[#C29B4A]" />
                </Link>
              ))}
            </div>
          </div>

          {/* Atelier Hallmark Guarantee (Clean Typographic Note, No Card Box, No Border) */}
          <div className="pt-2 pb-4 animate-mobile-reveal delay-250">
            <div className="flex items-start gap-3">
              <ShieldCheck className={`w-4 h-4 shrink-0 mt-0.5 ${theme.guaranteeIcon}`} />
              <div className="space-y-0.5">
                <h4 className={`text-xs font-semibold tracking-wide ${theme.guaranteeTitle}`}>
                  Garansi Servis Resmi 1 Tahun
                </h4>
                <p className={`text-[11px] font-light leading-relaxed ${theme.guaranteeDesc}`}>
                  100% genuine cowhide atelier. Gratis perbaikan jahitan, resleting, dan aksesoris logam langsung dari workshop.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Sticky Bottom: Official Atelier Account Member Touchpoint (Seamless Glass Gradient Fade, No Line, No Border) */}
        <div
          className={`sticky bottom-0 left-0 right-0 px-5 pt-4 pb-5 z-20 shrink-0 transition-colors animate-mobile-reveal delay-300 ${theme.stickyFade}`}
        >
          <a
            href={ACCOUNT_URL}
            onClick={onClose}
            className={`flex items-center justify-between p-3.5 rounded-full transition-all active:scale-[0.98] duration-150 group select-none ${theme.accountCapsule}`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform ${theme.accountAvatar}`}
              >
                <User className="w-4 h-4" />
              </div>
              <div className="min-w-0 text-left">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-medium tracking-wide ${theme.accountTitle}`}>
                    Akun Pelanggan
                  </span>
                  <span
                    className={`text-[9px] font-mono font-medium px-2 py-0.5 rounded-full uppercase tracking-wider ${theme.accountBadge}`}
                  >
                    Member
                  </span>
                </div>
                <p className={`text-[11px] truncate mt-0.5 font-light ${theme.accountSub}`}>
                  Masuk • Cek Status Pesanan &amp; Garansi
                </p>
              </div>
            </div>
            <ArrowRight
              className={`w-4 h-4 group-hover:translate-x-0.5 transition-all shrink-0 ml-2 ${theme.accountArrow}`}
            />
          </a>
        </div>
      </DrawerContent>
    </Drawer>
  );
};
