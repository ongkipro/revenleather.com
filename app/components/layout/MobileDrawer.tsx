import React from 'react';
import {Link} from 'react-router';
import {X, ArrowRight, ShieldCheck, Sparkles, MessageCircle} from 'lucide-react';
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
      <DrawerContent side="left" className="w-[85vw] max-w-sm h-full flex flex-col bg-surface">
        <DrawerHeader>
          <DrawerTitle className="font-serif tracking-widest text-lg">
            REVEN LEATHER
          </DrawerTitle>
          <button
            onClick={onClose}
            aria-label="Tutup menu"
            className="p-1 rounded-full text-text-muted hover:text-text-primary hover:bg-surface-elevated transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </DrawerHeader>

        <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-border-subtle">
          {/* Quick Links */}
          <div className="py-3 space-y-2">
            <Link
              to="/"
              onClick={onClose}
              className="block text-base font-medium text-text-primary hover:text-accent-cognac transition-colors py-1"
            >
              Beranda Utama
            </Link>
            <Link
              to="/#craftsmanship"
              onClick={onClose}
              className="block text-base font-medium text-text-secondary hover:text-accent-cognac transition-colors py-1"
            >
              Cerita Kulit & Patina
            </Link>
            <Link
              to="/products/grafir-nama"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-cognac py-1"
            >
              <Sparkles className="w-4 h-4" />
              <span>Layanan Grafir Nama Laser</span>
            </Link>
          </div>

          {/* Collections Accordion */}
          <div className="py-4">
            <span className="text-[11px] font-sans uppercase tracking-widest text-text-muted font-bold block mb-2">
              Katalog Koleksi (10 Kategori)
            </span>

            <Accordion type="single" collapsible className="w-full">
              {COLLECTIONS_NAV.map((col) => (
                <AccordionItem key={col.handle} value={col.handle}>
                  <AccordionTrigger className="text-sm font-medium py-3">
                    <span className="flex items-center gap-2">
                      <span>{col.title}</span>
                      <span className="text-[10px] font-mono text-text-muted bg-surface-elevated px-2 py-0.5 rounded-full border border-border-subtle">
                        {col.count}
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-xs text-text-secondary mb-3 leading-relaxed">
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
          <div className="py-5 space-y-4">
            <div className="flex items-start gap-3 bg-surface-elevated p-3.5 rounded-xl border border-border-subtle">
              <ShieldCheck className="w-5 h-5 text-accent-cognac shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-semibold text-text-primary">
                  Garansi Resmi 1 Tahun
                </h4>
                <p className="text-[11px] text-text-secondary mt-0.5 leading-normal">
                  Perbaikan gratis untuk jahitan, ritsleting, dan aksesoris logam.
                </p>
              </div>
            </div>

            <a
              href="https://wa.me/6281234567890?text=Halo%20Reven%20Leather%2C%20saya%20ingin%20tanya%20tentang%20produk%20kulit."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-status-success/10 text-status-success border border-status-success/20 text-xs font-semibold hover:bg-status-success/20 transition-colors"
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
