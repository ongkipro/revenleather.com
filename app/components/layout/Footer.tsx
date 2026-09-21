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
    <footer className="bg-surface-dark text-text-inverse border-t border-white/10 pt-16 pb-24 md:pb-16 mt-auto select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand Story & Philosophy */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <span className="font-serif text-2xl tracking-[0.2em] uppercase text-white font-medium">
                REVEN
              </span>
              <span className="block text-[9px] uppercase tracking-[0.35em] text-accent-brass font-sans font-semibold -mt-1">
                LEATHER CRAFT
              </span>
            </Link>
            <p className="text-xs text-text-muted leading-relaxed max-w-sm">
              Maison kerajinan kulit sapi asli Indonesia. Setiap produk dirancang dengan standar Quiet Luxury menggunakan bahan 100% Full Grain & Crazy Horse Leather yang semakin eksotis seiring waktu.
            </p>
            <div className="flex items-center gap-2 text-xs text-accent-brass">
              <ShieldCheck className="w-4 h-4" />
              <span>Garansi Resmi 1 Tahun Seluruh Indonesia</span>
            </div>
          </div>

          {/* Column 2: Navigasi Koleksi */}
          <div>
            <h4 className="font-serif text-base text-white font-medium mb-4 tracking-wide">
              Koleksi Unggulan
            </h4>
            <ul className="space-y-2.5 text-xs text-text-muted">
              <li>
                <Link to="/collections/handbag-clutch" className="hover:text-accent-brass transition-colors">
                  Handbag & Clutch Pria (24)
                </Link>
              </li>
              <li>
                <Link to="/collections/sling-bag" className="hover:text-accent-brass transition-colors">
                  Tas Selempang / Sling Bag (19)
                </Link>
              </li>
              <li>
                <Link to="/collections/dompet-wallet" className="hover:text-accent-brass transition-colors">
                  Dompet Kulit Asli (15)
                </Link>
              </li>
              <li>
                <Link to="/collections/ikat-pinggang-belt" className="hover:text-accent-brass transition-colors">
                  Ikat Pinggang / Gesper (5)
                </Link>
              </li>
              <li>
                <Link to="/collections/backpack-tas-ransel" className="hover:text-accent-brass transition-colors">
                  Tas Ransel / Backpack (3)
                </Link>
              </li>
              <li>
                <Link to="/collections/laptop-sleeve" className="hover:text-accent-brass transition-colors">
                  Laptop Sleeve & Aksesoris
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Layanan & Kebijakan */}
          <div>
            <h4 className="font-serif text-base text-white font-medium mb-4 tracking-wide">
              Layanan Pelanggan
            </h4>
            <ul className="space-y-2.5 text-xs text-text-muted">
              <li>
                <Link to="/products/grafir-nama" className="hover:text-accent-brass transition-colors">
                  Layanan Grafir Nama Laser (+Rp 15.000)
                </Link>
              </li>
              <li>
                <a href="#garansi" className="hover:text-accent-brass transition-colors">
                  Ketentuan Klaim Garansi 1 Tahun
                </a>
              </li>
              <li>
                <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="hover:text-accent-brass transition-colors">
                  Konfirmasi & Bantuan WhatsApp CS
                </a>
              </li>
              <li>
                <a href="#perawatan" className="hover:text-accent-brass transition-colors">
                  Panduan Perawatan Kulit Sapi Asli
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter Signup */}
          <div className="space-y-4">
            <h4 className="font-serif text-base text-white font-medium tracking-wide">
              Warta & Karya Terbatas
            </h4>
            <p className="text-xs text-text-muted leading-relaxed">
              Dapatkan akses awal untuk rilisan batch kulit langka dan panduan perawatan patina kulit.
            </p>

            {isSubscribed ? (
              <div className="flex items-center gap-2 p-3 bg-white/5 border border-white/10 rounded-xl text-xs text-status-success">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Terima kasih! Anda telah terdaftar dalam warta kurasi kami.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Alamat email Anda..."
                  className="flex-1 bg-white/5 border border-white/15 rounded-full px-4 py-2.5 text-xs text-white placeholder-text-muted focus:outline-none focus:border-accent-brass"
                />
                <Button variant="brass" size="sm" type="submit" className="rounded-full px-4">
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Courier & Payment Trust Badges */}
        <div className="py-8 border-b border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Couriers */}
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <span className="text-[11px] font-mono text-text-muted uppercase tracking-wider">
              Ekspedisi Rekanan:
            </span>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[11px] font-mono font-bold text-white tracking-wider">
                JNE
              </span>
              <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[11px] font-mono font-bold text-white tracking-wider">
                SICEPAT
              </span>
              <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[11px] font-mono font-bold text-white tracking-wider">
                J&amp;T
              </span>
            </div>
          </div>

          {/* Payment Badges */}
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-right">
            <span className="text-[11px] font-mono text-text-muted uppercase tracking-wider">
              Pembayaran Aman:
            </span>
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {['QRIS', 'BCA', 'MANDIRI', 'BRI', 'BNI', 'VISA', 'MASTERCARD', 'GOPAY', 'SHOPEEPAY'].map(
                (badge) => (
                  <span
                    key={badge}
                    className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-neutral-300 font-semibold"
                  >
                    {badge}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <p>© 2026 Reven Leather. Hak Cipta Dilindungi.</p>
          <p className="font-mono text-[11px]">
            Quiet Luxury Headless Commerce • Shopify Oxygen Edge
          </p>
        </div>
      </div>
    </footer>
  );
};
