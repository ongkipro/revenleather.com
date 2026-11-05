import React, {useState} from 'react';
import {AnnouncementBar} from './AnnouncementBar';
import {MarketSuggestionBanner} from './MarketSuggestionBanner';
import {Header} from './Header';
import {Footer} from './Footer';

const MobileDrawer = React.lazy(() =>
  import('./MobileDrawer').then((m) => ({default: m.MobileDrawer})),
);

export interface PageLayoutProps {
  children?: React.ReactNode;
  cartQuantity?: number;
  onOpenCart?: () => void;
  onOpenSearch?: () => void;
  country?: string;
  availableCountries?: any[];
}

export const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  cartQuantity = 0,
  onOpenCart,
  onOpenSearch,
  country = 'US',
  availableCountries,
}) => {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [hasOpenedMobileNav, setHasOpenedMobileNav] = useState(false);

  const openMobileNav = () => {
    setHasOpenedMobileNav(true);
    setIsMobileNavOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-text-primary">
      <MarketSuggestionBanner />
      <AnnouncementBar />
      <Header
        cartQuantity={cartQuantity}
        onOpenCart={onOpenCart}
        onOpenSearch={onOpenSearch}
        onOpenMobileNav={openMobileNav}
        country={country}
        availableCountries={availableCountries}
      />

      <main className="flex-1 flex flex-col">{children}</main>

      <Footer country={country} availableCountries={availableCountries} />

      {hasOpenedMobileNav && (
        <React.Suspense fallback={null}>
          <MobileDrawer
            isOpen={isMobileNavOpen}
            onClose={() => setIsMobileNavOpen(false)}
            country={country}
            availableCountries={availableCountries}
          />
        </React.Suspense>
      )}
    </div>
  );
};
