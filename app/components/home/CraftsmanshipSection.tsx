import React, {useState} from 'react';
import {Heading} from '~/components/ui/Heading';
import {CheckCircle2, Sparkles, Feather, Shield} from 'lucide-react';

const LEATHER_TYPES = [
  {
    id: 'crazy-horse',
    name: 'Crazy Horse Leather',
    tagline: 'Karakter Tangguh dengan Pesona Patina Vintage',
    icon: Sparkles,
    characteristics: [
      'Dilapisi lilin alami khusus (natural oils & waxes) saat penyamakan.',
      'Menghasilkan efek goresan vintage unik saat tergores, yang dapat dipulihkan dengan usapan jari.',
      'Semakin lama dipakai, warna semakin matang dan mengilap alami (patina journey).',
      'Pilihan utama untuk tas penjelajah, sling bag harian, dan dompet berkarakter maskulin.',
    ],
    care: 'Gunakan leather balm berbahan dasar beeswax setiap 3-6 bulan untuk menjaga kelembapan serat kulit.',
    grainPreviewColor: '#784725',
  },
  {
    id: 'nappa',
    name: 'Nappa Leather',
    tagline: 'Sentuhan Lembut & Halus untuk Gaya Eksekutif Formal',
    icon: Feather,
    characteristics: [
      'Permukaan kulit disamak khusus menghasilkan tekstur super lentur dan fleksibel.',
      'Permukaan terasa sangat lembut di tangan dengan pori-pori mikro yang seragam.',
      'Memberikan siluet ramping dan elegan untuk pertemuan bisnis dan acara formal.',
      'Ideal untuk clutch eksekutif, tas dokumen, dan dompet tipis berkelas.',
    ],
    care: 'Bersihkan debu dengan kain mikrofiber kering dan hindari paparan sinar matahari langsung dalam waktu lama.',
    grainPreviewColor: '#2B2725',
  },
  {
    id: 'full-grain',
    name: 'Full Grain Leather',
    tagline: 'Lapisan Kulit Sapi Terkuat dengan Guratan Alami Tanpa Koreksi',
    icon: Shield,
    characteristics: [
      'Diambil dari lapisan terluar kulit sapi utuh tanpa proses pengikisan atau buffing sintetis.',
      'Mempertahankan serat terpadat sehingga memiliki ketahanan mekanis dan sobekan tertinggi.',
      'Menampilkan corak dan pori asli hewan yang membuktikan keaslian 100% kulit murni.',
      'Sangat tahan banting untuk ikat pinggang selapis utuh dan tas kerja berbeban berat.',
    ],
    care: 'Sangat tangguh dan tahan lama; cukup bersihkan berkala dengan lotion pelembap kulit sapi.',
    grainPreviewColor: '#5C381E',
  },
];

export const CraftsmanshipSection: React.FC = () => {
  const [activeId, setActiveId] = useState('crazy-horse');
  const activeLeather = LEATHER_TYPES.find((l) => l.id === activeId) || LEATHER_TYPES[0];

  return (
    <section id="craftsmanship" className="py-20 bg-surface border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs uppercase tracking-widest text-accent-cognac font-bold">
            Filosofi & Anatomi Material
          </span>
          <Heading variant="h2" className="tracking-tight">
            Mengenal 3 Karakter Kulit Sapi Asli Reven
          </Heading>
          <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
            Kami hanya menggunakan 100% kulit sapi murni tanpa campuran sintetis. Pelajari perbedaan karakter material untuk memilih yang paling sesuai dengan gaya hidup Anda.
          </p>
        </div>

        {/* Tab Selection Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {LEATHER_TYPES.map((l) => {
            const isSelected = l.id === activeId;
            const Icon = l.icon;
            return (
              <button
                key={l.id}
                onClick={() => setActiveId(l.id)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-surface-dark text-white shadow-md'
                    : 'bg-surface-elevated text-text-secondary hover:bg-border-subtle hover:text-text-primary'
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? 'text-accent-brass' : 'text-text-muted'}`} />
                <span>{l.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Leather Breakdown Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-surface-elevated rounded-3xl p-6 sm:p-10 border border-border-subtle">
          {/* Left: Interactive Tactile Grain Simulated Visual */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl p-8 bg-surface-dark text-white relative overflow-hidden min-h-[320px]">
            {/* Grain Texture Visual Simulation */}
            <div
              className="absolute inset-0 opacity-40 mix-blend-overlay"
              style={{
                backgroundColor: activeLeather.grainPreviewColor,
                backgroundImage: 'radial-gradient(#C5A059 0.75px, transparent 0.75px)',
                backgroundSize: '12px 12px',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-transparent to-transparent" />

            <div className="relative z-10 space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-accent-brass">
                Simulasi Tekstur Penyamakan
              </span>
              <h4 className="font-serif text-3xl font-medium">{activeLeather.name}</h4>
              <p className="text-xs text-neutral-300 font-light">{activeLeather.tagline}</p>
            </div>

            <div className="relative z-10 pt-8 border-t border-white/15">
              <span className="text-[11px] font-mono text-accent-brass block mb-1">
                Panduan Perawatan Khusus:
              </span>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                {activeLeather.care}
              </p>
            </div>
          </div>

          {/* Right: Detailed Characteristics */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
            <h4 className="font-serif text-2xl font-medium text-text-primary">
              Karakteristik & Keunggulan Bahan:
            </h4>

            <div className="space-y-3.5">
              {activeLeather.characteristics.map((point, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent-cognac shrink-0 mt-0.5" />
                  <p className="text-sm text-text-secondary leading-relaxed">{point}</p>
                </div>
              ))}
            </div>

            <div className="pt-4 flex items-center gap-4 text-xs font-mono text-text-muted border-t border-border-subtle/80">
              <span>● Standar Ketebalan: 1.4 - 1.8 mm</span>
              <span>● Pewarnaan: Aniline & Wax</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
