import React, {useState, useRef} from 'react';
import {Link} from 'react-router';
import {ArrowRight, Play, Pause, ChevronDown} from 'lucide-react';
import {Button} from '~/components/ui/Button';

export const HeroBanner: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlayback = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <section className="relative w-full h-[calc(100dvh-2rem)] sm:h-[calc(100dvh-2.25rem)] min-h-[580px] flex items-center justify-center bg-[#0E0C0A] text-white overflow-hidden select-none">
      {/* 1. Full-Width Uncropped Video Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          poster="/videos/reven-hero-bg-poster.jpg"
          className="w-full h-full object-cover object-center scale-[1.01] transition-transform duration-1000"
          aria-label="Reven Leather - Time to Explore Outdoor Expedition Heritage Video"
        >
          <source src="/videos/reven-hero-bg.mp4" type="video/mp4" />
        </video>

        {/* Dual Cinematic Scrim Overlays - Lighter & crystal clear for video appreciation */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0E0C0A]/85 via-transparent to-[#0E0C0A]/80" />
      </div>

      {/* 2. Ambient Motion Control (Bottom Left - Borderless Flat Smoked Glass Capsule) */}
      <div className="absolute bottom-5 left-5 lg:bottom-8 lg:left-8 z-20">
        <button
          onClick={togglePlayback}
          aria-label={isPlaying ? 'Jeda video latar' : 'Putar video latar'}
          className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#0E0C0A]/85 hover:bg-[#0E0C0A]/95 backdrop-blur-2xl text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-300 hover:text-[#E5BA82] transition-all duration-300 cursor-pointer shadow-[0_16px_40px_rgba(0,0,0,0.65)] select-none group"
        >
          {isPlaying ? (
            <>
              <Pause className="w-3.5 h-3.5 text-[#C29B4A] group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline">Gerak Sinematik</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 text-[#C29B4A] group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline">Putar Gerak</span>
            </>
          )}
        </button>
      </div>

      {/* 3. Foreground Content Container (Responsive Vertical Balance) */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 lg:pt-28 pb-12 sm:pb-16 text-center flex flex-col items-center justify-center">
        {/* Vintage Hallmark Kicker - Pure Crisp Typography */}
        <div className="text-[#C29B4A] text-[10px] sm:text-xs font-mono tracking-[0.35em] uppercase font-medium mb-5 sm:mb-7">
          <span>Handcrafted Leathercraft • Est. 2018</span>
        </div>

        {/* Main Headline */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight leading-[1.06] sm:leading-[1.04] text-[#F8F5F0] mb-6 sm:mb-9 max-w-4xl">
          Dibuat Presisi. <br />
          <span className="italic font-light text-[#E5BA82]">Menua dengan Karakter.</span>
        </h1>

        {/* Single Refined Action CTA */}
        <div className="flex items-center justify-center">
          <Button
            asChild
            variant="primary"
            size="lg"
            className="bg-[#8F4820] hover:bg-[#783915] text-white font-medium rounded-full px-8 sm:px-10 h-12 sm:h-13 shadow-2xl hover:scale-105 transition-all text-xs sm:text-sm tracking-widest uppercase cursor-pointer"
          >
            <Link to="/collections/handbag-clutch" className="inline-flex items-center justify-center gap-3">
              <span>Jelajahi Koleksi</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>

      {/* 4. Floating Discreet Atelier Spotlight (Bottom Right - Borderless Flat Glass Plaque) */}
      <div className="absolute bottom-5 right-5 lg:bottom-8 lg:right-8 z-20 hidden md:block">
        <Link
          to="/products/osiris-backpack"
          className="inline-flex items-center gap-3.5 bg-[#0E0C0A]/85 backdrop-blur-2xl p-2.5 pr-4 rounded-xl shadow-[0_16px_40px_rgba(0,0,0,0.65)] hover:bg-[#0E0C0A]/95 transition-all duration-300 group select-none"
        >
          <div className="w-12 h-14 rounded-lg overflow-hidden bg-neutral-900 shrink-0">
            <img
              src="https://cdn.shopify.com/s/files/1/0779/4281/6822/files/CcpurweM3sJIneCcpxlLLzFFiUn52QiuP800AFWXsA.jpg?v=1789990837"
              alt="Reven Osiris Backpack Crazy Horse Leather"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              loading="eager"
            />
          </div>
          <div className="text-left space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-mono tracking-[0.2em] text-[#C29B4A] uppercase font-semibold">
                In Film
              </span>
              <span className="text-white/20 text-[10px]">•</span>
              <span className="text-[11px] font-mono text-[#E5BA82] font-semibold">
                Rp 1.380.000
              </span>
            </div>
            <h4 className="font-serif text-sm font-normal text-[#F8F5F0] group-hover:text-[#E5BA82] transition-colors leading-tight">
              Osiris Backpack
            </h4>
            <p className="text-[10px] text-neutral-400 font-light">
              100% Crazy Horse Cowhide
            </p>
          </div>
          <ArrowRight className="w-3.5 h-3.5 text-neutral-500 group-hover:text-white group-hover:translate-x-1 transition-all ml-1.5 shrink-0" />
        </Link>
      </div>

      {/* 5. Interactive Scroll Indicator (Mobile & Desktop - Atelier Mouse Capsule & Arrow) */}
      <button
        type="button"
        onClick={() => {
          const nextSection = document.getElementById('collections-grid') || document.querySelector('section:nth-of-type(2)');
          if (nextSection) {
            nextSection.scrollIntoView({behavior: 'smooth'});
          } else {
            window.scrollTo({top: window.innerHeight * 0.9, behavior: 'smooth'});
          }
        }}
        aria-label="Gulir ke bawah untuk menjelajahi koleksi atelier"
        className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 cursor-pointer group outline-none select-none transition-transform duration-300 hover:translate-y-0.5"
      >
        {/* Minimalist Mouse Capsule with sliding gold wheel dot */}
        <div className="w-[18px] h-[29px] sm:w-5 sm:h-8 rounded-full border border-white/35 group-hover:border-[#C29B4A] flex items-start justify-center pt-1.5 backdrop-blur-xs bg-black/25 shadow-sm transition-colors">
          <div className="w-1 h-1.5 sm:h-2 rounded-full bg-[#C29B4A] animate-scroll-wheel" />
        </div>

        {/* Text & Down Arrow Indicator */}
        <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
          <span className="text-[8.5px] sm:text-[9.5px] font-mono tracking-[0.24em] uppercase text-neutral-300 group-hover:text-white transition-colors">
            Gulir Jelajahi
          </span>
          <ChevronDown className="w-3 h-3 text-[#C29B4A] animate-gentle-bounce shrink-0" />
        </div>
      </button>
    </section>
  );
};
