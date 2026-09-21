import React, {useState} from 'react';
import {AnnouncementBar} from './AnnouncementBar';
import {Header} from './Header';
import {MobileDrawer} from './MobileDrawer';
import {BottomNav} from './BottomNav';
import {Footer} from './Footer';

export interface PageLayoutProps {
  children?: React.ReactNode;
  cartQuantity?: number;
  onOpenCart?: () => void;
  onOpenSearch?: () => void;
}

export const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  cartQuantity = 0,
  onOpenCart,
  onOpenSearch,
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
      />

      <main className="flex-1 flex flex-col">{children}</main>

      <Footer />

      <MobileDrawer
        isOpen={isMobileNavOpen}
        onClose={() => setIsMobileNavOpen(false)}
      />

      <BottomNav
        cartQuantity={cartQuantity}
        onOpenCart={onOpenCart}
        onOpenSearch={onOpenSearch}
        onOpenCollections={() => setIsMobileNavOpen(true)}
      />
    </div>
  );
};
