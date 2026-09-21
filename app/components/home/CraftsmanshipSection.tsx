import React, {useState} from 'react';
import {Heading} from '~/components/ui/Heading';
import {CheckCircle2, Compass, Feather, Shield, Wrench} from 'lucide-react';

const LEATHER_TYPES = [
  {
    id: 'crazy-horse',
    name: 'Crazy Horse Leather',
    tagline: 'Karakter Tangguh dengan Efek Patina Vintage',
    icon: Compass,
    accentColor: '#9A5328',
    textureClass: 'from-[#3A2213] to-[#201108]',
    characteristics: [
      'Disamak dengan rendaman minyak dan lilin alami khusus (natural waxes).',
      'Memiliki efek pull-up unik: goresan ringan saat pemakaian dapat dipulihkan cukup dengan usapan jari.',
      'Semakin lama digunakan, warnanya semakin matang, pekat, dan mengilap alami (natural patina journey).',
      'Pilihan utama untuk tas selempang harian, clutch kasual, dan dompet pria berkarakter.',
    ],
    care: 'Oleskan leather balm atau mink oil berbahan dasar beeswax setiap 3-6 bulan untuk menjaga kelembapan serat kulit.',
    specs: {
      thickness: '1.6 - 1.8 mm',
      finish: 'Waxed Pull-Up',
      touch: 'Velvety Matte to Glossy Patina',
    },
  },
  {
    id: 'full-grain',
    name: 'Full Grain Leather',
    tagline: 'Lapisan Kulit Sapi Terkuat dengan Serat Terpadat',
    icon: Shield,
    accentColor: '#C5A059',
    textureClass: 'from-[#302012] to-[#170E08]',
    characteristics: [
      'Diambil dari lapisan terluar kulit sapi utuh tanpa proses ampelas (buffing) sintetis.',
      'Mempertahankan serat kolagen terpadat sehingga memiliki ketahanan mekanis dan sobekan tertinggi.',
      'Menampilkan corak dan pori-pori alami yang membuktikan keaslian 100% kulit sapi murni.',
      'Sangat tangguh untuk ikat pinggang satu lapis utuh dan tas kerja berbeban berat.',
    ],
    care: 'Bersihkan kotoran dengan kain lembut lembap, biarkan kering alami, lalu gunakan lotion pelembap kulit sapi.',
    specs: {
      thickness: '1.8 - 2.0 mm',
      finish: 'Natural Grain Aniline',
      touch: 'Substantial & Structured',
    },
  },
  {
    id: 'nappa',
    name: 'Nappa Leather',
    tagline: 'Sentuhan Lembut & Lentur untuk Gaya Eksekutif',
    icon: Feather,
    accentColor: '#7A6B5D',
    textureClass: 'from-[#26211D] to-[#120F0D]',
    characteristics: [
      'Permukaan kulit disamak khusus menghasilkan tekstur yang sangat lentur dan halus di tangan.',
      'Pori-pori mikro seragam memberikan tampilan bersih, rapi, dan modern.',
      'Ideal untuk clutch eksekutif, tas dokumen, dan dompet tipis berpenampilan formal.',
      'Ringan namun tetap memiliki kekuatan serat kulit sapi murni.',
    ],
    care: 'Hindari gesekan dengan benda tajam dan gunakan cream pelindung kulit untuk mencegah noda cairan.',
    specs: {
      thickness: '1.4 - 1.6 mm',
      finish: 'Smooth Drum-Dyed',
      touch: 'Supple & Ultra-Soft',
    },
  },
];

export const CraftsmanshipSection: React.FC = () => {
  const [activeId, setActiveId] = useState('crazy-horse');
  const activeLeather = LEATHER_TYPES.find((l) => l.id === activeId) || LEATHER_TYPES[0];

  return (
    <section id="craftsmanship" className="py-20 lg:py-28 bg-[#FBF9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-accent-cognac font-semibold">
            Material & Standar Pengerjaan
          </span>
          <Heading variant="h2" className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal tracking-tight">
            Tiga Karakter Kulit Asli Reven
          </Heading>
          <p className="text-text-secondary text-sm sm:text-base font-light leading-relaxed">
            Kami hanya menggunakan 100% kulit sapi murni tanpa campuran sintetis. Setiap jenis kulit diproses dengan teknik penyamakan khusus untuk kebutuhan fungsi dan gaya yang berbeda.
          </p>
        </div>

        {/* Tab Selection Buttons - Clean No Hard Borders */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {LEATHER_TYPES.map((l) => {
            const isSelected = l.id === activeId;
            const Icon = l.icon;
            return (
              <button
                key={l.id}
                onClick={() => setActiveId(l.id)}
                className={`flex items-center gap-2.5 px-6 py-3 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-text-primary text-white shadow-sm'
                    : 'text-text-secondary hover:text-text-primary hover:bg-black/5'
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? 'text-[#D4AF37]' : 'text-text-muted'}`} />
                <span>{l.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Leather Breakdown Showcase - Clean Editorial Card Without Clunky Outer Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-surface rounded-3xl p-6 sm:p-10 shadow-sm">
          {/* Left: Material Specs Column */}
          <div
            className={`lg:col-span-5 flex flex-col justify-between rounded-2xl p-8 bg-gradient-to-br ${activeLeather.textureClass} text-white relative overflow-hidden min-h-[340px] shadow-lg`}
          >
            <div className="relative z-10 space-y-3">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#C29B4A]">
                Spesifikasi Penyamakan
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-normal text-white tracking-wide">
                {activeLeather.name}
              </h3>
              <p className="text-xs text-neutral-300 font-light leading-relaxed">
                {activeLeather.tagline}
              </p>
            </div>

            {/* Micro Specs Table - Clean No Border Lines */}
            <div className="relative z-10 pt-6 mt-6 space-y-2.5 text-xs bg-white/5 p-4 rounded-xl backdrop-blur-xs">
              <div className="flex items-center justify-between">
                <span className="text-neutral-400 font-mono text-[11px]">Ketebalan Serat:</span>
                <span className="font-mono text-[#C29B4A] font-semibold">{activeLeather.specs.thickness}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-neutral-400 font-mono text-[11px]">Tipe Finishing:</span>
                <span className="font-mono text-neutral-200">{activeLeather.specs.finish}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-neutral-400 font-mono text-[11px]">Karakter Raba:</span>
                <span className="font-mono text-neutral-200">{activeLeather.specs.touch}</span>
              </div>
            </div>

            <div className="relative z-10 pt-4 mt-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#C29B4A] block mb-1">
                Panduan Perawatan:
              </span>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans font-light">
                {activeLeather.care}
              </p>
            </div>
          </div>

          {/* Right: Detailed Characteristics */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div>
              <h4 className="font-serif text-2xl sm:text-3xl font-normal text-text-primary mb-5">
                Karakteristik &amp; Keunggulan
              </h4>

              <div className="space-y-4">
                {activeLeather.characteristics.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent-cognac shrink-0 mt-0.5" />
                    <p className="text-sm sm:text-base text-text-secondary leading-relaxed font-light">{point}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Atelier Hardware Standards */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-surface-elevated">
                <Wrench className="w-4 h-4 text-accent-cognac shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-text-primary block">Hardware Logam Solid</span>
                  <span className="text-text-secondary text-[11px]">Kait & gesper kuningan solid anti-karat dengan penguncian presisi.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-surface-elevated">
                <Shield className="w-4 h-4 text-accent-cognac shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-text-primary block">Benang Nilon Berlilin</span>
                  <span className="text-text-secondary text-[11px]">Jahitan kuat dengan benang nilon berdaya tahan tinggi terhadap gesekan.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
