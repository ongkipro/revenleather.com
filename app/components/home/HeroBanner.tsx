import React, {useState, useEffect} from 'react';
import {Link} from 'react-router';
import {ArrowRight, ShieldCheck, Award} from 'lucide-react';
import {Button} from '~/components/ui/Button';

const HERO_SLIDES = [
  {
    title: 'Mahakarya Kulit Sapi Asli Indonesia',
    subtitle:
      'Dibuat dengan tangan dari 100% kulit sapi pilihan berkarakter tangguh. Perlindungan penuh bergaransi resmi 1 tahun.',
    ctaText: 'Jelajahi Koleksi',
    ctaLink: '/collections/handbag-clutch',
    badge: 'Flagship Edition 2026',
    image:
      'https://cdn.shopify.com/s/files/1/0779/4281/6822/files/reven_adam_clutch_bag_01.webp?v=1726920000',
  },
  {
    title: 'Karakter Tangguh Crazy Horse Leather',
    subtitle:
      'Membentuk guratan patina autentik yang semakin eksotis seiring pemakaian harian. Simbol prestise pria berkelas.',
    ctaText: 'Lihat Sling Bag Pria',
    ctaLink: '/collections/sling-bag',
    badge: 'Authentic Patina Craft',
    image:
      'https://cdn.shopify.com/s/files/1/0779/4281/6822/files/reven_bima_sling_bag_01.webp?v=1726920000',
  },
];

export const HeroBanner: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[activeSlide];

  return (
    <section className="relative w-full min-h-[620px] lg:min-h-[720px] bg-surface-dark flex items-center overflow-hidden">
      {/* Background Image Container with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-surface-dark/95 via-surface-dark/70 to-surface-dark/30 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-transparent to-transparent z-10" />
        <img
          src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1920&q=85"
          alt="Reven Leather Artisan Workshop"
          loading="eager"
          className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000 ease-out"
        />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="max-w-2xl space-y-6">
          {/* Trust Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-accent-brass text-xs font-semibold tracking-wider uppercase">
            <Award className="w-3.5 h-3.5" />
            <span>{slide.badge}</span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-normal tracking-tight leading-[1.06]">
            {slide.title}
          </h1>

          {/* Subtitle */}
          <p className="text-neutral-300 text-base sm:text-lg md:text-xl font-sans font-light leading-relaxed max-w-xl">
            {slide.subtitle}
          </p>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Button
              asChild
              variant="primary"
              size="lg"
              className="bg-accent-cognac hover:bg-accent-cognac/90 text-white rounded-full px-8 shadow-lg"
            >
              <Link to={slide.ctaLink} className="inline-flex items-center justify-center gap-2">
                <span>{slide.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/30 text-white hover:bg-white/10 hover:text-white rounded-full px-6"
            >
              <Link to="/products/grafir-nama">
                Layanan Grafir Nama Laser
              </Link>
            </Button>
          </div>

          {/* Micro Reassurance Guarantees */}
          <div className="pt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-white/15 text-xs text-neutral-300">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-accent-brass shrink-0" />
              <span>Garansi Resmi 1 Tahun</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-brass shrink-0" />
              <span>100% Genuine Cowhide</span>
            </div>
            <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
              <span className="w-2 h-2 rounded-full bg-accent-brass shrink-0" />
              <span>Gratis Ongkir se-Indonesia</span>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Position Indicator */}
      <div className="absolute bottom-6 right-6 z-20 hidden md:flex items-center gap-2">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveSlide(idx)}
            aria-label={`Pindah ke slide ${idx + 1}`}
            className={`h-1.5 transition-all rounded-full cursor-pointer ${
              idx === activeSlide ? 'w-8 bg-accent-brass' : 'w-2 bg-white/40'
            }`}
          />
        ))}
      </div>
    </section>
  );
};
