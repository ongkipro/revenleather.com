import React from 'react';
import {Link} from '~/components/ui/LocaleLink';
import {Home, Grid, Search, ShoppingBag} from 'lucide-react';

export interface BottomNavProps {
  cartQuantity?: number;
  onOpenCart?: () => void;
  onOpenSearch?: () => void;
  onOpenCollections?: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  cartQuantity = 0,
  onOpenCart,
  onOpenSearch,
  onOpenCollections,
}) => {
  return (
    <nav
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 backdrop-blur-xl bg-canvas/95 py-2.5 px-6 shadow-[0_-8px_30px_rgba(0,0,0,0.06)] select-none"
    >
      <div className="flex items-center justify-between max-w-md mx-auto">
        <Link
          to="/"
          className="flex flex-col items-center gap-1 text-text-secondary hover:text-accent-cognac transition-colors"
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-medium tracking-tight">Home</span>
        </Link>

        <button
          onClick={onOpenCollections}
          className="flex flex-col items-center gap-1 text-text-secondary hover:text-accent-cognac transition-colors cursor-pointer outline-none"
        >
          <Grid className="w-5 h-5" />
          <span className="text-[10px] font-medium tracking-tight">Collections</span>
        </button>

        <button
          onClick={onOpenSearch}
          className="flex flex-col items-center gap-1 text-text-secondary hover:text-accent-cognac transition-colors cursor-pointer outline-none"
        >
          <Search className="w-5 h-5" />
          <span className="text-[10px] font-medium tracking-tight">Search</span>
        </button>

        <button
          onClick={onOpenCart}
          className="flex flex-col items-center gap-1 text-text-secondary hover:text-accent-cognac transition-colors cursor-pointer outline-none relative"
        >
          <ShoppingBag className="w-5 h-5" />
          {cartQuantity > 0 && (
            <span className="absolute -top-1 -right-2 bg-accent-cognac text-white text-[9px] font-mono font-bold min-w-4 h-4 px-1 rounded-none flex items-center justify-center shadow-xs">
              {cartQuantity > 99 ? '99+' : cartQuantity}
            </span>
          )}
          <span className="text-[10px] font-medium tracking-tight">Bag</span>
        </button>
      </div>
    </nav>
  );
};
