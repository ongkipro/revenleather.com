import React from 'react';
import {Heading} from '~/components/ui/Heading';
import {ShieldCheck, Layers, PenTool, Gift} from 'lucide-react';
import {Link} from 'react-router';

const COMMITMENTS = [
  {
    code: '01',
    category: 'Garansi Servis',
    title: 'Garansi Servis Resmi 1 Tahun',
    desc: 'Perbaikan tanpa biaya jasa untuk jahitan lepas, resleting macet, serta kerusakan pada kait dan gesper logam kuningan. Layanan purna jual resmi bergaransi.',
    icon: ShieldCheck,
    footerText: 'Jasa Servis & Penggantian Sparepart',
  },
  {
    code: '02',
    category: 'Keaslian Material',
    title: '100% Kulit Sapi Murni',
    desc: 'Garansi uang kembali penuh jika terbukti bukan kulit sapi asli. Menggunakan kulit alami yang tidak akan pernah retak atau mengelupas seperti sintetis.',
    icon: Layers,
    footerText: 'Uji Bakar & Air Terverifikasi',
  },
  {
    code: '03',
    category: 'Personalisasi',
    title: 'Layanan Grafir Inisial Laser',
    desc: 'Ukir nama atau inisial personal secara permanen dengan presisi mesin fiber laser. Pilihan tepat untuk identitas eksklusif atau bingkisan istimewa.',
    icon: PenTool,
    link: {
      to: '/products/grafir-nama',
      text: 'Lihat Contoh Grafir Laser →',
    },
  },
  {
    code: '04',
    category: 'Pengemasan',
    title: 'Kemasan Hardbox & Hadiah Kriya',
    desc: 'Setiap tas utama dikirimkan dalam hardbox kokoh lengkap dengan kartu garansi resmi dan complimentary dompet gantungan kunci STNK kulit asli.',
    icon: Gift,
    footerText: 'Siap Langsung Dijadikan Bingkisan',
  },
];

export const TrustBento: React.FC = () => {
  return (
    <section id="features" className="py-20 lg:py-28 bg-canvas select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-accent-cognac font-medium">
            Jaminan &amp; Standar Layanan
          </span>
          <Heading
            variant="h2"
            className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal tracking-tight text-text-primary"
          >
            Empat Komitmen Kriya Reven
          </Heading>
          <p className="text-text-secondary text-sm sm:text-base font-light leading-relaxed">
            Setiap karya yang keluar dari workshop kami didukung oleh standar integritas material murni dan perlindungan purna jual seumur pakai.
          </p>
        </div>

        {/* 4-Pillar Architectural Ledger Grid - Flat, Frameless, Hairline Dividers */}
        <div className="border-y border-border-subtle grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border-subtle">
          {COMMITMENTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6 hover:bg-black/[0.015] transition-colors duration-200"
              >
                <div className="space-y-4">
                  {/* Ledger Header: Mono Code & Minimalist Clean Icon */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-accent-brass font-medium tracking-widest">
                      {item.code} / {item.category.toUpperCase()}
                    </span>
                    <Icon className="w-4 h-4 text-text-muted/80 stroke-[1.5]" />
                  </div>

                  <h3 className="font-serif text-2xl font-normal text-text-primary leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-text-secondary text-xs sm:text-sm leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>

                {/* Ledger Footer Note / Action */}
                <div className="pt-4 border-t border-border-subtle/50 text-[11px] font-mono">
                  {item.link ? (
                    <Link
                      to={item.link.to}
                      className="text-accent-cognac hover:underline font-medium inline-flex items-center gap-1"
                    >
                      {item.link.text}
                    </Link>
                  ) : (
                    <span className="text-text-muted">
                      • {item.footerText}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
