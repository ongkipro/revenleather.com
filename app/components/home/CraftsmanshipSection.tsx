import React, {useState} from 'react';
import {Heading} from '~/components/ui/Heading';

const LEATHER_TYPES = [
  {
    id: 'crazy-horse',
    code: '01',
    name: 'Crazy Horse Leather',
    tagline: 'Karakter Tangguh dengan Efek Patina Vintage',
    summary:
      'Disamak secara khusus dengan perendaman minyak dan lilin alami (natural waxes). Memiliki efek pull-up autentik di mana goresan pemakaian dapat disamarkan dengan usapan jari, dan warnanya bertransformasi semakin gelap dan mengilap seiring waktu.',
    characteristics: [
      'Resapan lilin alami menghasilkan perlindungan hidrofobik natural terhadap percikan air.',
      'Efek pull-up unik: goresan ringan saat pemakaian membentuk tekstur vintage yang otentik.',
      'Pilihan utama untuk tas selempang harian, clutch kasual, dan dompet pria berkarakter kokoh.',
    ],
    care: 'Oleskan leather balm atau mink oil berbahan dasar beeswax setiap 3–6 bulan untuk menjaga elastisitas serat.',
    specs: {
      thickness: '1.6 — 1.8 mm',
      finish: 'Waxed Pull-Up',
      touch: 'Velvety Matte to Glossy Patina',
    },
  },
  {
    id: 'full-grain',
    code: '02',
    name: 'Full Grain Leather',
    tagline: 'Lapisan Terluar Terkuat dengan Serat Kolagen Terpadat',
    summary:
      'Diambil dari lapisan teratas kulit sapi murni tanpa proses ampelas (buffing). Mempertahankan seluruh kepadatan serat kolagen asli sehingga memiliki ketahanan mekanis terhadap sobekan dan keausan paling tinggi di antara semua jenis kulit.',
    characteristics: [
      'Pori-pori dan corak alami terlihat jelas sebagai bukti 100% kulit sapi murni tanpa imitasi.',
      'Struktur serat terpadat memberikan stabilitas bentuk yang kokoh untuk beban bawaan berat.',
      'Sangat tangguh untuk sabuk kulit satu lapis utuh dan tas kerja eksekutif berbobot.',
    ],
    care: 'Bersihkan kotoran dengan kain lembut lembap, keringkan di tempat teduh, lalu aplikasikan krim pelembap kulit.',
    specs: {
      thickness: '1.8 — 2.0 mm',
      finish: 'Natural Grain Aniline',
      touch: 'Substantial, Rich & Structured',
    },
  },
  {
    id: 'nappa',
    code: '03',
    name: 'Nappa Leather',
    tagline: 'Sentuhan Lentur & Lembut untuk Siluet Formal Modern',
    summary:
      'Melalui proses penyamakan drum-dyeing khusus untuk menghasilkan kelembutan tekstur maksimal tanpa mengurangi integritas serat alami. Menghadirkan kesan ramping, bersih, dan mewah saat digenggam tangan.',
    characteristics: [
      'Tekstur permukaan sangat lentur dengan mikro-pori seragam yang rapi dan halus.',
      'Bobot lebih ringan namun tetap mempertahankan kekuatan alami serat kulit sapi murni.',
      'Pilihan ideal untuk clutch formal, tas dokumen ramping, dan cardholder eksekutif modern.',
    ],
    care: 'Hindari kontak dengan benda tajam dan gunakan cream pelindung kulit untuk mencegah noda cairan.',
    specs: {
      thickness: '1.4 — 1.6 mm',
      finish: 'Smooth Drum-Dyed',
      touch: 'Supple & Ultra-Soft',
    },
  },
];

export const CraftsmanshipSection: React.FC = () => {
  const [activeId, setActiveId] = useState('crazy-horse');
  const activeLeather =
    LEATHER_TYPES.find((l) => l.id === activeId) || LEATHER_TYPES[0];

  return (
    <section id="craftsmanship" className="py-20 lg:py-28 bg-canvas select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16 space-y-3">
          <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-accent-cognac font-medium">
            Material &amp; Standar Pengerjaan
          </span>
          <Heading
            variant="h2"
            className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal tracking-tight text-text-primary"
          >
            Tiga Karakter Kulit Asli Reven
          </Heading>
          <p className="text-text-secondary text-sm sm:text-base font-light leading-relaxed">
            Kami hanya mengolah 100% kulit sapi murni tanpa campuran sintetis. Setiap karakter kulit diproses dengan formulasi penyamakan spesifik untuk ketahanan puluhan tahun.
          </p>
        </div>

        {/* Minimalist Architectural Tab Navigation */}
        <div className="border-b border-border-subtle flex justify-center overflow-x-auto scrollbar-none mb-12">
          <div className="flex gap-8 sm:gap-12 px-4">
            {LEATHER_TYPES.map((leather) => {
              const isSelected = leather.id === activeId;
              return (
                <button
                  key={leather.id}
                  onClick={() => setActiveId(leather.id)}
                  className={`group pb-4 flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-wider transition-all duration-200 cursor-pointer border-b-2 -mb-[2px] ${
                    isSelected
                      ? 'border-accent-cognac text-text-primary font-medium'
                      : 'border-transparent text-text-muted hover:text-text-primary'
                  }`}
                >
                  <span
                    className={`text-[10px] ${
                      isSelected ? 'text-accent-brass' : 'text-text-muted/60 group-hover:text-text-primary'
                    }`}
                  >
                    {leather.code}
                  </span>
                  <span>{leather.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Ledger View - Flat & Frameless */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-4">
          {/* Left Column: Workshop Ledger Specifications */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-accent-brass">
                Spesifikasi Penyamakan • {activeLeather.code}
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-normal text-text-primary tracking-tight">
                {activeLeather.name}
              </h3>
              <p className="font-serif italic text-base text-text-secondary">
                {activeLeather.tagline}
              </p>
            </div>

            {/* Micro Specs Table with Subtle Hairlines */}
            <div className="border-y border-border-subtle divide-y divide-border-subtle/70 py-1">
              <div className="flex items-center justify-between py-3 text-xs">
                <span className="text-text-muted font-mono uppercase tracking-wider">
                  Ketebalan Serat
                </span>
                <span className="font-mono text-text-primary font-medium">
                  {activeLeather.specs.thickness}
                </span>
              </div>
              <div className="flex items-center justify-between py-3 text-xs">
                <span className="text-text-muted font-mono uppercase tracking-wider">
                  Tipe Finishing
                </span>
                <span className="font-mono text-text-primary font-medium">
                  {activeLeather.specs.finish}
                </span>
              </div>
              <div className="flex items-center justify-between py-3 text-xs">
                <span className="text-text-muted font-mono uppercase tracking-wider">
                  Karakter Raba
                </span>
                <span className="font-mono text-text-primary font-medium">
                  {activeLeather.specs.touch}
                </span>
              </div>
            </div>

            {/* Care Guide Note */}
            <div className="space-y-1.5 pt-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-accent-cognac block">
                Panduan Perawatan Workshop
              </span>
              <p className="text-xs text-text-secondary leading-relaxed font-light">
                {activeLeather.care}
              </p>
            </div>
          </div>

          {/* Right Column: Narrative & Craftsmanship Standards */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-10">
            <div className="space-y-6">
              <p className="font-serif text-xl sm:text-2xl text-text-primary leading-relaxed font-normal">
                {activeLeather.summary}
              </p>

              {/* Numbered Characteristics (No SaaS green badges) */}
              <div className="space-y-4 pt-4">
                {activeLeather.characteristics.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <span className="font-mono text-xs text-accent-brass pt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <p className="text-sm text-text-secondary leading-relaxed font-light">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Workshop Assembly Standards (Hardware & Stitching) */}
            <div className="border-t border-border-subtle pt-8 grid grid-cols-1 sm:grid-cols-2 gap-8 text-xs">
              <div className="space-y-1.5">
                <span className="font-mono uppercase tracking-wider text-text-primary font-semibold block text-[11px]">
                  Hardware Logam Kuningan Solid
                </span>
                <p className="text-text-secondary leading-relaxed font-light">
                  Kait, ring, dan gesper terbuat dari kuningan solid anti karat dengan mekanisme penguncian presisi bergaransi.
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="font-mono uppercase tracking-wider text-text-primary font-semibold block text-[11px]">
                  Benang Nilon Berlilin Presisi
                </span>
                <p className="text-text-secondary leading-relaxed font-light">
                  Dirajut menggunakan benang nilon berdaya tahan tinggi terhadap tarikan mekanis dan abrasi pemakaian harian.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
