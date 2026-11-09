import React, {useState, useEffect, useRef} from 'react';
import {useNavigate, useLocation, useRouteLoaderData} from 'react-router';
import {Link, localizePath} from '~/components/ui/LocaleLink';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import {useUi} from '~/lib/ui-strings';
import {fill} from '~/lib/translations';
import {Search, X, ArrowRight, Loader2, ShieldCheck, ArrowUpRight} from 'lucide-react';
import {
  Dialog,
  DialogPortal,
  DialogOverlay,
} from '~/components/ui/Dialog';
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
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = /^\/(ar\/?)?$/.test(location.pathname);
  const rootData = useRouteLoaderData('root') as {
    country?: string;
    locale?: {country?: string; language?: string};
    collections?: Array<{handle: string; title: string; image: string}>;
  } | undefined;
  const searchCountry = rootData?.locale?.country || rootData?.country || 'US';
  const searchLang = rootData?.locale?.language || (location.pathname.startsWith('/ar') ? 'AR' : 'EN');

  // 4 Featured Collection Banners from live Shopify collections
  const featuredCollections = (rootData?.collections || []).filter((c) =>
    ['handbag-clutch', 'sling-bag', 'dompet-wallet', 'backpack-tas-ransel'].includes(
      c.handle,
    ),
  );

  // Focus input when modal opens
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
          `/api/predictive-search?q=${encodeURIComponent(query.trim())}&country=${encodeURIComponent(searchCountry)}&lang=${encodeURIComponent(searchLang)}`,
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
  }, [query, searchCountry, searchLang]);

  const handleSelectLink = (path: string) => {
    onOpenChange(false);
    navigate(localizePath(path, location.pathname));
  };

  // Smoked Obsidian Glass Theme (Precise alignment with Header & Mega Menu)
  const theme = isHome
    ? {
        sheetBg:
          'bg-[#0E0C0A]/95 backdrop-blur-3xl text-[#F8F5F0] sm:border-b border-white/[0.08] shadow-[0_30px_90px_rgba(0,0,0,0.85)]',
        inputColor: 'text-[#F8F5F0] placeholder:text-neutral-500',
        accentColor: 'text-[#C29B4A]',
        kickerColor: 'text-[#C29B4A]',
        titleColor: 'text-white',
        productCard:
          'hover:bg-white/[0.05] border border-transparent hover:border-white/[0.08] rounded-none text-[#F8F5F0]',
        imgBorder: 'border-white/10 bg-neutral-900',
        priceColor: 'text-[#E5BA82]',
        footerText: 'text-neutral-400 border-t border-white/[0.06]',
        clearBtn: 'text-neutral-400 hover:text-white',
        closeText: 'text-neutral-400 hover:text-white',
        trendingLabel: 'text-neutral-500',
        trendingLink: 'text-neutral-300 hover:text-[#E5BA82]',
        cardBorder: 'border-white/[0.08]',
      }
    : {
        sheetBg:
          'bg-[#FAF8F5]/98 backdrop-blur-2xl text-text-primary sm:border-b border-border-subtle shadow-2xl',
        inputColor: 'text-text-primary placeholder:text-text-tertiary',
        accentColor: 'text-accent-cognac',
        kickerColor: 'text-accent-cognac',
        titleColor: 'text-text-primary',
        productCard:
          'hover:bg-[#F5F2ED] border border-transparent hover:border-border-subtle rounded-none text-text-primary',
        imgBorder: 'border-border-subtle bg-surface-elevated',
        priceColor: 'text-accent-cognac',
        footerText: 'text-text-secondary border-t border-border-subtle',
        clearBtn: 'text-text-tertiary hover:text-text-primary',
        closeText: 'text-text-secondary hover:text-text-primary',
        trendingLabel: 'text-text-tertiary',
        trendingLink: 'text-text-secondary hover:text-accent-cognac',
        cardBorder: 'border-border-subtle',
      };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex flex-col justify-start items-center">
          <DialogPrimitive.Content
            aria-describedby={undefined}
            onClick={(e) => e.stopPropagation()}
            className={`w-full h-[100dvh] sm:h-auto sm:max-h-[92vh] flex flex-col transition-all duration-300 animate-in slide-in-from-top-3 fade-in select-none outline-none ${theme.sheetBg}`}
          >
            <DialogPrimitive.Title className="sr-only">{ui.searchLabel}</DialogPrimitive.Title>
            <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-4 sm:pt-7 pb-4 sm:pb-8 flex flex-col h-full sm:max-h-[92vh]">
              {/* 1. Header Search Input Bar */}
              <div className="relative flex items-center pb-3.5 sm:pb-5 border-b border-white/[0.08]">
                <Search
                  className={`w-5 h-5 sm:w-6 sm:h-6 shrink-0 mr-3.5 ${theme.accentColor}`}
                />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    // Enter opens the full results page (and its search_viewed signal).
                    if (e.key === 'Enter' && query.trim()) {
                      handleSelectLink(`/search?q=${encodeURIComponent(query.trim())}`);
                    }
                  }}
                  enterKeyHint="search"
                  placeholder={ui.searchPlaceholder}
                  aria-label={ui.searchLabel}
                  className={`w-full bg-transparent text-base sm:text-xl md:text-2xl font-serif sm:font-normal focus:outline-none ${theme.inputColor}`}
                />

                {isLoading && (
                  <Loader2
                    className={`w-5 h-5 animate-spin shrink-0 mr-3 ${theme.accentColor}`}
                  />
                )}

                {/* Editorial Close Action (Tactile on Mobile & Desktop) */}
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  className={`flex items-center gap-1.5 py-1 px-1 sm:px-1.5 text-xs font-mono uppercase tracking-[0.2em] transition-colors cursor-pointer group outline-none select-none ${theme.closeText}`}
                  aria-label={ui.close}
                >
                  <span className="hidden sm:inline-block text-[11px] font-mono tracking-wider">
                    {ui.close}
                  </span>
                  <span className="text-[10px] opacity-60 group-hover:opacity-100 font-mono tracking-normal hidden sm:inline-block">
                    [ESC]
                  </span>
                  <div
                    className={`w-8 h-8 sm:w-auto sm:h-auto rounded-none flex items-center justify-center transition-colors ${
                      isHome
                        ? 'bg-white/10 sm:bg-transparent text-white'
                        : 'bg-neutral-200/70 sm:bg-transparent text-neutral-800'
                    }`}
                  >
                    <X className="w-4 h-4 transition-transform duration-300 group-hover:rotate-90" />
                  </div>
                </button>
              </div>

              {/* 2. Trending Keyphrase Bar */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-3 pb-2 text-xs">
                <span className={`text-[10px] font-mono uppercase tracking-[0.2em] font-medium ${theme.trendingLabel}`}>
                  {ui.trending}
                </span>
                {TRENDING_KEYWORDS.map((kw, i) => (
                  <React.Fragment key={kw}>
                    <button
                      type="button"
                      onClick={() => setQuery(kw)}
                      className={`font-medium transition-all active:scale-95 duration-150 cursor-pointer ${theme.trendingLink}`}
                    >
                      {kw}
                    </button>
                    {i < TRENDING_KEYWORDS.length - 1 && (
                      <span className="opacity-25 select-none">•</span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* 3. Scrollable Results & Featured Collections */}
              <div className="flex-1 overflow-y-auto pt-4 pb-2 pr-1">
                {/* State 1: Fresh / Empty query - Authentic Visual Collection Banners */}
                {!query.trim() && (
                  <div className="py-2 sm:py-3 space-y-4">
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.25em] font-semibold block ${theme.kickerColor}`}
                      >
                        {ui.featuredCollections}
                      </span>
                      <Link
                        to="/collections"
                        onClick={() => onOpenChange(false)}
                        className={`text-xs font-mono tracking-wider uppercase font-medium transition-colors ${theme.trendingLink} flex items-center gap-1 group`}
                      >
                        <span>{ui.allCollections}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform rtl:rotate-180" aria-hidden="true" />
                      </Link>
                    </div>

                    {/* 4 Authentic Collection Cards with Genuine Photography */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {featuredCollections.map((col, index) => (
                        <button
                          key={col.handle}
                          type="button"
                          onClick={() => handleSelectLink(`/collections/${col.handle}`)}
                          className={`group relative aspect-[16/10] sm:aspect-[4/3] rounded-none overflow-hidden text-left border cursor-pointer active:scale-[0.98] transition-all duration-150 ${theme.cardBorder}`}
                        >
                          {/* Real Collection Banner Image */}
                          <img
                            src={getOptimizedShopifyImage(col.image, 320)}
                            alt={col.title}
                            width={320}
                            height={240}
                            className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                            loading="lazy"
                            decoding="async"
                          />

                          {/* Gradient Scrim for High Typography Contrast */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/10 group-hover:via-black/25 transition-colors" />

                          {/* Overlay Content */}
                          <div className="relative h-full p-4 flex flex-col justify-between z-10">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-mono text-[#C29B4A] tracking-[0.2em] font-semibold">
                                0{index + 1}
                              </span>
                              <ArrowUpRight className="w-4 h-4 text-white/50 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                            </div>

                            <div className="space-y-0.5">
                              <h4 className="font-serif text-base sm:text-lg font-normal text-white group-hover:text-[#E5BA82] transition-colors leading-tight">
                                {col.title}
                              </h4>
                              <p className="text-[10px] text-neutral-300/80 font-light line-clamp-1">
                                {ui.genuineCowhide}
                              </p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* State 2: Has Results */}
                {hasSearched &&
                  (products.length > 0 || collections.length > 0) && (
                    <div className="space-y-6">
                      {/* Matching Collections */}
                      {collections.length > 0 && (
                        <div>
                          <span
                            className={`text-[10px] font-mono uppercase tracking-[0.22em] font-semibold block mb-2.5 ${theme.kickerColor}`}
                          >
                            {ui.relatedCollections}
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {collections.map((col) => (
                              <button
                                key={col.id}
                                type="button"
                                onClick={() =>
                                  handleSelectLink(
                                    `/collections/${col.handle}`,
                                  )
                                }
                                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-none text-xs font-mono uppercase tracking-wider bg-white/[0.04] border border-white/[0.08] hover:border-[#C29B4A]/50 text-neutral-300 hover:text-white transition-all active:scale-95 duration-150 cursor-pointer"
                              >
                                <span>{col.title}</span>
                                <ArrowRight className="w-3 h-3 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 rtl:-scale-x-100" />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Matching Products Grid */}
                      {products.length > 0 && (
                        <div>
                          <span
                            className={`text-[10px] font-mono uppercase tracking-[0.22em] font-semibold block mb-3 ${theme.kickerColor}`}
                          >
                            {fill(ui.curatedPieces, {count: String(products.length)})}
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {products.map((prod) => {
                              const price = prod.priceRange?.minVariantPrice
                                .amount
                                ? parseFloat(
                                    prod.priceRange.minVariantPrice.amount,
                                  )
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
                                  className={`w-full flex items-center gap-3.5 p-2.5 transition-all active:scale-[0.98] duration-150 text-left cursor-pointer group ${theme.productCard}`}
                                >
                                  <div
                                    className={`w-12 h-14 sm:w-14 sm:h-16 rounded-none overflow-hidden border shrink-0 ${theme.imgBorder}`}
                                  >
                                    {prod.featuredImage?.url ? (
                                      <img
                                        src={getOptimizedShopifyImage(prod.featuredImage.url, 120)}
                                        alt={prod.featuredImage.altText || cleanTitle}
                                        width={56}
                                        height={64}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                      />
                                    ) : (
                                      <div className="w-full h-full flex items-center justify-center text-[10px] opacity-40 font-serif">
                                        RL
                                      </div>
                                    )}
                                  </div>

                                  <div className="min-w-0 flex-1 space-y-0.5">
                                    <h4 className="font-serif text-sm font-normal truncate group-hover:text-[#E5BA82] transition-colors">
                                      {cleanTitle}
                                    </h4>
                                    <span
                                      className={`text-xs font-mono font-semibold block ${theme.priceColor}`}
                                    >
                                      {formatMoney(price, currencyCode)}
                                    </span>
                                  </div>

                                  <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0 rtl:-scale-x-100" />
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
                      isDark={isHome}
                    />
                  )}
              </div>

              {/* Bottom Reassurance / Keybind Bar */}
              <div
                className={`mt-auto pt-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-light ${theme.footerText}`}
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className={`w-3.5 h-3.5 ${theme.accentColor}`} />
                  <span className="text-[11px] sm:text-xs">
                    {ui.searchFooter}
                  </span>
                </div>
                <span className="hidden sm:inline">
                  {ui.pressEsc}
                </span>
              </div>
            </div>
          </DialogPrimitive.Content>
        </DialogOverlay>
      </DialogPortal>
    </Dialog>
  );
}
