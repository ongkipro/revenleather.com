import React, {useState, useMemo} from 'react';
import {Heading} from '~/components/ui/Heading';
import {ProductCard} from '~/components/product/ProductCard';
import type {ProductCardFragment} from 'storefrontapi.generated';

export interface BestsellerTabsProps {
  products: ProductCardFragment[];
  onQuickAdd?: (variantId: string) => void;
  isLoading?: boolean;
}

const TABS = [
  {id: 'all', label: 'Semua Produk'},
  {id: 'handbag', label: 'Clutch & Handbag', keyword: 'clutch'},
  {id: 'sling', label: 'Sling Bag', keyword: 'sling'},
  {id: 'wallet', label: 'Dompet Kulit', keyword: 'wallet'},
  {id: 'belt', label: 'Ikat Pinggang', keyword: 'belt'},
];

export const BestsellerTabs: React.FC<BestsellerTabsProps> = ({
  products,
  onQuickAdd,
  isLoading,
}) => {
  const [activeTab, setActiveTab] = useState('all');

  const filteredProducts = useMemo(() => {
    if (activeTab === 'all') return products.slice(0, 8);

    const tab = TABS.find((t) => t.id === activeTab);
    if (!tab || !tab.keyword) return products.slice(0, 8);

    const matches = products.filter((p) => {
      const handle = p.handle.toLowerCase();
      const title = p.title.toLowerCase();
      return (
        handle.includes(tab.keyword!) ||
        title.includes(tab.keyword!) ||
        (tab.id === 'handbag' && (handle.includes('pouch') || title.includes('pouch'))) ||
        (tab.id === 'wallet' && (handle.includes('dompet') || title.includes('dompet') || handle.includes('alw'))) ||
        (tab.id === 'belt' && (handle.includes('gesper') || title.includes('sabuk')))
      );
    });

    return matches.length > 0 ? matches.slice(0, 8) : products.slice(0, 8);
  }, [products, activeTab]);

  return (
    <section className="py-20 bg-canvas border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-accent-cognac font-bold">
              Paling Diminati Pria Berkelas
            </span>
            <Heading variant="h2" className="mt-1">
              Karya Terlaris Minggu Ini
            </Heading>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-accent-cognac text-white shadow-sm'
                    : 'bg-surface text-text-secondary hover:text-text-primary border border-border-subtle'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onQuickAdd={onQuickAdd}
              isLoading={isLoading}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
