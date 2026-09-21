import React from 'react';
import {Heading} from '~/components/ui/Heading';
import {ShieldCheck, Layers, PenTool, Gift, CheckCircle} from 'lucide-react';
import {Link} from 'react-router';

export const TrustBento: React.FC = () => {
  return (
    <section id="features" className="py-20 lg:py-28 bg-canvas select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-accent-cognac font-semibold">
            Jaminan &amp; Standar Layanan
          </span>
          <Heading variant="h2" className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal tracking-tight">
            Komitmen Reven Leather
          </Heading>
          <p className="text-text-secondary text-sm sm:text-base font-light leading-relaxed">
            Setiap produk yang keluar dari workshop kami didukung oleh jaminan kualitas material murni dan layanan purna jual resmi.
          </p>
        </div>

        {/* Clean Bento Grid - No Heavy Box Borders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Tile 1: Official 1-Year Warranty (Spans 2 columns on desktop) */}
          <div className="md:col-span-2 bg-[#120F0D] text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden shadow-xl">
            <div className="space-y-4 max-w-lg relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-[#C29B4A]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#C29B4A] font-medium">
                Perlindungan Purna Jual
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight">
                Garansi Servis Resmi 1 Tahun
              </h3>
              <p className="text-neutral-300 text-sm leading-relaxed font-light">
                Perbaikan gratis tanpa biaya jasa untuk jahitan lepas, resleting yang macet, serta kerusakan pada kait dan gesper logam. Klaim mudah dan cepat via layanan pelanggan resmi kami.
              </p>
            </div>

            <div className="pt-8 mt-6 flex flex-wrap items-center gap-6 text-xs text-neutral-300 relative z-10">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#C29B4A]" />
                <span>Gratis Jasa Servis &amp; Perbaikan</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#C29B4A]" />
                <span>Penggantian Sparepart Logam Asli</span>
              </div>
            </div>
          </div>

          {/* Tile 2: 100% Genuine Cowhide */}
          <div className="bg-surface rounded-3xl p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-accent-cognac/10 flex items-center justify-center text-accent-cognac">
                <Layers className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-accent-cognac font-semibold">
                Keaslian Material
              </span>
              <h3 className="font-serif text-2xl font-normal text-text-primary">
                100% Kulit Sapi Murni
              </h3>
              <p className="text-text-secondary text-xs sm:text-sm leading-relaxed font-light">
                Garansi uang kembali penuh jika terbukti bukan kulit sapi asli. Material kulit murni tidak akan retak atau mengelupas seperti kulit imitasi sintetis.
              </p>
            </div>

            <div className="pt-6 text-xs text-text-muted font-mono">
              ● Uji Bakar &amp; Uji Air Terverifikasi
            </div>
          </div>

          {/* Tile 3: Laser Name Engraving */}
          <div className="bg-surface rounded-3xl p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-accent-cognac/10 flex items-center justify-center text-accent-cognac">
                <PenTool className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-accent-cognac font-semibold">
                Sentuhan Personal
              </span>
              <h3 className="font-serif text-2xl font-normal text-text-primary">
                Layanan Grafir Inisial
              </h3>
              <p className="text-text-secondary text-xs sm:text-sm leading-relaxed font-light">
                Ukir nama atau inisial secara permanen menggunakan mesin CNC fiber laser berpresisi tinggi. Pilihan tepat untuk identitas pribadi atau kado istimewa.
              </p>
            </div>

            <div className="pt-6">
              <Link
                to="/products/grafir-nama"
                className="text-xs font-semibold text-accent-cognac hover:underline"
              >
                Lihat Contoh Hasil Ukiran Inisial →
              </Link>
            </div>
          </div>

          {/* Tile 4: Free Gift & Packaging (Spans 2 columns on desktop) */}
          <div className="md:col-span-2 bg-[#F3EFEA] rounded-3xl p-8 sm:p-10 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
            <div className="space-y-4 max-w-lg">
              <div className="w-12 h-12 rounded-2xl bg-[#C5A059]/15 flex items-center justify-center text-[#8C6B2D]">
                <Gift className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#8C6B2D] font-semibold">
                Pengalaman Unboxing
              </span>
              <h3 className="font-serif text-3xl font-normal text-text-primary">
                Kemasan Hardbox &amp; Bonus Dompet STNK
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed font-light">
                Setiap tas utama dikirimkan dalam hardbox eksklusif lengkap dengan kartu garansi resmi dan bonus dompet gantungan kunci STNK berbahan kulit sapi asli.
              </p>
            </div>

            <div className="pt-6 mt-6 flex flex-wrap items-center gap-6 text-xs font-mono text-text-muted">
              <span>● Siap Langsung Dijadikan Hadiah</span>
              <span>● Proteksi Kemasan Ekstra Tebal</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
