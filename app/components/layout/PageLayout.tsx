import React, {useState} from 'react';
import {AnnouncementBar} from './AnnouncementBar';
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
  /** Landing pages: no site header, menu or footer. */
  bare?: boolean;
}

export const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  cartQuantity = 0,
  onOpenCart,
  onOpenSearch,
  country = 'US',
  bare = false,
}) => {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [hasOpenedMobileNav, setHasOpenedMobileNav] = useState(false);

  const openMobileNav = () => {
    setHasOpenedMobileNav(true);
    setIsMobileNavOpen(true);
  };

  if (bare) {
    return <main className="min-h-[100dvh] flex flex-col text-text-primary">{children}</main>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-text-primary">
      <AnnouncementBar />
      <Header
        cartQuantity={cartQuantity}
        onOpenCart={onOpenCart}
        onOpenSearch={onOpenSearch}
        onOpenMobileNav={openMobileNav}
        country={country}
      />

      <main className="flex-1 flex flex-col">{children}</main>

      <Footer country={country} />

      {hasOpenedMobileNav && (
        <React.Suspense fallback={null}>
          <MobileDrawer
            isOpen={isMobileNavOpen}
            onClose={() => setIsMobileNavOpen(false)}
            country={country}
          />
        </React.Suspense>
      )}
    </div>
  );
};
