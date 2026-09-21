import React from 'react';
import {useFetcher, useRouteLoaderData} from 'react-router';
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
}

export function CartDrawer({isOpen, onOpenChange}: CartDrawerProps) {
  const rootData = useRouteLoaderData('root') as {
    cart?: CartApiQueryFragment | null;
  } | undefined;

  const fetcher = useFetcher<{cart?: CartApiQueryFragment}>();

  // Optimistic cart state: prefer fetcher response if available, else root loader cart
  const cart: CartApiQueryFragment | null =
    fetcher.data?.cart || rootData?.cart || null;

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

  return (
    <Drawer open={isOpen} onOpenChange={onOpenChange}>
      <DrawerContent
        side="right"
        className="w-full h-[100dvh] sm:h-full sm:max-w-md flex flex-col bg-[#FAF8F5]/98 backdrop-blur-2xl text-text-primary shadow-2xl select-none"
      >
        {/* 1. Header: Symmetrical Atelier Luxury Top Bar */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-black/[0.06] bg-[#FAF8F5]/85 backdrop-blur-md sticky top-0 z-20 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-accent-cognac/10 text-accent-cognac flex items-center justify-center shrink-0">
              <AtelierBagIcon className="w-4 h-4" />
            </div>
            <DrawerTitle className="font-serif text-base sm:text-lg font-normal text-text-primary flex items-center gap-2">
              <span>Tas Belanja Atelier</span>
              <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-neutral-200/70 text-neutral-700">
                {totalQuantity}
              </span>
            </DrawerTitle>
          </div>

          <DrawerClose asChild>
            <button
              type="button"
              aria-label="Tutup keranjang"
              className="w-9 h-9 rounded-full flex items-center justify-center text-neutral-600 hover:text-neutral-900 bg-black/[0.04] hover:bg-black/[0.08] active:scale-90 active:rotate-90 transition-all duration-200 cursor-pointer outline-none"
            >
              <X className="w-4 h-4" />
            </button>
          </DrawerClose>
        </div>

        {/* 2. Scrollable Body: Milestone Bar, Items & Notes */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4 space-y-4">
          {lines.length === 0 ? (
            <EmptyCartRecovery
              onQuickAdd={handleQuickAdd}
              isAdding={isMutating}
            />
          ) : (
            <div className="space-y-4">
              {/* Dynamic Free Gift & Free Shipping Milestone Bar */}
              <CartMilestoneBar subtotal={subtotalAmount} />

              {/* Line Items List */}
              <div className="divide-y divide-black/[0.06]">
                {lines.map((line) => (
                  <CartLineItem
                    key={line.id}
                    line={line}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemove={handleRemoveLine}
                    isUpdating={isMutating}
                  />
                ))}
              </div>

              {/* Order Notes & Gift Packaging Textarea */}
              <OrderNotes
                initialNote={cart?.note || ''}
                onSaveNote={handleSaveNote}
                isSaving={isMutating}
              />
            </div>
          )}
        </div>

        {/* 3. Drawer Footer with Subtotal & Direct Official Checkout Hand-off */}
        {lines.length > 0 && (
          <div className="sticky bottom-0 left-0 right-0 border-t border-black/[0.06] bg-[#FAF8F5]/95 backdrop-blur-xl p-5 space-y-3 shrink-0 shadow-[0_-10px_30px_rgba(0,0,0,0.03)]">
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-secondary text-xs uppercase font-mono tracking-wider">
                Subtotal Pesanan:
              </span>
              <span className="font-bold font-mono text-lg text-text-primary">
                {formatIDR(subtotalAmount)}
              </span>
            </div>

            <p className="text-[11px] text-text-tertiary font-light">
              Ongkos kirim dan garansi servis resmi 1 tahun dihitung otomatis saat checkout.
            </p>

            <CheckoutButton
              checkoutUrl={checkoutUrl}
              disabled={isMutating || !checkoutUrl}
            />
          </div>
        )}
      </DrawerContent>
    </Drawer>
  );
}
