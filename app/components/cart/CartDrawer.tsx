import React, {useState, useEffect} from 'react';
import {useFetcher, useRouteLoaderData} from 'react-router';
import {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerClose,
} from '~/components/ui/Drawer';
import {X, ShoppingBag} from 'lucide-react';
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
    // For quick add items, find or use first available variant ID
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
      <DrawerContent side="right" className="w-full sm:max-w-md flex flex-col">
        {/* Drawer Header */}
        <DrawerHeader className="flex items-center justify-between border-b border-border-subtle py-4 px-5">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-accent-cognac" />
            <DrawerTitle className="font-serif text-lg font-normal text-text-primary">
              Keranjang Belanja ({totalQuantity})
            </DrawerTitle>
          </div>
          <DrawerClose asChild>
            <button
              type="button"
              className="p-1.5 rounded-full text-text-tertiary hover:text-text-primary hover:bg-surface-elevated transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </DrawerClose>
        </DrawerHeader>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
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
              <div className="divide-y divide-border-subtle">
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

        {/* Drawer Footer with Subtotal & Checkout Button */}
        {lines.length > 0 && (
          <div className="border-t border-border-subtle bg-surface p-5 space-y-3 shadow-lg">
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-secondary">Subtotal Pesanan:</span>
              <span className="font-bold font-mono text-base text-text-primary">
                {formatIDR(subtotalAmount)}
              </span>
            </div>

            <p className="text-[11px] text-text-tertiary">
              Ongkos kirim dan diskon promo akan dihitung otomatis saat checkout.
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
