import React, {useState, useEffect, useRef} from 'react';
import {useNavigate, useLocation, useRouteLoaderData} from 'react-router';
import {Link, localizePath} from '~/components/ui/LocaleLink';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import {useUi} from '~/lib/ui-strings';
import {fill} from '~/lib/translations';
import {Search, X, ArrowRight, Loader2, ShieldCheck, ArrowUpRight} from 'lucide-react';
import {Dialog, DialogPortal, DialogOverlay, useReturnFocus} from '~/components/ui/Dialog';
import {ZeroSearchResult} from './ZeroSearchResult';
import {formatMoney} from '~/lib/currency';
import {getOptimizedShopifyImage} from '~/lib/images';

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
  const ui = useUi();
  const TRENDING_KEYWORDS = ui.trendingTerms.split('|');
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState<SearchProduct[]>([]);
  const [collections, setCollections] = useState<SearchCollection[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [failed, setFailed] = useState(false);
  const returnFocus = useReturnFocus();
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const rootData = useRouteLoaderData('root') as
    | {
        country?: string;
        locale?: {country?: string; language?: string};
        collections?: Array<{handle: string; title: string; image: string}>;
      }
    | undefined;
  const searchCountry = rootData?.locale?.country || rootData?.country || 'US';
  const searchLang =
    rootData?.locale?.language || (location.pathname.startsWith('/ar') ? 'AR' : 'EN');

  const featuredCollections = (rootData?.collections || []).filter((c) =>
    ['handbag-clutch', 'sling-bag', 'dompet-wallet', 'backpack-tas-ransel'].includes(
      c.handle,
    ),
  );

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
      setProducts([]);
      setCollections([]);
      setHasSearched(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setProducts([]);
      setCollections([]);
      setIsLoading(false);
      setHasSearched(false);
      setFailed(false);
      return;
    }

    setIsLoading(true);
    // Aborted when the query changes, so a slow older answer cannot replace a newer one.
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/predictive-search?q=${encodeURIComponent(
            query.trim(),
          )}&country=${encodeURIComponent(searchCountry)}&lang=${encodeURIComponent(
            searchLang,
          )}`,
          {signal: controller.signal},
        );
        if (!res.ok) throw new Error(`Search answered ${res.status}`);
        const data = (await res.json()) as {
          products: SearchProduct[];
          collections: SearchCollection[];
        };
        if (controller.signal.aborted) return;
        setProducts(data.products || []);
        setCollections(data.collections || []);
        setHasSearched(true);
        setFailed(false);
      } catch (err) {
        if (controller.signal.aborted) return;
        console.error('Search fetch failed:', err);
        setHasSearched(false);
        setFailed(true);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }, 150);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, searchCountry, searchLang]);

  const handleSelectLink = (path: string) => {
    onOpenChange(false);
    navigate(localizePath(path, location.pathname));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay />
        {/* Unified Warm Alabaster (#F8F5F0) Atelier Sheet Across All Routes */}
        <DialogPrimitive.Content
          aria-describedby={undefined}
          {...returnFocus}
          className="atelier-sheet-top fixed inset-x-0 top-0 z-50 w-full h-[100dvh] sm:h-auto sm:max-h-[92dvh] flex flex-col bg-canvas text-text-primary sm:border-b border-border-strong shadow-[0_24px_64px_rgba(18,15,13,0.28)] select-none outline-none"
        >
            <DialogPrimitive.Title className="sr-only">
              {ui.searchLabel}
            </DialogPrimitive.Title>

            <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-4 sm:pt-7 pb-4 sm:pb-8 flex flex-col h-full sm:max-h-[92vh]">
              {/* 1. Header Search Input Bar */}
              <div className="relative flex items-center pb-3.5 sm:pb-5 border-b border-border-subtle">
                <Search className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 me-3.5 text-accent-cognac" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && query.trim()) {
                      handleSelectLink(`/search?q=${encodeURIComponent(query.trim())}`);
                    }
                  }}
                  enterKeyHint="search"
                  placeholder={ui.searchPlaceholder}
                  aria-label={ui.searchLabel}
                  className="w-full bg-transparent text-base sm:text-xl md:text-2xl font-serif text-text-primary placeholder:text-text-muted focus:outline-none"
                />

                {isLoading && (
                  <Loader2 className="w-5 h-5 animate-spin shrink-0 me-3 text-accent-cognac" />
                )}

                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      inputRef.current?.focus();
                    }}
                    className="min-h-9 px-2.5 text-xs font-sans uppercase tracking-[0.14em] text-text-muted hover:text-text-primary transition-colors cursor-pointer me-1"
                  >
                    {ui.reset}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  className="inline-flex items-center justify-center gap-2 min-h-11 min-w-11 px-2 text-xs font-sans uppercase tracking-[0.16em] text-text-secondary hover:text-text-primary hover:bg-surface-elevated transition-colors cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-accent-cognac select-none"
                  aria-label={ui.close}
                >
                  <span className="hidden sm:inline-block font-medium">
                    {ui.close}
                  </span>
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* 2. Trending Keyphrase Bar */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-3 pb-2 text-xs">
                <span className="text-xs font-sans uppercase tracking-[0.16em] font-semibold text-text-muted">
                  {ui.trending}
                </span>
                {TRENDING_KEYWORDS.map((kw, i) => (
                  <React.Fragment key={kw}>
                    <button
                      type="button"
                      onClick={() => setQuery(kw)}
                      className="min-h-7 py-1 font-medium text-text-secondary hover:text-accent-cognac transition-colors duration-150 cursor-pointer"
                    >
                      {kw}
                    </button>
                    {i < TRENDING_KEYWORDS.length - 1 && (
                      <span className="text-border-strong select-none" aria-hidden="true">
                        •
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* 3. Scrollable Results & Featured Collections */}
              <div className="flex-1 overflow-y-auto pt-4 pb-2 pe-1">
                {/* State 1: Empty query — Featured Collection Banners */}
                {!query.trim() && (
                  <div className="py-2 sm:py-3 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-sans uppercase tracking-[0.16em] font-semibold text-accent-cognac block">
                        {ui.featuredCollections}
                      </span>
                      <Link
                        to="/collections"
                        onClick={() => onOpenChange(false)}
                        className="inline-flex items-center gap-1 min-h-8 text-xs font-sans tracking-[0.14em] uppercase font-medium text-text-secondary hover:text-accent-cognac transition-colors group"
                      >
                        <span>{ui.allCollections}</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform rtl:-scale-x-100"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {featuredCollections.map((col) => (
                        <button
                          key={col.handle}
                          type="button"
                          onClick={() => handleSelectLink(`/collections/${col.handle}`)}
                          className="group relative aspect-[16/10] sm:aspect-[4/3] rounded-none overflow-hidden text-start border border-border-subtle hover:border-accent-cognac cursor-pointer transition-colors duration-150"
                        >
                          <img
                            src={getOptimizedShopifyImage(col.image, 400)}
                            alt={col.title}
                            width={400}
                            height={300}
                            className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                            loading="lazy"
                            decoding="async"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />

                          <div className="relative h-full p-4 flex flex-col justify-between z-10">
                            <div className="flex items-center justify-end">
                              <ArrowUpRight className="w-4 h-4 text-white/70 group-hover:text-white transition-colors rtl:-scale-x-100" />
                            </div>

                            <div className="space-y-0.5">
                              <h4 className="font-serif text-lg font-normal text-white group-hover:text-[#E5BA82] transition-colors leading-tight">
                                {col.title}
                              </h4>
                              <span className="text-xs text-neutral-200 line-clamp-1 block">
                                {ui.genuineCowhide}
                              </span>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {failed && (
                  <p role="alert" className="py-6 text-base text-text-primary">
                    {ui.errorBody}
                  </p>
                )}

                {/* State 2: Has Results */}
                {hasSearched &&
                  (products.length > 0 || collections.length > 0) && (
                    <div className="space-y-6">
                      {/* Matching Collections — High-Contrast Alabaster Chips */}
                      {collections.length > 0 && (
                        <div>
                          <span className="text-xs font-sans uppercase tracking-[0.16em] font-semibold text-accent-cognac block mb-2.5">
                            {ui.relatedCollections}
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {collections.map((col) => (
                              <button
                                key={col.id}
                                type="button"
                                onClick={() =>
                                  handleSelectLink(`/collections/${col.handle}`)
                                }
                                className="group inline-flex items-center gap-2 min-h-9 px-3.5 py-1.5 rounded-none text-xs font-sans font-medium uppercase tracking-[0.12em] bg-surface-elevated border border-border-strong hover:border-accent-cognac text-text-primary hover:text-accent-cognac transition-colors duration-150 cursor-pointer"
                              >
                                <span>{col.title}</span>
                                <ArrowRight className="w-3.5 h-3.5 text-text-muted group-hover:text-accent-cognac group-hover:translate-x-0.5 transition-transform rtl:-scale-x-100" />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Matching Products Grid */}
                      {products.length > 0 && (
                        <div>
                          <span className="text-xs font-sans uppercase tracking-[0.16em] font-semibold text-accent-cognac block mb-3">
                            {fill(ui.curatedPieces, {count: String(products.length)})}
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {products.map((prod) => {
                              const price = prod.priceRange?.minVariantPrice.amount
                                ? parseFloat(prod.priceRange.minVariantPrice.amount)
                                : 0;
                              const currencyCode =
                                prod.priceRange?.minVariantPrice?.currencyCode || 'USD';
                              const cleanTitle = prod.title.replace(/^Reven\s+/i, '');

                              return (
                                <button
                                  key={prod.id}
                                  type="button"
                                  onClick={() =>
                                    handleSelectLink(`/products/${prod.handle}`)
                                  }
                                  className="w-full flex items-center gap-3.5 p-2.5 bg-surface hover:bg-surface-elevated border border-border-subtle hover:border-accent-cognac/50 rounded-none text-text-primary transition-colors duration-150 text-start cursor-pointer group"
                                >
                                  <div className="w-14 h-14 rounded-none overflow-hidden border border-border-subtle bg-surface-elevated shrink-0">
                                    {prod.featuredImage?.url ? (
                                      <img
                                        src={getOptimizedShopifyImage(
                                          prod.featuredImage.url,
                                          140,
                                        )}
                                        alt={prod.featuredImage.altText || cleanTitle}
                                        width={56}
                                        height={56}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                      />
                                    ) : (
                                      <div className="w-full h-full flex items-center justify-center text-xs text-text-muted font-serif">
                                        RL
                                      </div>
                                    )}
                                  </div>

                                  <div className="min-w-0 flex-1 space-y-0.5">
                                    <h4 className="font-serif text-base font-normal text-text-primary truncate group-hover:text-accent-cognac transition-colors">
                                      {cleanTitle}
                                    </h4>
                                    <span className="text-xs font-sans tabular-nums font-semibold block text-accent-cognac">
                                      {formatMoney(price, currencyCode)}
                                    </span>
                                  </div>

                                  <ArrowRight className="w-4 h-4 text-text-muted group-hover:text-accent-cognac group-hover:translate-x-1 transition-transform shrink-0 rtl:-scale-x-100" />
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
                      onNavigate={() => onOpenChange(false)}
                    />
                  )}
              </div>

              {/* Bottom Reassurance / Keybind Bar */}
              <div className="mt-auto pt-3.5 flex flex-wrap items-center justify-between gap-3 text-xs text-text-secondary border-t border-border-subtle">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-accent-cognac" />
                  <span>{ui.searchFooter}</span>
                </div>
                <span className="hidden sm:inline text-text-muted">
                  {ui.pressEsc}
                </span>
              </div>
            </div>
          </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}
