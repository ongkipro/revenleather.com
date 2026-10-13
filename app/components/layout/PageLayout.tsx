import React, {useState} from 'react';
import {AnnouncementBar} from './AnnouncementBar';
import {Header} from './Header';
import {MobileDrawer} from './MobileDrawer';
import {Footer} from './Footer';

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

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-text-primary">
      <AnnouncementBar />
      <Header
        cartQuantity={cartQuantity}
        onOpenCart={onOpenCart}
        onOpenSearch={onOpenSearch}
        onOpenMobileNav={() => setIsMobileNavOpen(true)}
        country={country}
        availableCountries={availableCountries}
      />

      <main className="flex-1 flex flex-col">{children}</main>

      <Footer country={country} availableCountries={availableCountries} />

      <MobileDrawer
        isOpen={isMobileNavOpen}
        onClose={() => setIsMobileNavOpen(false)}
        country={country}
        availableCountries={availableCountries}
      />
    </div>
  );
};
