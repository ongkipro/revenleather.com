import React from 'react';
import {useFetcher, useRouteLoaderData, useLocation, Link} from 'react-router';
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
  DrawerClose,
} from '~/components/ui/Drawer';
import {X} from 'lucide-react';
import {AtelierBagIcon} from '~/components/ui/AtelierBagIcon';
import {CartLineItem} from './CartLineItem';
import {CartMilestoneBar} from './CartMilestoneBar';
import {OrderNotes} from './OrderNotes';
import {CheckoutButton} from './CheckoutButton';
import {EmptyCartRecovery} from './EmptyCartRecovery';
import {formatIDR} from '~/lib/currency';
import type {CartApiQueryFragment} from 'storefrontapi.generated';

interface CartDrawerProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  cart?: CartApiQueryFragment | null;
  onCartChange?: (cart: CartApiQueryFragment) => void;
}

export function CartDrawer({
  isOpen,
  onOpenChange,
  cart: propCart,
  onCartChange,
}: CartDrawerProps) {
  const location = useLocation();
  const isHome = location.pathname === '/' || location.pathname === '';

  const rootData = useRouteLoaderData('root') as {
    cart?: CartApiQueryFragment | null;
  } | undefined;

  const fetcher = useFetcher<{cart?: CartApiQueryFragment}>();

  // Optimistic cart state: prefer fetcher response if available, else propCart, else root loader cart
  const cart: CartApiQueryFragment | null =
    fetcher.data?.cart || propCart || rootData?.cart || null;

  // Broadcast cart mutations to global listeners
  React.useEffect(() => {
    if (fetcher.data?.cart) {
      onCartChange?.(fetcher.data.cart);
      if (typeof window !== 'undefined') {
        window.dispatchEvent(
          new CustomEvent('cart-updated', {detail: {cart: fetcher.data.cart}}),
        );
      }
    }
  }, [fetcher.data?.cart]);

  const lines = cart?.lines?.nodes || [];
  const totalQuantity = cart?.totalQuantity || 0;
  const subtotalAmount = cart?.cost?.subtotalAmount?.amount
    ? parseFloat(cart.cost.subtotalAmount.amount)
    : 0;
  const checkoutUrl = cart?.checkoutUrl;

  const isMutating = fetcher.state === 'submitting';

  // Handle quantity update
  const handleUpdateQuantity = (lineId: string, quantity: number) => {
    fetcher.submit(
      {
        action: 'LinesUpdate',
        lines: JSON.stringify([{id: lineId, quantity}]),
      },
      {action: '/cart', method: 'POST'},
    );
  };

  // Handle remove line
  const handleRemoveLine = (lineId: string) => {
    fetcher.submit(
      {
        action: 'LinesRemove',
        lineIds: JSON.stringify([lineId]),
      },
      {action: '/cart', method: 'POST'},
    );
  };

  // Handle save order note
  const handleSaveNote = (note: string) => {
    fetcher.submit(
      {
        action: 'UpdateNote',
        note,
      },
      {action: '/cart', method: 'POST'},
    );
  };

  // Handle quick add from empty state
  const handleQuickAdd = (item: {title: string; price: number; handle: string}) => {
    const sampleVariantId =
      lines[0]?.merchandise?.id || 'gid://shopify/ProductVariant/45829102938192';

    fetcher.submit(
      {
        action: 'LinesAdd',
        lines: JSON.stringify([
          {
            merchandiseId: sampleVariantId,
            quantity: 1,
          },
        ]),
      },
      {action: '/cart', method: 'POST'},
    );
  };

  // Dynamic Theme: Obsidian Dark Glass for Homepage, Pure Silk Glass for Non-Homepage (Frameless, Borderless)
  const theme = isHome
    ? {
        bg: 'bg-[#0E0C0A]/96 backdrop-blur-2xl text-white',
        headerBg: 'bg-[#0E0C0A]/90 shadow-[0_4px_20px_rgba(0,0,0,0.4)]',
        closeBtn:
          'text-neutral-300 hover:text-white bg-white/10 hover:bg-white/15',
        iconWrap: 'bg-[#C29B4A]/15 text-[#C29B4A]',
        title: 'text-white',
        badge: 'bg-white/10 text-[#E5BA82]',
        footerBg: 'bg-[#0E0C0A]/95 shadow-[0_-15px_35px_rgba(0,0,0,0.6)]',
        footerLabel: 'text-neutral-400',
        footerPrice: 'text-white',
        footerNote: 'text-neutral-400',
      }
    : {
        bg: 'bg-[#FAF8F5]/98 backdrop-blur-2xl text-neutral-900',
        headerBg: 'bg-[#FAF8F5]/90 shadow-[0_4px_20px_rgba(0,0,0,0.03)]',
        closeBtn:
          'text-neutral-600 hover:text-neutral-900 bg-black/[0.05] hover:bg-black/[0.08]',
        iconWrap: 'bg-accent-cognac/10 text-accent-cognac',
        title: 'text-neutral-900',
        badge: 'bg-neutral-200/70 text-neutral-700',
        footerBg: 'bg-[#FAF8F5]/95 shadow-[0_-15px_35px_rgba(0,0,0,0.04)]',
        footerLabel: 'text-neutral-600',
        footerPrice: 'text-neutral-900',
        footerNote: 'text-neutral-500',
      };

  return (
    <Drawer open={isOpen} onOpenChange={onOpenChange}>
      <DrawerContent
        side="right"
        className={`w-full h-[100dvh] sm:h-full sm:max-w-md flex flex-col shadow-2xl select-none border-none outline-none ${theme.bg}`}
      >
        {/* 1. Header: Symmetrical Atelier Luxury Top Bar (Frameless) */}
        <div className={`flex items-center justify-between px-5 sm:px-6 py-4 backdrop-blur-md sticky top-0 z-20 shrink-0 ${theme.headerBg}`}>
          <div className="flex items-center gap-2.5">
            <div className={`w-8 h-8 rounded-none flex items-center justify-center shrink-0 ${theme.iconWrap}`}>
              <AtelierBagIcon className="w-4 h-4" />
            </div>
            <DrawerTitle className={`font-serif text-base sm:text-lg font-normal flex items-center gap-2 ${theme.title}`}>
              <span>Tas Belanja Atelier</span>
              <span className={`text-[9px] font-mono font-medium px-1.5 py-0.5 rounded-none ${theme.badge}`}>
                {totalQuantity}
              </span>
            </DrawerTitle>
          </div>

          <DrawerClose asChild>
            <button
              type="button"
              aria-label="Tutup keranjang"
              className={`w-9 h-9 rounded-none flex items-center justify-center transition-all duration-200 active:scale-90 active:rotate-90 cursor-pointer outline-none ${theme.closeBtn}`}
            >
              <X className="w-4 h-4" />
            </button>
          </DrawerClose>
        </div>

        {/* 2. Scrollable Body: Milestone Bar, Items & Notes (Frameless, Borderless) */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4 space-y-4">
          {lines.length === 0 ? (
            <EmptyCartRecovery
              onQuickAdd={handleQuickAdd}
              isAdding={isMutating}
              isDark={isHome}
            />
          ) : (
            <div className="space-y-4">
              {/* Dynamic Free Gift & Free Shipping Milestone Bar */}
              <CartMilestoneBar subtotal={subtotalAmount} isDark={isHome} />

              {/* Line Items List */}
              <div className="space-y-3">
                {lines.map((line) => (
                  <CartLineItem
                    key={line.id}
                    line={line}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemove={handleRemoveLine}
                    isUpdating={isMutating}
                    isDark={isHome}
                  />
                ))}
              </div>

              {/* Order Notes & Gift Packaging Textarea */}
              <OrderNotes
                initialNote={cart?.note || ''}
                onSaveNote={handleSaveNote}
                isSaving={isMutating}
                isDark={isHome}
              />
            </div>
          )}
        </div>

        {/* 3. Drawer Footer with Subtotal & Direct Official Checkout Hand-off */}
        {lines.length > 0 && (
          <div className={`sticky bottom-0 left-0 right-0 backdrop-blur-xl p-5 space-y-3 shrink-0 ${theme.footerBg}`}>
            <div className="flex items-center justify-between text-sm">
              <span className={`text-xs uppercase font-mono tracking-wider ${theme.footerLabel}`}>
                Subtotal Pesanan:
              </span>
              <span className={`font-bold font-mono text-lg ${theme.footerPrice}`}>
                {formatIDR(subtotalAmount)}
              </span>
            </div>

            <p className={`text-[11px] font-light ${theme.footerNote}`}>
              Ongkos kirim dan garansi servis resmi 1 tahun dihitung otomatis saat checkout.
            </p>

            <CheckoutButton
              checkoutUrl={checkoutUrl}
              disabled={isMutating || !checkoutUrl}
              isDark={isHome}
            />

            <div className="text-center pt-1">
              <Link
                to="/cart"
                onClick={() => onOpenChange(false)}
                className={`inline-flex items-center justify-center text-xs font-mono tracking-wider uppercase underline underline-offset-4 py-1 transition-colors ${
                  isHome
                    ? 'text-neutral-400 hover:text-white'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                Lihat Tas Belanja Lengkap
              </Link>
            </div>
          </div>
        )}
      </DrawerContent>
    </Drawer>
  );
}
