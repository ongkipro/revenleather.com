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
  {id: 'all', label: 'Semua Koleksi'},
  {id: 'handbag', label: 'Clutch & Handbag', keyword: 'clutch'},
  {id: 'sling', label: 'Sling Bag', keyword: 'sling'},
  {id: 'wallet', label: 'Dompet & Wallet', keyword: 'wallet'},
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
        (tab.id === 'handbag' && (handle.includes('pouch') || title.includes('pouch') || handle.includes('handbag'))) ||
        (tab.id === 'wallet' && (handle.includes('dompet') || title.includes('dompet') || handle.includes('alw') || handle.includes('gavin'))) ||
        (tab.id === 'belt' && (handle.includes('gesper') || handle.includes('sabuk') || handle.includes('bisma')))
      );
    });

    return matches.length > 0 ? matches.slice(0, 8) : products.slice(0, 8);
  }, [products, activeTab]);

  return (
    <section className="py-20 lg:py-24 bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-accent-cognac font-medium">
              Curated Selection • Most Revered
            </span>
            <Heading variant="h2" className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal tracking-tight text-text-primary">
              Karya Paling Diminati
            </Heading>
          </div>

          {/* Filter Tabs - Clean Minimal Without Clunky Borders */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-medium tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-text-primary text-white shadow-md'
                    : 'text-text-secondary hover:text-text-primary bg-black/5 hover:bg-black/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid - Clean 1:1 Aspect Ratio Products */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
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
