import React from 'react';
import {Heading} from '~/components/ui/Heading';
import {Star, CheckCircle2, Clock} from 'lucide-react';

const PATINA_STAGES = [
  {
    stage: 'Stage I',
    duration: 'Bulan 01 — 03',
    title: 'Karakter Awal Penyamakan',
    desc: 'Permukaan matte bertekstur khas lilin alami penyamakan. Setiap goresan ringan mencatat awal mula petualangan barang kulit Anda.',
  },
  {
    stage: 'Stage II',
    duration: 'Bulan 06 — 12',
    title: 'Transisi Serat & Penggelapan',
    desc: 'Serat kulit mulai lemas dan lentur mengikuti kebiasaan genggaman. Minyak alami tangan mulai mematangkan warna di sudut-sudut lipatan.',
  },
  {
    stage: 'Stage III',
    duration: '2 Tahun ke Atas',
    title: 'Patina Matang Sempurna',
    desc: 'Warna semakin pekat dan mengilap alami (amber glow). Kulit memiliki karakter antik eksklusif yang mustahil ditiru material sintetis.',
  },
];

const REVIEWS = [
  {
    author: 'Dimas Prasetyo',
    role: 'Jakarta',
    product: 'Reven Adam Clutch Bag',
    duration: '14 Bulan Pemakaian',
    rating: 5,
    quote:
      'Sudah 14 bulan dipakai meeting harian. Kulit Crazy Horse-nya semakin matang, warnanya jadi lebih pekat dan ada kilau alaminya. Resleting logamnya sangat lancar tanpa kendala.',
  },
  {
    author: 'Rian Wijaya',
    role: 'Bandung',
    product: 'Reven Bima Sling Bag',
    duration: '8 Bulan Pemakaian',
    rating: 5,
    quote:
      'Dipakai harian dan touring motor. Saat kena debu atau gerimis cukup dioles leather balm, teksturnya langsung pulih dan makin kokoh. Kualitas pengerjaannya sangat memuaskan.',
  },
  {
    author: 'Nadia Salsabila',
    role: 'Surabaya',
    product: 'Reven Predator Wallet (Grafir Nama)',
    duration: '6 Bulan Pemakaian',
    rating: 5,
    quote:
      'Pesan untuk hadiah suami dengan ukiran inisial namanya. Kemasan hardbox-nya rapi, aromanya khas kulit sapi asli yang wangi, dan jahitannya sangat presisi.',
  },
];

export const PatinaShowcase: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#FBF9F5] select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-accent-cognac font-semibold">
            Karakter Patina &amp; Daya Tahan
          </span>
          <Heading variant="h2" className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal tracking-tight">
            Semakin Matang Seiring Waktu
          </Heading>
          <p className="text-text-secondary text-sm sm:text-base font-light leading-relaxed">
            Kulit sapi asli tidak rusak karena usia, melainkan berevolusi membentuk patina alami yang menceritakan perjalanan hidup pemiliknya.
          </p>
        </div>

        {/* 3-Stage Patina Progression Timeline - Clean Cards Without Borders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {PATINA_STAGES.map((s, idx) => (
            <div
              key={idx}
              className="bg-surface rounded-2xl p-8 flex flex-col justify-between space-y-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-accent-cognac font-bold">
                    {s.stage}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-text-muted font-mono">
                    <Clock className="w-3.5 h-3.5 text-accent-brass" />
                    <span>{s.duration}</span>
                  </div>
                </div>

                <h3 className="font-serif text-xl font-medium text-text-primary">
                  {s.title}
                </h3>

                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-light">
                  {s.desc}
                </p>
              </div>

              <div className="pt-4 flex items-center gap-2 text-[11px] text-accent-brass font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-brass" />
                <span>Evolusi Serat Alami</span>
              </div>
            </div>
          ))}
        </div>

        {/* Customer Proof Testimonials Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <h3 className="font-serif text-2xl sm:text-3xl font-normal text-text-primary">
            Ulasan Pemilik Produk Reven
          </h3>
          <p className="text-xs sm:text-sm text-text-secondary font-light mt-1">
            Pengalaman nyata pelanggan yang menggunakan produk kulit kami dalam aktivitas harian.
          </p>
        </div>

        {/* Customer Reviews Grid - Clean Borderless */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((rev, idx) => (
            <div
              key={idx}
              className="bg-surface rounded-2xl p-7 flex flex-col justify-between space-y-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="space-y-3">
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1 text-[#C29B4A]">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C29B4A]" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed italic font-light">
                  "{rev.quote}"
                </p>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-semibold text-text-primary flex items-center gap-1">
                    {rev.author}
                    <CheckCircle2 className="w-3.5 h-3.5 text-status-success inline" />
                  </h4>
                  <p className="text-[11px] text-text-muted">{rev.role}</p>
                  <p className="text-[11px] font-mono text-accent-cognac font-medium mt-0.5">
                    {rev.product}
                  </p>
                </div>

                <span className="text-[10px] font-mono text-text-muted bg-[#F5F2ED] px-2.5 py-1 rounded-full">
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
