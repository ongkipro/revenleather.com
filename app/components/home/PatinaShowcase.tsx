import React from 'react';
import {Heading} from '~/components/ui/Heading';
import {Check} from 'lucide-react';

const PATINA_STAGES = [
  {
    code: '01',
    duration: 'Bulan 01 — 03',
    title: 'Karakter Awal Penyamakan',
    desc: 'Permukaan matte bertekstur lilin penyamakan murni. Setiap goresan pemakaian pertama merekam awal mula petualangan barang kulit Anda.',
  },
  {
    code: '02',
    duration: 'Bulan 06 — 12',
    title: 'Transisi Serat & Penggelapan',
    desc: 'Serat kulit semakin lemas dan lentur mengikuti kebiasaan genggaman. Minyak alami tangan mematangkan warna di lipatan dan sudut utama.',
  },
  {
    code: '03',
    duration: '2 Tahun ke Atas',
    title: 'Patina Matang Sempurna',
    desc: 'Warna semakin pekat dan mengilap alami (amber glow). Menghasilkan karakter vintage eksklusif yang mustahil ditiru material sintetis.',
  },
];

const REVIEWS = [
  {
    author: 'Dimas Prasetyo',
    location: 'Jakarta',
    product: 'Reven Adam Clutch Bag',
    duration: '14 Bulan Pemakaian',
    quote:
      'Sudah 14 bulan dipakai meeting harian. Kulit Crazy Horse-nya semakin matang, warnanya jadi lebih pekat dan ada kilau alaminya. Resleting logamnya sangat lancar tanpa kendala.',
  },
  {
    author: 'Rian Wijaya',
    location: 'Bandung',
    product: 'Reven Bima Sling Bag',
    duration: '8 Bulan Pemakaian',
    quote:
      'Dipakai harian dan touring motor. Saat kena debu atau gerimis cukup dioles leather balm, teksturnya langsung pulih dan makin kokoh. Kualitas pengerjaannya sangat memuaskan.',
  },
  {
    author: 'Nadia Salsabila',
    location: 'Surabaya',
    product: 'Reven Predator Wallet (Grafir Nama)',
    duration: '6 Bulan Pemakaian',
    quote:
      'Pesan untuk hadiah suami dengan ukiran inisial namanya. Kemasan hardbox-nya rapi, aromanya khas kulit sapi asli yang wangi, dan jahitannya sangat presisi.',
  },
];

export const PatinaShowcase: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-canvas select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section 1: Patina Evolution Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 lg:mb-16 space-y-3">
          <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-accent-cognac font-medium">
            Karakter Patina &amp; Daya Tahan
          </span>
          <Heading
            variant="h2"
            className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal tracking-tight text-text-primary"
          >
            Semakin Matang Seiring Waktu
          </Heading>
          <p className="text-text-secondary text-sm sm:text-base font-light leading-relaxed">
            Kulit sapi asli tidak rusak karena usia, melainkan berevolusi membentuk patina alami yang mengabadikan perjalanan hidup pemiliknya.
          </p>
        </div>

        {/* Linear Patina Progression Timeline (Architectural Horizon) */}
        <div className="relative pt-6 pb-4">
          {/* Subtle Horizontal Track (Desktop) */}
          <div className="hidden md:block absolute top-[35px] left-[15%] right-[15%] h-[1px] bg-border-subtle" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {PATINA_STAGES.map((stage, idx) => (
              <div key={idx} className="relative flex flex-col items-center md:items-start text-center md:text-left space-y-4">
                {/* Node Diamond with Duration */}
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rotate-45 bg-accent-brass ring-4 ring-canvas shrink-0 relative z-10" />
                  <span className="font-mono text-xs text-accent-brass uppercase tracking-wider font-medium">
                    {stage.code} • {stage.duration}
                  </span>
                </div>

                <div className="space-y-2 max-w-sm">
                  <h3 className="font-serif text-xl sm:text-2xl font-normal text-text-primary leading-snug">
                    {stage.title}
                  </h3>
                  <p className="text-text-secondary text-xs sm:text-sm leading-relaxed font-light">
                    {stage.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section Divider */}
        <div className="border-t border-border-subtle my-16 lg:my-20" />

        {/* Section 2: Editorial Customer Ledger */}
        <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-accent-brass font-medium">
            Catatan Pengguna
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-normal text-text-primary">
            Suara Pemilik Produk Reven
          </h3>
          <p className="text-xs sm:text-sm text-text-secondary font-light">
            Pengalaman nyata kepemilikan kriya kulit Reven dalam aktivitas harian.
          </p>
        </div>

        {/* 3-Column Editorial Quotes Ledger (Frameless, Hairline Dividers) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 divide-y md:divide-y-0 md:divide-x divide-border-subtle pt-2">
          {REVIEWS.map((rev, idx) => (
            <div
              key={idx}
              className={`flex flex-col justify-between space-y-6 ${
                idx > 0 ? 'pt-8 md:pt-0 md:pl-8 lg:pl-12' : ''
              }`}
            >
              <div className="space-y-3">
                <span className="font-serif text-4xl text-accent-brass/50 leading-none block select-none">
                  “
                </span>
                <p className="font-serif italic text-base sm:text-lg text-text-primary leading-relaxed font-normal">
                  {rev.quote}
                </p>
              </div>

              {/* Verified Owner Signature */}
              <div className="pt-4 border-t border-border-subtle/50 flex items-end justify-between text-xs">
                <div>
                  <h4 className="font-sans font-semibold text-text-primary flex items-center gap-1.5">
                    {rev.author}
                    <Check className="w-3.5 h-3.5 text-accent-brass stroke-[2.5]" />
                  </h4>
                  <p className="text-text-muted text-[11px] font-light">
                    {rev.location} — {rev.product}
                  </p>
                </div>

                <span className="font-mono text-[10px] text-accent-cognac tracking-wider shrink-0">
                  {rev.duration}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
