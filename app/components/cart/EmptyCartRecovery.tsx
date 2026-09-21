import React from 'react';
import {ShoppingBag, Plus, Sparkles} from 'lucide-react';
import {Button} from '~/components/ui/Button';
import {formatIDR} from '~/lib/currency';

interface EmptyCartRecoveryProps {
  onQuickAdd: (item: {title: string; price: number; handle: string}) => void;
  isAdding?: boolean;
}

const CURATED_ACCESSORIES = [
  {
    title: 'Reven Saka Card Holder',
    category: 'Card Wallet Kulit',
    price: 125000,
    handle: 'saka-card-holder',
    image:
      'https://cdn.shopify.com/s/files/1/0951/4172/4454/files/reven-card-holder.webp',
  },
  {
    title: 'Reven Batara ID Card Lanyard',
    category: 'ID Card Holder',
    price: 95000,
    handle: 'batara-id-card',
    image:
      'https://cdn.shopify.com/s/files/1/0951/4172/4454/files/reven-id-card.webp',
  },
  {
    title: 'Reven Premium Leather Care Balm',
    category: 'Perawatan Kulit',
    price: 65000,
    handle: 'leather-care-balm',
    image:
      'https://cdn.shopify.com/s/files/1/0951/4172/4454/files/reven-balm.webp',
  },
];

export function EmptyCartRecovery({
  onQuickAdd,
  isAdding = false,
}: EmptyCartRecoveryProps) {
  return (
    <div className="py-6 px-2 text-center">
      {/* Empty State Hero */}
      <div className="w-16 h-16 rounded-full bg-surface-elevated border border-border-subtle flex items-center justify-center mx-auto mb-4 text-accent-cognac">
        <ShoppingBag className="w-7 h-7" />
      </div>

      <h3 className="font-serif text-xl text-text-primary font-normal mb-1">
        Keranjang Belanja Masih Kosong
      </h3>
      <p className="text-xs text-text-tertiary max-w-xs mx-auto mb-6 font-light">
        Belum ada mahakarya kulit sapi asli yang ditambahkan. Temukan aksesoris artisan pelengkap harian Anda:
      </p>

      {/* 3 Quick-Add Accessory Cards */}
      <div className="text-left space-y-3 pt-3 border-t border-border-subtle">
        <div className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-text-tertiary mb-2">
          <Sparkles className="w-3 h-3 text-accent-cognac" />
          <span>Aksesoris Kulit Terlaris (Quick Add):</span>
        </div>

        {CURATED_ACCESSORIES.map((item) => (
          <div
            key={item.handle}
            className="flex items-center justify-between p-3 rounded-xl border border-border-subtle bg-surface hover:border-accent-cognac transition-colors"
          >
            <div className="min-w-0 flex-1 pr-2">
              <span className="text-[10px] text-accent-cognac font-medium block">
                {item.category}
              </span>
              <h4 className="text-xs font-semibold text-text-primary truncate">
                {item.title}
              </h4>
              <span className="text-xs font-bold text-text-primary">
                {formatIDR(item.price)}
              </span>
            </div>

            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={isAdding}
              onClick={() => onQuickAdd(item)}
              className="rounded-full px-3 py-1 h-8 text-xs border-border-strong hover:border-accent-cognac hover:bg-accent-cognac hover:text-white shrink-0"
            >
              <Plus className="w-3.5 h-3.5 mr-1" />
              <span>Tambah</span>
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
