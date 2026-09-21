import React, {useState} from 'react';
import {Heading} from '~/components/ui/Heading';
import {Star, ShieldCheck, CheckCircle2} from 'lucide-react';

const REVIEWS = [
  {
    author: 'Dimas Prasetyo',
    role: 'Tech Lead, Jakarta',
    product: 'Reven Adam Clutch Bag',
    duration: '14 Bulan Pemakaian',
    rating: 5,
    quote:
      'Sudah 14 bulan dipakai meeting harian. Kulit Crazy Horse-nya malah makin bagus, warnanya jadi lebih pekat dan mengilap alami. Resleting logamnya masih sangat lancar tanpa kendala.',
  },
  {
    author: 'Rian Wijaya',
    role: 'Creative Director, Bandung',
    product: 'Reven Bima Sling Bag',
    duration: '8 Bulan Pemakaian',
    rating: 5,
    quote:
      'Dipakai touring motor dan nongkrong di cafe. Kena gerimis berkali-kali tinggal dioles leather balm, teksturnya makin gagah. Banyak teman kantor yang nanya beli di mana.',
  },
  {
    author: 'Nadia Salsabila',
    role: 'Corporate HR, Surabaya',
    product: 'Reven Predator Wallet (Grafir Nama)',
    duration: '6 Bulan Pemakaian',
    rating: 5,
    quote:
      'Beli untuk kado ulang tahun suami dengan grafir inisial namanya. Suami suka banget sama unboxing box-nya yang rapi dan aroma wangi khas kulit sapinya autentik banget.',
  },
];

export const PatinaShowcase: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);

  return (
    <section className="py-20 bg-canvas border-b border-border-subtle select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="text-xs uppercase tracking-widest text-accent-cognac font-bold">
            Bukti Nyata Patina &amp; Ketahanan
          </span>
          <Heading variant="h2" className="tracking-tight">
            Semakin Berkarakter Seiring Waktu
          </Heading>
          <p className="text-text-secondary text-sm leading-relaxed">
            Kulit sapi asli tidak menua dan rusak, melainkan berevolusi membentuk patina alami yang menceritakan perjalanan hidup pemiliknya.
          </p>
        </div>

        {/* Patina Before/After Interactive Comparator */}
        <div className="max-w-3xl mx-auto mb-16 bg-surface rounded-3xl p-6 sm:p-8 border border-border-subtle shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-serif text-text-primary font-medium">
              Kondisi Baru (Day 1) vs 12 Bulan Patina
            </span>
            <span className="text-[11px] font-mono text-accent-cognac font-semibold">
              Geser untuk membandingkan ➔
            </span>
          </div>

          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden select-none touch-none bg-surface-dark">
            {/* After (Aged Patina) */}
            <div
              className="absolute inset-0 flex items-center justify-center text-white"
              style={{
                backgroundColor: '#382215',
                backgroundImage: 'radial-gradient(#C27E47 1px, transparent 1px)',
                backgroundSize: '16px 16px',
              }}
            >
              <div className="text-center space-y-1">
                <span className="font-serif text-2xl font-semibold text-accent-brass">
                  Patina Matang (12 Bulan)
                </span>
                <p className="text-xs text-neutral-300">
                  Warna lebih pekat, permukaan halus berkilau lilin alami
                </p>
              </div>
            </div>

            {/* Before (Brand New) with Clip Path */}
            <div
              className="absolute inset-0 flex items-center justify-center text-white border-r-2 border-white"
              style={{
                clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
                backgroundColor: '#6B4226',
                backgroundImage: 'radial-gradient(#FAF8F5 1px, transparent 1px)',
                backgroundSize: '16px 16px',
              }}
            >
              <div className="text-center space-y-1">
                <span className="font-serif text-2xl font-semibold text-neutral-100">
                  Kondisi Baru (Day 1)
                </span>
                <p className="text-xs text-neutral-300">
                  Tekstur matte khas penyamakan awal berkarakter tegas
                </p>
              </div>
            </div>

            {/* Range Input Overlay */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              aria-label="Pembanding patina kulit sapi"
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
            />

            {/* Split Handle Visual */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg pointer-events-none z-20"
              style={{left: `${sliderPosition}%`}}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white shadow-xl flex items-center justify-center text-accent-cognac text-xs font-bold">
                ↔
              </div>
            </div>
          </div>
        </div>

        {/* Customer Proof Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((rev, idx) => (
            <div
              key={idx}
              className="bg-surface rounded-2xl p-6 border border-border-subtle flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow"
            >
              <div className="space-y-3">
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1 text-accent-brass">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent-brass" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed italic">
                  "{rev.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-border-subtle/80 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-semibold text-text-primary flex items-center gap-1">
                    {rev.author}
                    <CheckCircle2 className="w-3.5 h-3.5 text-status-success inline" />
                  </h4>
                  <p className="text-[11px] text-text-muted">{rev.role}</p>
                  <p className="text-[10px] font-mono text-accent-cognac font-medium mt-0.5">
                    {rev.product}
                  </p>
                </div>

                <span className="text-[10px] font-mono text-text-muted bg-surface-elevated px-2 py-1 rounded-full border border-border-subtle">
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
