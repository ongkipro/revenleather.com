import React, {useState, useEffect, useRef} from 'react';
import {Image} from '@shopify/hydrogen';
import {ZoomIn, ChevronLeft, ChevronRight, ChevronUp, X} from 'lucide-react';
import {Dialog, DialogPortal, DialogOverlay, DialogClose} from '~/components/ui/Dialog';

export interface GalleryImage {
  id?: string | null;
  url: string;
  altText?: string | null;
  width?: number | null;
  height?: number | null;
}

export interface ProductGalleryProps {
  images: GalleryImage[];
  title: string;
  activeImageIndex?: number;
  onSelectImage?: (index: number) => void;
  isExpanded?: boolean;
  onToggleExpand?: (expanded: boolean) => void;
}

export function ProductGallery({
  images,
  title,
  activeImageIndex = 0,
  onSelectImage,
  isExpanded: controlledExpanded,
  onToggleExpand,
}: ProductGalleryProps) {
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [zoomIndex, setZoomIndex] = useState(activeImageIndex);
  const [localExpanded, setLocalExpanded] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(activeImageIndex);

  // Sync selected index when activeImageIndex prop changes (e.g. from variant color selection)
  useEffect(() => {
    if (activeImageIndex !== undefined) {
      setSelectedIndex(activeImageIndex);
    }
  }, [activeImageIndex]);

  const isExpanded =
    controlledExpanded !== undefined ? controlledExpanded : localExpanded;

  const handleToggleExpand = (val: boolean) => {
    setLocalExpanded(val);
    onToggleExpand?.(val);
  };

  // Fallback if product has no images
  const displayImages: GalleryImage[] =
    images.length > 0
      ? images
      : [
          {
            id: 'fallback',
            url: 'https://cdn.shopify.com/s/files/1/0779/4281/6822/files/CcDKzkHsIOAbsuUCcDdB94Nw0nMJf5TbOnouWqPYpvQ.jpg?v=1789990654',
            altText: title,
            width: 1000,
            height: 1000,
          },
        ];

  const currentImage = displayImages[selectedIndex] || displayImages[0];
  const hasMoreThanFour = displayImages.length > 4;
  const visibleImages = !isExpanded && hasMoreThanFour
    ? displayImages.slice(0, 4)
    : displayImages;
  const remainingCount = displayImages.length - 3;

  const currentZoomImage = displayImages[zoomIndex] || displayImages[0];

  const handleSelectImage = (idx: number) => {
    setSelectedIndex(idx);
    onSelectImage?.(idx);
  };

  const handlePrev = () => {
    const newIdx = (selectedIndex - 1 + displayImages.length) % displayImages.length;
    handleSelectImage(newIdx);
  };

  const handleNext = () => {
    const newIdx = (selectedIndex + 1) % displayImages.length;
    handleSelectImage(newIdx);
  };

  // Touch swipe support for mobile full-width image
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const isSwipedRef = useRef(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    isSwipedRef.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 35) {
      isSwipedRef.current = true;
      if (diff > 35) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const handleMainImageClick = () => {
    if (!isSwipedRef.current) {
      setZoomIndex(selectedIndex);
      setIsZoomOpen(true);
    }
  };

  // Auto-scroll active thumbnail into view on mobile
  const thumbnailRefs = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    if (thumbnailRefs.current[selectedIndex]) {
      thumbnailRefs.current[selectedIndex]?.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [selectedIndex]);

  const nextZoom = () => {
    setZoomIndex((prev) => (prev + 1) % displayImages.length);
  };

  const prevZoom = () => {
    setZoomIndex((prev) => (prev - 1 + displayImages.length) % displayImages.length);
  };

  return (
    <div className="w-full">
      {/* 1. MOBILE VIEW: Full-Width Main Image + Mini Thumbnail Slider Row */}
      <div className="block lg:hidden -mx-4 sm:-mx-6 mb-6 select-none">
        {/* Full-Width Main Image Container (Edge-to-Edge 100vw flush) */}
        <div
          className="relative w-full aspect-square bg-[#F5F2ED] overflow-hidden group touch-pan-y cursor-pointer"
          onClick={handleMainImageClick}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <Image
            data={{
              id: currentImage.id,
              url: currentImage.url,
              altText: currentImage.altText || `${title} foto ${selectedIndex + 1}`,
              width: 1000,
              height: 1000,
            }}
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out"
          />

          {/* Top Left: Archive Index Pill */}
          <div className="absolute top-4 left-4 z-10">
            <span className="text-[10px] font-mono tracking-widest text-[#E5BA82] bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-none uppercase font-medium">
              N° {String(selectedIndex + 1).padStart(2, '0')} / {String(displayImages.length).padStart(2, '0')}
            </span>
          </div>

          {/* Top Right: Tap to Zoom Button */}
          <div className="absolute top-4 right-4 z-10">
            <button
              type="button"
              onClick={() => {
                setZoomIndex(selectedIndex);
                setIsZoomOpen(true);
              }}
              className="p-2.5 rounded-none bg-black/60 text-white backdrop-blur-md hover:bg-black/80 active:scale-95 transition-all cursor-pointer shadow-sm"
              aria-label="Perbesar foto produk"
            >
              <ZoomIn className="w-4 h-4 text-[#E5BA82]" />
            </button>
          </div>

          {/* Side Chevrons (Only if multiple images) */}
          {displayImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-black/40 text-white backdrop-blur-md hover:bg-black/70 active:scale-90 transition-all cursor-pointer z-10"
                aria-label="Foto sebelumnya"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-black/40 text-white backdrop-blur-md hover:bg-black/70 active:scale-90 transition-all cursor-pointer z-10"
                aria-label="Foto berikutnya"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        {/* Mini Thumbnail Slider Strip Below Main Image */}
        {displayImages.length > 1 && (
          <div className="mt-3 px-4 sm:px-6">
            <div className="flex items-center gap-2.5 overflow-x-auto scrollbar-none snap-x snap-mandatory touch-pan-x py-1">
              {displayImages.map((img, idx) => {
                const isActive = selectedIndex === idx;

                return (
                  <button
                    key={img.id || idx}
                    ref={(el) => (thumbnailRefs.current[idx] = el)}
                    type="button"
                    onClick={() => handleSelectImage(idx)}
                    className={`relative shrink-0 w-16 h-16 sm:w-18 sm:h-18 aspect-square rounded-none overflow-hidden snap-start transition-all duration-200 cursor-pointer select-none ${
                      isActive
                        ? 'ring-2 ring-[#C29B4A] ring-offset-2 ring-offset-[#FAF8F5] opacity-100'
                        : 'opacity-50 hover:opacity-100 border border-[#E8E2D8] bg-[#F5F2ED]'
                    }`}
                    aria-label={`Pilih foto ${idx + 1} dari ${displayImages.length}`}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    <Image
                      data={{
                        id: img.id,
                        url: img.url,
                        altText: img.altText || `${title} thumbnail ${idx + 1}`,
                        width: 160,
                        height: 160,
                      }}
                      sizes="80px"
                      loading="lazy"
                      className="w-full h-full object-cover object-center pointer-events-none"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 2. DESKTOP VIEW: 2-Column Direct Grid Layout (1:1 Aspect Ratio per Image) */}
      <div className="hidden lg:block w-full">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-5">
          {visibleImages.map((img, idx) => {
            const isFourthWithOverlay = !isExpanded && hasMoreThanFour && idx === 3;

            return (
              <div
                key={img.id || idx}
                onClick={() => {
                  if (isFourthWithOverlay) {
                    handleToggleExpand(true);
                    handleSelectImage(3);
                  } else {
                    handleSelectImage(idx);
                    setZoomIndex(idx);
                    setIsZoomOpen(true);
                  }
                }}
                className="group relative aspect-square w-full rounded-none overflow-hidden bg-[#FAFAFA] border border-neutral-200/70 shadow-xs cursor-pointer select-none transition-all duration-300 hover:shadow-md hover:border-neutral-300"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    if (isFourthWithOverlay) {
                      handleToggleExpand(true);
                    } else {
                      handleSelectImage(idx);
                      setZoomIndex(idx);
                      setIsZoomOpen(true);
                    }
                  }
                }}
                aria-label={
                  isFourthWithOverlay
                    ? `Lihat semua ${displayImages.length} foto produk`
                    : `Buka foto produk ke-${idx + 1}`
                }
              >
                {/* Product Photo - 1:1 Crop */}
                <Image
                  data={{
                    id: img.id,
                    url: img.url,
                    altText: img.altText || `${title} foto ${idx + 1}`,
                    width: 800,
                    height: 800,
                  }}
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  loading={idx < 4 ? 'eager' : 'lazy'}
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Discrete Zoom Hint Badge (on regular images when hovered) */}
                {!isFourthWithOverlay && (
                  <div className="absolute top-3 right-3 p-2 rounded-none bg-white/90 text-neutral-800 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-sm pointer-events-none">
                    <ZoomIn className="w-3.5 h-3.5 text-accent-cognac" />
                  </div>
                )}

                {/* 4th Image Frosted Glass Overlay (Middle Center Load More) */}
                {isFourthWithOverlay && (
                  <div className="absolute inset-0 bg-[#0E0C0A]/60 backdrop-blur-md flex flex-col items-center justify-center p-3 text-center transition-all duration-300 group-hover:bg-[#0E0C0A]/75">
                    <span className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#E5BA82] font-normal leading-none tracking-tight group-hover:scale-105 transition-transform duration-300">
                      +{remainingCount}
                    </span>
                    <span className="text-[10px] sm:text-xs font-mono tracking-[0.22em] uppercase text-white font-semibold mt-2.5">
                      Lihat Semua
                    </span>
                    <span className="text-[9px] text-neutral-300 font-light mt-1 tracking-wider uppercase hidden sm:block">
                      Atelier Gallery
                    </span>
                  </div>
                )}
              </div>
            );
          })}

          {/* Collapse Gallery Button when Expanded - Pure Flat Minimalist */}
          {isExpanded && hasMoreThanFour && (
            <div className="col-span-2 pt-4 pb-2 flex justify-center animate-in fade-in duration-300">
              <button
                type="button"
                onClick={() => handleToggleExpand(false)}
                className="inline-flex items-center gap-2 py-2 text-[11px] font-mono uppercase tracking-[0.25em] text-[#8C867E] hover:text-[#8F4820] transition-all duration-300 cursor-pointer select-none group"
              >
                <span className="group-hover:tracking-[0.28em] transition-all duration-300">
                  Ringkas Galeri
                </span>
                <ChevronUp className="w-3.5 h-3.5 text-[#C29B4A] group-hover:-translate-y-0.5 transition-transform duration-200" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* High-Resolution Zoom Lightbox Modal */}
      <Dialog open={isZoomOpen} onOpenChange={setIsZoomOpen}>
        <DialogPortal>
          <DialogOverlay className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
            <div className="relative max-w-4xl w-full max-h-[92vh] flex flex-col items-center justify-center">
              {/* Close Button */}
              <DialogClose asChild>
                <button
                  type="button"
                  className="absolute -top-12 right-0 p-2 text-white hover:text-accent-cognac transition-colors cursor-pointer"
                  aria-label="Tutup zoom foto"
                >
                  <X className="w-6 h-6" />
                </button>
              </DialogClose>

              {/* Previous Photo Button */}
              {displayImages.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    prevZoom();
                  }}
                  className="absolute left-2 sm:-left-14 top-1/2 -translate-y-1/2 p-2.5 rounded-none border border-white/20 bg-black/50 text-white hover:bg-white hover:text-black transition-all cursor-pointer z-10"
                  aria-label="Foto sebelumnya"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              {/* Next Photo Button */}
              {displayImages.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    nextZoom();
                  }}
                  className="absolute right-2 sm:-right-14 top-1/2 -translate-y-1/2 p-2.5 rounded-none border border-white/20 bg-black/50 text-white hover:bg-white hover:text-black transition-all cursor-pointer z-10"
                  aria-label="Foto berikutnya"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}

              {/* Main Lightbox Viewport */}
              <div className="rounded-none overflow-hidden max-h-[82vh] bg-neutral-900 shadow-2xl flex items-center justify-center">
                <Image
                  data={{
                    id: currentZoomImage.id,
                    url: currentZoomImage.url,
                    altText: currentZoomImage.altText || `${title} zoomed`,
                    width: 1600,
                    height: 1600,
                  }}
                  sizes="100vw"
                  className="max-h-[82vh] w-auto object-contain"
                />
              </div>

              {/* Lightbox Caption & Counter */}
              <div className="mt-3 text-center text-xs text-neutral-300 font-light flex items-center gap-2">
                <span>Tekstur Asli 100% Kulit Sapi Reven Leather</span>
                <span className="text-white/30">•</span>
                <span className="font-mono text-[#E5BA82]">
                  {zoomIndex + 1} / {displayImages.length}
                </span>
              </div>
            </div>
          </DialogOverlay>
        </DialogPortal>
      </Dialog>
    </div>
  );
}
