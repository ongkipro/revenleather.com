import React, {useState, useMemo} from 'react';
import {useLocation, Form} from 'react-router';
import * as Dialog from '@radix-ui/react-dialog';
import {Globe, Search, Check, X, ChevronDown} from 'lucide-react';
import {getCountryFlag, POPULAR_COUNTRIES} from '~/lib/i18n';

export interface CountryOption {
  isoCode: string;
  name: string;
  currency: {
    isoCode: string;
    symbol?: string;
  };
}

export interface CountrySelectorProps {
  currentCountry?: string;
  availableCountries?: CountryOption[];
  isDark?: boolean;
}

export const CountrySelector: React.FC<CountrySelectorProps> = ({
  currentCountry = 'US',
  availableCountries,
  isDark = true,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  // Combine Storefront API available countries with fallback metadata
  const countryList = useMemo(() => {
    if (availableCountries && availableCountries.length > 0) {
      return availableCountries.map((c) => ({
        isoCode: c.isoCode,
        name: c.name,
        currencyCode: c.currency.isoCode,
        currencySymbol: c.currency.symbol || '$',
        flag: getCountryFlag(c.isoCode),
      }));
    }

    // Fallback list
    return POPULAR_COUNTRIES.map((c) => ({
      isoCode: c.code,
      name: c.name,
      currencyCode: c.currency,
      currencySymbol: c.symbol,
      flag: c.flag,
    }));
  }, [availableCountries]);

  const activeCountry = useMemo(() => {
    return (
      countryList.find((c) => c.isoCode === currentCountry) || {
        isoCode: currentCountry,
        name: currentCountry === 'US' ? 'United States' : currentCountry,
        currencyCode: 'USD',
        currencySymbol: '$',
        flag: getCountryFlag(currentCountry),
      }
    );
  }, [countryList, currentCountry]);

  const filteredCountries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return countryList;
    return countryList.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.isoCode.toLowerCase().includes(q) ||
        c.currencyCode.toLowerCase().includes(q),
    );
  }, [countryList, searchQuery]);

  const currentPath = `${location.pathname}${location.search}`;

  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-none text-xs font-mono tracking-wider transition-all duration-200 cursor-pointer ${
            isDark
              ? 'bg-white/5 border border-white/10 text-neutral-300 hover:text-white hover:border-[#C29B4A]/50 hover:bg-white/10'
              : 'bg-black/5 border border-black/10 text-neutral-700 hover:text-black hover:border-black/30'
          }`}
          aria-label="Change destination country and currency"
        >
          <span className="text-sm leading-none">{activeCountry.flag}</span>
          <span className="font-medium">
            {activeCountry.isoCode} • {activeCountry.currencyCode} ({activeCountry.currencySymbol})
          </span>
          <ChevronDown className="w-3.5 h-3.5 opacity-60 ml-0.5" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 animate-in fade-in duration-200" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[92vw] max-w-lg max-h-[85vh] bg-[#12100E] border border-white/15 text-white shadow-2xl z-50 flex flex-col p-6 rounded-none outline-none animate-in fade-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="flex items-start justify-between pb-4 border-b border-white/10">
            <div>
              <Dialog.Title className="font-serif text-xl sm:text-2xl text-white font-medium flex items-center gap-2.5">
                <Globe className="w-5 h-5 text-[#C29B4A]" />
                Shipping Destination &amp; Currency
              </Dialog.Title>
              <Dialog.Description className="text-xs text-neutral-400 mt-1 font-light">
                Prices and checkout currency adapt dynamically via Shopify Payments.
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                className="p-1.5 text-neutral-400 hover:text-white hover:bg-white/10 rounded-none transition-colors cursor-pointer"
                aria-label="Close country selector dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </Dialog.Close>
          </div>

          {/* Search Box */}
          <div className="py-4">
            <div className="relative">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search country, code, or currency (e.g. GB, Euro, Yen)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 text-white placeholder-neutral-500 pl-10 pr-4 py-2.5 text-xs font-mono rounded-none focus:outline-none focus:border-[#C29B4A] transition-colors"
              />
            </div>
          </div>

          {/* Country Selection List */}
          <div className="flex-1 overflow-y-auto pr-1 space-y-1 divide-y divide-white/5 max-h-[50vh] scrollbar-thin scrollbar-thumb-white/20">
            {filteredCountries.length === 0 ? (
              <div className="py-12 text-center text-xs text-neutral-500 font-mono">
                No matching country found.
              </div>
            ) : (
              filteredCountries.map((c) => {
                const isSelected = c.isoCode === activeCountry.isoCode;
                return (
                  <Form
                    key={c.isoCode}
                    method="POST"
                    action="/api/country"
                    onSubmit={() => setIsOpen(false)}
                    className="w-full"
                  >
                    <input type="hidden" name="country" value={c.isoCode} />
                    <input type="hidden" name="returnTo" value={currentPath} />
                    <button
                      type="submit"
                      className={`w-full flex items-center justify-between px-3.5 py-3 text-left transition-colors cursor-pointer rounded-none group ${
                        isSelected
                          ? 'bg-[#C29B4A]/15 text-white'
                          : 'hover:bg-white/5 text-neutral-300 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-xl leading-none shrink-0">{c.flag}</span>
                        <div className="min-w-0 truncate">
                          <p className="text-sm font-medium tracking-wide truncate group-hover:text-[#E5BA82] transition-colors">
                            {c.name}
                          </p>
                          <p className="text-[11px] font-mono text-neutral-400">
                            {c.isoCode}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0 ml-4">
                        <span className="font-mono text-xs text-neutral-300 font-medium">
                          {c.currencyCode} ({c.currencySymbol})
                        </span>
                        {isSelected && (
                          <Check className="w-4 h-4 text-[#C29B4A] stroke-[2.5]" />
                        )}
                      </div>
                    </button>
                  </Form>
                );
              })
            )}
          </div>

          {/* Footer Note */}
          <div className="pt-4 mt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-neutral-400">
            <span>Powered by Shopify Payments</span>
            <span>Worldwide Insured Delivery</span>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
