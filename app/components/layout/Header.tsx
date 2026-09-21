import React, {useState, useEffect} from 'react';
import {Link} from 'react-router';
import {Search, ShoppingBag, Menu, ChevronDown} from 'lucide-react';
import {MegaMenu} from './MegaMenu';

export interface HeaderProps {
  cartQuantity?: number;
  onOpenCart?: () => void;
  onOpenSearch?: () => void;
  onOpenMobileNav?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartQuantity = 0,
  onOpenCart,
  onOpenSearch,
  onOpenMobileNav,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'backdrop-blur-md bg-canvas/90 border-b border-border-subtle shadow-xs py-3'
          : 'bg-canvas border-b border-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Left: Mobile Hamburger & Desktop Nav */}
        <div className="flex items-center gap-6">
          <button
            onClick={onOpenMobileNav}
            aria-label="Buka menu navigasi"
            className="md:hidden p-2 -ml-2 text-text-primary hover:text-accent-cognac transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium tracking-wide">
            <button
              onMouseEnter={() => setIsMegaMenuOpen(true)}
              onClick={() => setIsMegaMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 text-text-primary hover:text-accent-cognac transition-colors py-1 cursor-pointer outline-none"
            >
              <span>Koleksi</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 text-text-muted ${
                  isMegaMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <Link
              to="/collections/handbag-clutch"
              className="text-text-secondary hover:text-text-primary transition-colors py-1"
            >
              Clutch & Handbag
            </Link>

            <Link
              to="/collections/sling-bag"
              className="text-text-secondary hover:text-text-primary transition-colors py-1"
            >
              Sling Bag
            </Link>

            <Link
              to="/collections/dompet-wallet"
              className="text-text-secondary hover:text-text-primary transition-colors py-1"
            >
              Dompet
            </Link>

            <Link
              to="/#craftsmanship"
              className="text-text-secondary hover:text-text-primary transition-colors py-1"
            >
              Cerita Kulit
            </Link>
          </nav>
        </div>

        {/* Center: Brand Identity Logo */}
        <div className="flex items-center justify-center text-center">
          <Link
            to="/"
            className="group flex flex-col items-center justify-center select-none"
          >
            <span className="font-serif text-2xl sm:text-3xl font-medium tracking-[0.2em] uppercase text-text-primary group-hover:text-accent-cognac transition-colors">
              REVEN
            </span>
            <span className="text-[9px] uppercase tracking-[0.35em] text-text-muted font-sans font-semibold -mt-1">
              LEATHER
            </span>
          </Link>
        </div>

        {/* Right: Actions (Search, Cart) */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenSearch}
            aria-label="Cari produk kulit (⌘K)"
            className="p-2 text-text-primary hover:text-accent-cognac hover:bg-surface-elevated rounded-full transition-colors cursor-pointer inline-flex items-center gap-2"
          >
            <Search className="w-5 h-5" />
            <kbd className="hidden lg:inline-flex items-center text-[10px] font-mono text-text-muted border border-border-subtle rounded px-1.5 py-0.5 bg-surface">
              ⌘K
            </kbd>
          </button>

          <button
            onClick={onOpenCart}
            aria-label={`Keranjang belanja (${cartQuantity} item)`}
            className="p-2 text-text-primary hover:text-accent-cognac hover:bg-surface-elevated rounded-full transition-colors cursor-pointer relative"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartQuantity > 0 && (
              <span className="absolute top-1 right-1 bg-accent-cognac text-white text-[10px] font-mono font-bold w-4 h-4 rounded-full flex items-center justify-center animate-scale-in">
                {cartQuantity > 99 ? '99+' : cartQuantity}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* MegaMenu Dropdown */}
      <MegaMenu
        isOpen={isMegaMenuOpen}
        onClose={() => setIsMegaMenuOpen(false)}
      />
    </header>
  );
};
