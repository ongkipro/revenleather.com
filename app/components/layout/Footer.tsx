import React, {useState} from 'react';
import {Link} from 'react-router';
import {ShieldCheck, ArrowRight, CheckCircle2} from 'lucide-react';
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
    <footer className="bg-[#0E0C0A] text-neutral-300 pt-20 pb-16 mt-auto select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">
          {/* Column 1: Brand Story & Philosophy */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <span className="font-serif text-2xl tracking-[0.25em] uppercase text-white font-normal">
                REVEN
              </span>
              <span className="block text-[10px] uppercase tracking-[0.35em] text-[#C29B4A] font-sans font-medium -mt-0.5">
                LEATHER
              </span>
            </Link>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm font-light">
              Kerajinan produk kulit sapi asli Indonesia. Dibuat presisi menggunakan bahan 100% Full Grain &amp; Crazy Horse Leather pilihan yang dirancang untuk daya tahan puluhan tahun.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#C29B4A]">
              <ShieldCheck className="w-4 h-4" />
              <span>Garansi Servis Resmi 1 Tahun</span>
            </div>
          </div>

          {/* Column 2: Navigasi Koleksi */}
          <div>
            <h4 className="font-serif text-base text-white font-medium mb-4 tracking-wide">
              Koleksi Pilihan
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-400 font-light">
              <li>
                <Link to="/collections/all" className="text-neutral-200 hover:text-[#C29B4A] transition-colors font-medium">
                  Semua Koleksi Atelier →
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

          {/* Column 3: Layanan & Brand Story */}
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
                <Link to="/products/grafir-nama" className="text-accent-cognac hover:text-[#E5BA82] transition-colors font-medium">
                  Layanan Grafir Laser Custom
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter Signup */}
          <div className="space-y-4">
            <h4 className="font-serif text-base text-white font-medium tracking-wide">
              Katalog &amp; Informasi Rilisan
            </h4>
            <p className="text-xs text-neutral-400 leading-relaxed font-light">
              Daftarkan email Anda untuk informasi rilisan koleksi kulit terbaru dan panduan perawatan produk.
            </p>

            {isSubscribed ? (
              <div className="flex items-center gap-2 p-3 bg-white/5 rounded-xl text-xs text-emerald-400">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Terima kasih! Email Anda telah terdaftar.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Alamat email Anda..."
                  className="flex-1 bg-white/5 hover:bg-white/10 rounded-full px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-[#C29B4A]"
                />
                <Button variant="primary" size="sm" type="submit" className="rounded-full px-4 bg-[#8F4820] hover:bg-[#783915] text-white">
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Courier & Payment Trust Badges - Clean Background Separation */}
        <div className="py-10 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/10">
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
              {['QRIS', 'BCA', 'MANDIRI', 'BRI', 'BNI', 'VISA', 'MASTERCARD'].map(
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
              Kebijakan Pengembalian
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
