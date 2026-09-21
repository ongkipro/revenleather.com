import React, {useState, useEffect, useRef} from 'react';
import {Link, useNavigate} from 'react-router';
import {Search, X, Sparkles, Folder, ArrowRight, Loader2} from 'lucide-react';
import {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogContent,
} from '~/components/ui/Dialog';
import {ZeroSearchResult} from './ZeroSearchResult';
import {formatIDR} from '~/lib/currency';
import {Image} from '@shopify/hydrogen';

interface SearchModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

interface SearchProduct {
  id: string;
  title: string;
  handle: string;
  featuredImage?: {
    url: string;
    altText?: string | null;
  } | null;
  priceRange?: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  };
}

interface SearchCollection {
  id: string;
  title: string;
  handle: string;
}

export function SearchModal({isOpen, onOpenChange}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState<SearchProduct[]>([]);
  const [collections, setCollections] = useState<SearchCollection[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
      setProducts([]);
      setCollections([]);
      setHasSearched(false);
    }
  }, [isOpen]);

  // Global ⌘K / Ctrl+K keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        onOpenChange(!isOpen);
      }
      if (e.key === 'Escape' && isOpen) {
        onOpenChange(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onOpenChange]);

  // 150ms debounced search effect
  useEffect(() => {
    if (!query.trim()) {
      setProducts([]);
      setCollections([]);
      setIsLoading(false);
      setHasSearched(false);
      return;
    }

    setIsLoading(true);
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/predictive-search?q=${encodeURIComponent(query.trim())}`,
        );
        if (res.ok) {
          const data = (await res.json()) as {
            products: SearchProduct[];
            collections: SearchCollection[];
          };
          setProducts(data.products || []);
          setCollections(data.collections || []);
          setHasSearched(true);
        }
      } catch (err) {
        console.error('Search fetch failed:', err);
      } finally {
        setIsLoading(false);
      }
    }, 150);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSelectLink = (path: string) => {
    onOpenChange(false);
    navigate(path);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 p-4">
          <div className="relative w-full max-w-2xl bg-surface rounded-2xl shadow-2xl border border-border-subtle overflow-hidden flex flex-col max-h-[80vh] animate-in fade-in zoom-in-95 duration-200">
            {/* Search Input Bar */}
            <div className="relative flex items-center px-4 py-3.5 border-b border-border-subtle bg-surface">
              <Search className="w-5 h-5 text-accent-cognac shrink-0 mr-3" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari clutch, sling bag, dompet, jenis kulit..."
                className="w-full bg-transparent text-sm sm:text-base text-text-primary placeholder:text-text-tertiary focus:outline-none"
              />
              {isLoading ? (
                <Loader2 className="w-4 h-4 text-accent-cognac animate-spin shrink-0 mr-2" />
              ) : query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="p-1 text-text-tertiary hover:text-text-primary mr-2 cursor-pointer"
                  aria-label="Hapus kata kunci"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : null}

              <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono text-text-tertiary bg-surface-elevated rounded border border-border-subtle">
                ESC
              </kbd>
            </div>

            {/* Modal Body / Results */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5">
              {/* State 1: Fresh / Empty query */}
              {!query.trim() && (
                <div className="py-6 px-2">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-text-tertiary block mb-3">
                    Koleksi Populer:
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {[
                      {title: 'Handbag & Clutch', handle: 'handbag-clutch'},
                      {title: 'Sling Bag Pria', handle: 'sling-bag'},
                      {title: 'Dompet & Wallet', handle: 'dompet-wallet'},
                      {title: 'Ikat Pinggang / Belt', handle: 'ikat-pinggang-belt'},
                      {title: 'Backpack Kulit', handle: 'backpack-tas-ransel'},
                      {title: 'Layanan Grafir Nama', handle: 'layanan-kustom'},
                    ].map((col) => (
                      <button
                        key={col.handle}
                        type="button"
                        onClick={() =>
                          handleSelectLink(`/collections/${col.handle}`)
                        }
                        className="flex items-center gap-2 p-2.5 rounded-xl border border-border-subtle bg-surface-elevated hover:border-accent-cognac text-xs font-medium text-text-primary text-left transition-colors cursor-pointer"
                      >
                        <Folder className="w-3.5 h-3.5 text-accent-cognac shrink-0" />
                        <span className="truncate">{col.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* State 2: Has Results */}
              {hasSearched && (products.length > 0 || collections.length > 0) && (
                <div className="space-y-5">
                  {/* Matching Collections */}
                  {collections.length > 0 && (
                    <div>
                      <span className="text-[11px] uppercase tracking-wider font-semibold text-text-tertiary block mb-2">
                        Koleksi Terkait:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {collections.map((col) => (
                          <button
                            key={col.id}
                            type="button"
                            onClick={() =>
                              handleSelectLink(`/collections/${col.handle}`)
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-surface-elevated text-text-secondary hover:text-accent-cognac hover:border-accent-cognac border border-border-subtle transition-colors cursor-pointer"
                          >
                            <Folder className="w-3 h-3 text-accent-cognac" />
                            <span>{col.title}</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Matching Products */}
                  {products.length > 0 && (
                    <div>
                      <span className="text-[11px] uppercase tracking-wider font-semibold text-text-tertiary block mb-2">
                        Produk Kulit ({products.length}):
                      </span>
                      <div className="divide-y divide-border-subtle">
                        {products.map((prod) => {
                          const price = prod.priceRange?.minVariantPrice.amount
                            ? parseFloat(prod.priceRange.minVariantPrice.amount)
                            : 0;

                          return (
                            <button
                              key={prod.id}
                              type="button"
                              onClick={() =>
                                handleSelectLink(`/products/${prod.handle}`)
                              }
                              className="w-full flex items-center gap-3 py-2.5 hover:bg-surface-elevated px-2 rounded-xl transition-colors text-left cursor-pointer group"
                            >
                              <div className="w-12 h-14 rounded-lg overflow-hidden bg-surface-elevated border border-border-subtle shrink-0">
                                {prod.featuredImage?.url ? (
                                  <Image
                                    data={{
                                      url: prod.featuredImage.url,
                                      altText:
                                        prod.featuredImage.altText || prod.title,
                                    }}
                                    sizes="56px"
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center text-[10px] text-text-tertiary">
                                    RL
                                  </div>
                                )}
                              </div>

                              <div className="min-w-0 flex-1">
                                <h4 className="text-xs sm:text-sm font-semibold text-text-primary group-hover:text-accent-cognac transition-colors truncate">
                                  {prod.title}
                                </h4>
                                <span className="text-xs font-bold text-accent-cognac font-mono">
                                  {formatIDR(price)}
                                </span>
                              </div>

                              <ArrowRight className="w-4 h-4 text-text-tertiary group-hover:text-accent-cognac group-hover:translate-x-1 transition-all shrink-0" />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* State 3: Zero Results */}
              {hasSearched &&
                !isLoading &&
                products.length === 0 &&
                collections.length === 0 && (
                  <ZeroSearchResult
                    query={query}
                    onSelectSuggestion={(kw) => setQuery(kw)}
                  />
                )}
            </div>

            {/* Modal Footer Keybind Info */}
            <div className="py-2.5 px-4 bg-surface-elevated border-t border-border-subtle flex items-center justify-between text-[11px] text-text-tertiary">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-accent-cognac" />
                Pencarian presisi produk 100% kulit sapi asli
              </span>
              <span>Tekan ↵ untuk memilih</span>
            </div>
          </div>
        </DialogOverlay>
      </DialogPortal>
    </Dialog>
  );
}
