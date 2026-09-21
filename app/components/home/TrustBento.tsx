import React from 'react';
import {Heading} from '~/components/ui/Heading';
import {ShieldCheck, Sparkles, Gift, CheckCircle} from 'lucide-react';
import {Link} from 'react-router';

export const TrustBento: React.FC = () => {
  return (
    <section className="py-20 bg-surface border-b border-border-subtle select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="text-xs uppercase tracking-widest text-accent-cognac font-bold">
            Standar Kualitas Tanpa Kompromi
          </span>
          <Heading variant="h2" className="tracking-tight">
            Kepercayaan Penuh di Setiap Jahitan
          </Heading>
          <p className="text-text-secondary text-sm leading-relaxed">
            Komitmen kami untuk memberikan rasa aman dan kenyamanan maksimal bagi setiap pemilik karya kulit Reven Leather.
          </p>
        </div>

        {/* 4-Tile Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Tile 1: Large Warranty Highlight (Spans 2 columns on desktop) */}
          <div className="md:col-span-2 bg-surface-dark text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between border border-white/10 relative overflow-hidden">
            <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-x-8 translate-y-8">
              <ShieldCheck className="w-72 h-72 text-accent-brass" />
            </div>

            <div className="space-y-4 max-w-lg relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-accent-brass">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono uppercase tracking-widest text-accent-brass font-bold">
                Jaminan Proteksi Penuh
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight">
                Garansi Resmi 1 Tahun Pabrik
              </h3>
              <p className="text-neutral-300 text-sm leading-relaxed font-light">
                Perlindungan menyeluruh tanpa biaya untuk perbaikan jahitan lepas, ritsleting macet, hingga kerusakan pada gesper dan kait logam. Klaim cepat via WhatsApp resmi kami.
              </p>
            </div>

            <div className="pt-8 mt-6 border-t border-white/15 flex flex-wrap items-center gap-6 text-xs text-neutral-300 relative z-10">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-accent-brass" />
                <span>Gratis Biaya Jasa Servis</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-accent-brass" />
                <span>Penggantian Sparepart Asli</span>
              </div>
            </div>
          </div>

          {/* Tile 2: 100% Genuine Cowhide */}
          <div className="bg-surface-elevated rounded-3xl p-8 flex flex-col justify-between border border-border-subtle hover:border-border-strong transition-colors">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-accent-cognac/10 flex items-center justify-center text-accent-cognac">
                <Sparkles className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono uppercase tracking-widest text-accent-cognac font-bold">
                Kemurnian Bahan
              </span>
              <h3 className="font-serif text-2xl font-medium text-text-primary">
                100% Kulit Sapi Asli
              </h3>
              <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">
                Garansi uang kembali 100% jika produk terbukti bukan kulit sapi asli. Tidak ada lapisan sintetis yang dapat mengelupas setelah beberapa bulan.
              </p>
            </div>

            <div className="pt-6 border-t border-border-subtle/80 text-xs text-text-muted font-mono">
              ● Uji Bakar &amp; Uji Air Terverifikasi
            </div>
          </div>

          {/* Tile 3: Laser Name Engraving */}
          <div className="bg-surface-elevated rounded-3xl p-8 flex flex-col justify-between border border-border-subtle hover:border-border-strong transition-colors">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-accent-saddle/15 flex items-center justify-center text-accent-saddle">
                <Sparkles className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono uppercase tracking-widest text-accent-saddle font-bold">
                Sentuhan Personal
              </span>
              <h3 className="font-serif text-2xl font-medium text-text-primary">
                Grafir Nama Laser
              </h3>
              <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">
                Ukir nama atau inisial Anda secara permanen dengan mesin laser CNC presisi tinggi. Sempurna untuk hadiah atau identitas kepemilikan eksklusif.
              </p>
            </div>

            <div className="pt-6 border-t border-border-subtle/80">
              <Link
                to="/products/grafir-nama"
                className="text-xs font-semibold text-accent-cognac hover:underline"
              >
                Lihat Contoh Ukiran Nama →
              </Link>
            </div>
          </div>

          {/* Tile 4: Free Gift & Unboxing (Spans 2 columns on desktop) */}
          <div className="md:col-span-2 bg-[#F3EFEA] rounded-3xl p-8 sm:p-10 flex flex-col justify-between border border-border-subtle relative overflow-hidden">
            <div className="space-y-4 max-w-lg">
              <div className="w-12 h-12 rounded-2xl bg-accent-brass/20 flex items-center justify-center text-[#84672D]">
                <Gift className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#84672D] font-bold">
                Pengalaman Unboxing Mewah
              </span>
              <h3 className="font-serif text-3xl font-medium text-text-primary">
                Free Gift Box &amp; Dompet STNK Kulit
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                Setiap pembelian tas utama sudah termasuk hardbox kemasan mewah, kartu garansi resmi, dan hadiah gratis berupa dompet gantungan kunci STNK berbahan kulit asli senilai Rp 75.000.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-border-subtle flex items-center gap-4 text-xs font-mono text-text-muted">
              <span>● Siap Langsung Dijadikan Hadiah</span>
              <span>● Kemasan Pelindung Bubble Wrap Tebal</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
