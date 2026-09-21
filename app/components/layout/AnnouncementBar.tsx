import React, {useState, useEffect} from 'react';
import {ShieldCheck, Sparkles, Truck, ChevronLeft, ChevronRight} from 'lucide-react';

const ANNOUNCEMENTS = [
  {
    icon: ShieldCheck,
    text: 'Garansi Resmi 1 Tahun Kulit Sapi Asli',
    highlight: 'Klaim Mudah 1x24 Jam',
  },
  {
    icon: Sparkles,
    text: '100% Full Grain & Crazy Horse Genuine Leather',
    highlight: 'Garansi Uang Kembali',
  },
  {
    icon: Truck,
    text: 'Gratis Ongkir Seluruh Indonesia & Layanan Grafir Nama',
    highlight: 'Spesial Pesanan Hari Ini',
  },
];

export const AnnouncementBar: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
  };

  const CurrentIcon = ANNOUNCEMENTS[currentIndex].icon;

  return (
    <aside
      role="region"
      aria-label="Pengumuman Toko"
      aria-live="polite"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="bg-surface-dark text-text-inverse border-b border-white/10 text-xs py-2 px-4 transition-colors relative z-40 overflow-hidden select-none"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <button
          onClick={prevSlide}
          aria-label="Pengumuman sebelumnya"
          className="text-text-muted hover:text-white transition-colors p-0.5 rounded focus-visible:ring-1 focus-visible:ring-accent-brass outline-none"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <div className="flex-1 flex items-center justify-center gap-2 text-center px-4 overflow-hidden">
          <CurrentIcon className="w-3.5 h-3.5 text-accent-brass shrink-0 animate-pulse" />
          <span className="truncate tracking-wide font-sans">
            {ANNOUNCEMENTS[currentIndex].text}{' '}
            <span className="text-accent-brass font-medium ml-1 hidden sm:inline">
              • {ANNOUNCEMENTS[currentIndex].highlight}
            </span>
          </span>
        </div>

        <button
          onClick={nextSlide}
          aria-label="Pengumuman berikutnya"
          className="text-text-muted hover:text-white transition-colors p-0.5 rounded focus-visible:ring-1 focus-visible:ring-accent-brass outline-none"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
};
