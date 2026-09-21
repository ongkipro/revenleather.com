import React from 'react';
import {Link} from 'react-router';
import {X, ArrowRight, ShieldCheck, MessageCircle, User} from 'lucide-react';
import {ACCOUNT_URL} from '~/lib/domain';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from '~/components/ui/Drawer';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '~/components/ui/Accordion';
import {COLLECTIONS_NAV} from '~/lib/navigation';

export interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({isOpen, onClose}) => {
  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DrawerContent side="left" className="w-[85vw] max-w-sm h-full flex flex-col bg-surface select-none">
        <DrawerHeader className="flex items-center justify-between pb-4">
          <Link to="/" onClick={onClose} className="flex items-center gap-2">
            <img
              src="/logo-header.webp"
              alt="Reven Leather"
              width={117}
              height={160}
              className="h-9 w-auto object-contain"
            />
          </Link>
          <button
            onClick={onClose}
            aria-label="Tutup menu"
            className="p-1.5 rounded-full text-text-muted hover:text-text-primary hover:bg-[#F5F2ED] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </DrawerHeader>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
          {/* Quick Links */}
          <div className="space-y-2">
            <Link
              to="/"
              onClick={onClose}
              className="block text-base font-medium text-text-primary hover:text-accent-cognac transition-colors py-1"
            >
              Home
            </Link>
            <Link
              to="/#craftsmanship"
              onClick={onClose}
              className="block text-base font-medium text-text-secondary hover:text-accent-cognac transition-colors py-1"
            >
              Our Story
            </Link>
            <Link
              to="/#features"
              onClick={onClose}
              className="block text-base font-medium text-text-secondary hover:text-accent-cognac transition-colors py-1"
            >
              Craftsmanship
            </Link>
            <Link
              to="/products/grafir-nama"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-cognac py-1"
            >
              <span>Layanan Grafir Inisial Laser</span>
            </Link>

            <a
              href={ACCOUNT_URL}
              className="flex items-center justify-between text-base font-medium text-text-secondary hover:text-accent-cognac transition-colors py-1 pt-1.5 border-t border-border-subtle/50"
            >
              <span className="flex items-center gap-2">
                <User className="w-4 h-4 text-accent-cognac" />
                <span>Akun Saya</span>
              </span>
              <ArrowRight className="w-4 h-4 text-text-muted" />
            </a>
          </div>

          {/* Collections Accordion */}
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-accent-cognac font-medium block mb-2">
              Catalogue Archive
            </span>

            <Accordion type="single" collapsible className="w-full">
              {COLLECTIONS_NAV.map((col) => (
                <AccordionItem key={col.handle} value={col.handle} className="border-0">
                  <AccordionTrigger className="text-sm font-medium py-3 border-0">
                    <span className="flex items-center gap-2">
                      <span className="font-serif text-base">{col.title}</span>
                      <span className="text-[10px] font-mono text-text-muted bg-[#F5F2ED] px-2 py-0.5 rounded-full">
                        {col.count}
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-xs text-text-secondary mb-3 leading-relaxed font-light">
                      {col.description}
                    </p>
                    <Link
                      to={`/collections/${col.handle}`}
                      onClick={onClose}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-accent-cognac hover:underline"
                    >
                      Buka Koleksi {col.title} <ArrowRight className="w-3 h-3" />
                    </Link>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Reassurance & CS */}
          <div className="pt-2 space-y-4">
            <div className="flex items-start gap-3 bg-[#F5F2ED] p-4 rounded-2xl">
              <ShieldCheck className="w-5 h-5 text-accent-cognac shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-semibold text-text-primary">
                  Garansi Resmi 1 Tahun
                </h4>
                <p className="text-[11px] text-text-secondary mt-0.5 leading-normal font-light">
                  Perbaikan gratis untuk jahitan, ritsleting, dan aksesoris logam.
                </p>
              </div>
            </div>

            <a
              href="https://wa.me/6281234567890?text=Halo%20Reven%20Leather%2C%20saya%20ingin%20tanya%20tentang%20produk%20kulit."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-[#285437] text-white text-xs font-medium hover:bg-[#20442c] transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Konsultasi WhatsApp CS</span>
            </a>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
};
