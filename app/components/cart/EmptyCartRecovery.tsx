import {Plus} from 'lucide-react';
import {AtelierBagIcon} from '~/components/ui/AtelierBagIcon';
import {Button} from '~/components/ui/Button';
import {formatIDR} from '~/lib/currency';

interface EmptyCartRecoveryProps {
  onQuickAdd: (item: {title: string; price: number; handle: string}) => void;
  isAdding?: boolean;
  isDark?: boolean;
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
  isDark = false,
}: EmptyCartRecoveryProps) {
  return (
    <div className="py-6 px-2 text-center">
      {/* Empty State Hero (Frameless) */}
      <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
        isDark ? 'bg-white/5 text-[#C29B4A]' : 'bg-black/[0.04] text-accent-cognac'
      }`}>
        <AtelierBagIcon className="w-7 h-7" />
      </div>

      <h3 className={`font-serif text-xl font-normal mb-1 ${isDark ? 'text-white' : 'text-text-primary'}`}>
        Keranjang Belanja Masih Kosong
      </h3>
      <p className={`text-xs max-w-xs mx-auto mb-6 font-light ${isDark ? 'text-neutral-400' : 'text-text-tertiary'}`}>
        Belum ada mahakarya kulit sapi asli yang ditambahkan. Temukan aksesoris artisan pelengkap harian Anda:
      </p>

      {/* 3 Quick-Add Accessory Items (Frameless) */}
      <div className="text-left space-y-2.5 pt-2">
        <div className={`text-[11px] font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-neutral-400' : 'text-text-tertiary'}`}>
          <span>Aksesoris Kulit Terlaris (Quick Add):</span>
        </div>

        {CURATED_ACCESSORIES.map((item) => (
          <div
            key={item.handle}
            className={`flex items-center justify-between p-3 rounded-2xl transition-colors ${
              isDark
                ? 'bg-white/[0.04] hover:bg-white/[0.08]'
                : 'bg-black/[0.03] hover:bg-black/[0.05]'
            }`}
          >
            <div className="min-w-0 flex-1 pr-2">
              <span className={`text-[10px] font-medium block ${isDark ? 'text-[#E5BA82]' : 'text-accent-cognac'}`}>
                {item.category}
              </span>
              <h4 className={`text-xs font-semibold truncate ${isDark ? 'text-white' : 'text-text-primary'}`}>
                {item.title}
              </h4>
              <span className={`text-xs font-bold font-mono ${isDark ? 'text-white' : 'text-text-primary'}`}>
                {formatIDR(item.price)}
              </span>
            </div>

            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={isAdding}
              onClick={() => onQuickAdd(item)}
              className={`rounded-full px-3 py-1 h-8 text-xs shrink-0 cursor-pointer border-none shadow-xs ${
                isDark
                  ? 'bg-white/10 text-neutral-200 hover:text-[#0E0C0A] hover:bg-[#C29B4A]'
                  : 'bg-black/[0.06] text-neutral-800 hover:bg-accent-cognac hover:text-white'
              }`}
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
