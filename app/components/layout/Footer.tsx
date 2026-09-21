import React, {useState} from 'react';
import {Link} from 'react-router';
import {
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Clock,
  ExternalLink,
  MessageCircle,
} from 'lucide-react';
import {Button} from '~/components/ui/Button';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setIsSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#0E0C0A] text-neutral-300 pt-16 sm:pt-20 pb-16 mt-auto select-none border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Main Footer Layout: Big Logo (Left) | Brand Info + Address + Pin Loc + Socials (Center) | Menus (Right) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-16">
          {/* 1. Large Brand Logo Image on the Left */}
          <div className="md:col-span-3 flex flex-col items-start justify-start space-y-4">
            <Link
              to="/"
              className="group inline-block active:scale-95 transition-transform"
              aria-label="Reven Leather - Kembali ke Beranda"
            >
              <img
                src="/logo-header-white.webp?v=white"
                alt="Reven Leather - Handcrafted Genuine Leather Goods"
                width={895}
                height={1161}
                className="h-28 sm:h-36 lg:h-44 w-auto object-contain brightness-0 invert opacity-95 group-hover:opacity-100 transition-opacity drop-shadow-[0_4px_24px_rgba(194,155,74,0.15)]"
              />
            </Link>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[10px] font-mono uppercase tracking-[0.25em] text-[#C29B4A]">
              <span>Handcrafted Atelier</span>
            </div>
            <p className="text-[11px] text-neutral-500 font-light max-w-[220px] leading-relaxed">
              Karya kulit sapi asli Nusantara diproduksi langsung dari workshop Bululawang, Malang.
            </p>
          </div>

          {/* 2. Brand Summary, Workshop Address, Pin Loc, and Social Media */}
          <div className="md:col-span-4 lg:col-span-4 space-y-5 text-xs text-neutral-400 font-light">
            <div>
              <h4 className="font-serif text-base text-white font-medium tracking-wide mb-2">
                CV Reven Kreatif Industri
              </h4>
              <p className="leading-relaxed text-neutral-300">
                Pusat kerajinan produk 100% kulit sapi asli pilihan Nusantara (Crazy Horse, Pull-Up, dan Nappa) bergaransi resmi 1 tahun.
              </p>
            </div>

            {/* Address & Google Maps Pin Location */}
            <div className="space-y-2 pt-1 border-t border-white/10">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C29B4A] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-neutral-300 font-normal leading-relaxed">
                    Jl. Pahlawan I No. 90, Dusun Krajan RT 04 / RW 02, Karangrejo, Kec. Bululawang, Kab. Malang, Jawa Timur 65171
                  </p>
                  <a
                    href="https://maps.google.com/?q=CV+Reven+Kreatif+Industri+Bululawang+Malang"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-[#C29B4A] hover:text-[#E5BA82] transition-colors font-medium underline underline-offset-4"
                  >
                    <span>Petunjuk Arah Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="flex items-center gap-2.5 text-neutral-400 pt-1">
                <Clock className="w-4 h-4 text-[#C29B4A] shrink-0" />
                <span>Senin – Sabtu: 08.00 – 17.00 WIB (Workshop Resmi)</span>
              </div>
            </div>

            {/* Social Media & Official Direct Touchpoints */}
            <div className="pt-2 border-t border-white/10">
              <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400 mb-2.5">
                Saluran Resmi &amp; Sosial Media:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {/* Instagram */}
                <a
                  href="https://instagram.com/revenleather"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white text-[11px] transition-colors border border-white/10"
                >
                  <svg
                    className="w-3.5 h-3.5 text-[#C29B4A]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  <span>@revenleather</span>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/6281233445636"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white text-[11px] transition-colors border border-white/10"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>WhatsApp Care</span>
                </a>

                {/* TikTok */}
                <a
                  href="https://tiktok.com/@revenleather"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white text-[11px] transition-colors border border-white/10"
                >
                  <svg
                    className="w-3.5 h-3.5 text-[#C29B4A]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.47 6.29 6.29 0 0 0 1.96-4.5V8.82a8.28 8.28 0 0 0 5.21 1.83V7.21a4.83 4.83 0 0 1-1.4-.52z" />
                  </svg>
                  <span>TikTok</span>
                </a>
              </div>
            </div>
          </div>

          {/* 3. Navigation Menus on the Right */}
          <div className="md:col-span-5 lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {/* Menu A: Koleksi Pilihan */}
            <div>
              <h4 className="font-serif text-base text-white font-medium mb-4 tracking-wide">
                Koleksi Pilihan
              </h4>
              <ul className="space-y-2.5 text-xs text-neutral-400 font-light">
                <li>
                  <Link
                    to="/collections/all"
                    className="text-neutral-200 hover:text-[#C29B4A] transition-colors font-medium flex items-center gap-1"
                  >
                    <span>Semua Koleksi</span>
                    <ArrowRight className="w-3 h-3 text-[#C29B4A]" />
                  </Link>
                </li>
                <li>
                  <Link to="/collections/handbag-clutch" className="hover:text-white transition-colors">
                    Clutch &amp; Handbag Pria
                  </Link>
                </li>
                <li>
                  <Link to="/collections/sling-bag" className="hover:text-white transition-colors">
                    Tas Selempang / Sling Bag
                  </Link>
                </li>
                <li>
                  <Link to="/collections/dompet-wallet" className="hover:text-white transition-colors">
                    Dompet Kulit Asli
                  </Link>
                </li>
                <li>
                  <Link to="/collections/ikat-pinggang-belt" className="hover:text-white transition-colors">
                    Ikat Pinggang / Gesper
                  </Link>
                </li>
                <li>
                  <Link to="/collections/backpack-tas-ransel" className="hover:text-white transition-colors">
                    Tas Ransel / Backpack
                  </Link>
                </li>
                <li>
                  <Link to="/collections/laptop-sleeve" className="hover:text-white transition-colors">
                    Tas Laptop &amp; Aksesoris
                  </Link>
                </li>
              </ul>
            </div>

            {/* Menu B: Tentang & Layanan */}
            <div>
              <h4 className="font-serif text-base text-white font-medium mb-4 tracking-wide">
                Tentang &amp; Layanan
              </h4>
              <ul className="space-y-2.5 text-xs text-neutral-400 font-light">
                <li>
                  <Link to="/pages/tentang-kami" className="hover:text-white transition-colors">
                    Tentang Kami (Profil)
                  </Link>
                </li>
                <li>
                  <Link to="/pages/kisah-kami" className="hover:text-white transition-colors">
                    Kisah Kami (Our Story)
                  </Link>
                </li>
                <li>
                  <Link to="/pages/keahlian-dan-material" className="hover:text-white transition-colors">
                    Material &amp; Craftsmanship
                  </Link>
                </li>
                <li>
                  <Link to="/pages/garansi-resmi" className="hover:text-white transition-colors">
                    Garansi Resmi 1 Tahun
                  </Link>
                </li>
                <li>
                  <Link to="/pages/hubungi-kami" className="hover:text-white transition-colors">
                    Hubungi Kami &amp; Workshop
                  </Link>
                </li>
                <li>
                  <Link
                    to="/products/grafir-nama"
                    className="text-[#E5BA82] hover:text-[#C29B4A] transition-colors font-medium"
                  >
                    Layanan Grafir Laser Custom
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Courier & Payment Trust Badges - Clean Background Separation */}
        <div className="py-8 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/10">
          {/* Couriers */}
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <span className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider">
              Ekspedisi Pengiriman:
            </span>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-md bg-white/5 text-[11px] font-mono font-medium text-white tracking-wider">
                JNE
              </span>
              <span className="px-2.5 py-1 rounded-md bg-white/5 text-[11px] font-mono font-medium text-white tracking-wider">
                SICEPAT
              </span>
              <span className="px-2.5 py-1 rounded-md bg-white/5 text-[11px] font-mono font-medium text-white tracking-wider">
                J&amp;T
              </span>
            </div>
          </div>

          {/* Payment Badges */}
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-right">
            <span className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider">
              Metode Pembayaran:
            </span>
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {['QRIS', 'BCA', 'MANDIRI', 'BRI', 'BNI', 'VISA', 'MASTERCARD', 'COD'].map(
                (badge) => (
                  <span
                    key={badge}
                    className="px-2 py-0.5 rounded-md bg-white/5 text-[10px] font-mono text-neutral-300 font-medium"
                  >
                    {badge}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>

        {/* Bottom Legal Policies & Copyright */}
        <div className="pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-400 font-light">
          <p>© 2026 Reven Leather (CV Reven Kreatif Industri). Hak Cipta Dilindungi.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-neutral-400">
            <Link to="/policies/privacy-policy" className="hover:text-white transition-colors">
              Kebijakan Privasi
            </Link>
            <span>•</span>
            <Link to="/policies/terms-of-service" className="hover:text-white transition-colors">
              Syarat &amp; Ketentuan
            </Link>
            <span>•</span>
            <Link to="/policies/refund-policy" className="hover:text-white transition-colors">
              Kebijakan Pengembalian &amp; Garansi
            </Link>
          </div>
          <p className="font-mono text-[11px] text-neutral-500">
            Handcrafted Genuine Leather Goods
          </p>
        </div>
      </div>
    </footer>
  );
};
