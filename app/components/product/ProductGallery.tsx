import React, {useState, useEffect, useRef} from 'react';
import {ZoomIn, ChevronLeft, ChevronRight, ChevronUp, X} from 'lucide-react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import {Dialog, DialogPortal, DialogOverlay, DialogClose} from '~/components/ui/Dialog';
import {getOptimizedShopifyImage, getShopifySrcSet} from '~/lib/images';
import {useUi} from '~/lib/ui-strings';
import {fill} from '~/lib/translations';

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
  const ui = useUi();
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

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 35) {
      if (diff > 35) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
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
      {/* 1. MOBILE VIEW: Full-Width Main Image (No Badges, No Zoom) + Frameless Thumbnail Slider with Active Underline */}
      <div className="block lg:hidden -mx-4 sm:-mx-6 mb-5 select-none">
        {/* Full-Width Main Image Container (Edge-to-Edge 100vw, Touch Swipe Only, No Zoom on Click) */}
        <div
          className="relative w-full aspect-square bg-[#F5F2ED] overflow-hidden group touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <img
            src={getOptimizedShopifyImage(currentImage.url, 720)}
            srcSet={getShopifySrcSet(currentImage.url, [360, 540, 720])}
            sizes="(min-width: 1024px) 30vw, 100vw"
            alt={currentImage.altText || `${title} photo ${selectedIndex + 1}`}
            width={720}
            height={720}
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            className="w-full h-full object-cover object-center pointer-events-none select-none"
          />

          {/* Side Chevrons: Icon only, no frame, no border, subtle opacity */}
          {displayImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                className="absolute left-2 top-1/2 -translate-y-1/2 p-2 text-white/50 hover:text-white/90 active:scale-90 transition-all cursor-pointer z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] bg-transparent border-0 outline-none"
                aria-label={ui.prevPhoto}
              >
                <ChevronLeft className="w-6 h-6 stroke-[1.5]" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-white/50 hover:text-white/90 active:scale-90 transition-all cursor-pointer z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] bg-transparent border-0 outline-none"
                aria-label={ui.nextPhoto}
              >
                <ChevronRight className="w-6 h-6 stroke-[1.5]" />
              </button>
            </>
          )}
        </div>

        {/* Mini Thumbnail Slider Strip Below Main Image: Frameless with Active Underline */}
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
                    className="flex flex-col items-center shrink-0 cursor-pointer select-none bg-transparent border-0 p-0 outline-none group snap-start"
                    aria-label={fill(ui.selectPhoto, {n: String(idx + 1), total: String(displayImages.length)})}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    {/* Frameless Thumbnail Photo */}
                    <div
                      className={`w-14 h-14 sm:w-16 sm:h-16 aspect-square overflow-hidden transition-opacity duration-200 ${
                        isActive ? 'opacity-100' : 'opacity-40 hover:opacity-80'
                      }`}
                    >
                      <img
                        src={getOptimizedShopifyImage(img.url, 160)}
                        alt={img.altText || `${title} thumbnail ${idx + 1}`}
                        width={140}
                        height={140}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center pointer-events-none"
                      />
                    </div>

                    {/* Active Accent Underline (Line bawah tepat untuk active thumbnail) */}
                    <div
                      className={`w-full h-[2px] mt-1.5 transition-all duration-200 ${
                        isActive ? 'bg-[#C29B4A]' : 'bg-transparent'
                      }`}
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
                    ? fill(ui.viewAllPhotos, {total: String(displayImages.length)})
                    : fill(ui.viewPhoto, {n: String(idx + 1)})
                }
              >
                {/* Product Photo - 1:1 Crop */}
                <img
                  src={getOptimizedShopifyImage(img.url, 720)}
                  srcSet={getShopifySrcSet(img.url, [360, 540, 720])}
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  alt={img.altText || `${title} photograph ${idx + 1}`}
                  width={720}
                  height={720}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                  decoding="async"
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
                      {ui.viewAll}
                    </span>
                    <span className="text-[9px] text-neutral-300 font-light mt-1 tracking-wider uppercase hidden sm:block">
                      {ui.gallery}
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
                  {ui.collapseGallery}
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
            <DialogPrimitive.Content
              aria-describedby={undefined}
              className="relative max-w-4xl w-full max-h-[92vh] flex flex-col items-center justify-center outline-none"
            >
              <DialogPrimitive.Title className="sr-only">{ui.gallery}</DialogPrimitive.Title>
              {/* Close Button */}
              <DialogClose asChild>
                <button
                  type="button"
                  className="absolute -top-12 right-0 p-2 text-white hover:text-accent-cognac transition-colors cursor-pointer"
                  aria-label={ui.closeZoom}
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
                  aria-label={ui.prevPhoto}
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
                  aria-label={ui.nextPhoto}
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}

              {/* Main Lightbox Viewport */}
              <div className="rounded-none overflow-hidden max-h-[82vh] bg-neutral-900 shadow-2xl flex items-center justify-center">
                <img
                  src={getOptimizedShopifyImage(currentZoomImage.url, 1400)}
                  alt={currentZoomImage.altText || `${title} zoomed`}
                  width={1400}
                  height={1400}
                  className="max-h-[82vh] w-auto object-contain select-none"
                />
              </div>

              {/* Lightbox Caption & Counter */}
              <div className="mt-3 text-center text-xs text-neutral-300 font-light flex items-center gap-2">
                <span>{ui.textureCaption}</span>
                <span className="text-white/30">•</span>
                <span className="font-mono text-[#E5BA82]">
                  {zoomIndex + 1} / {displayImages.length}
                </span>
              </div>
            </DialogPrimitive.Content>
          </DialogOverlay>
        </DialogPortal>
      </Dialog>
    </div>
  );
}
