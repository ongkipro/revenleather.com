import React, {useState, useEffect, useRef} from 'react';
import {ZoomIn, ChevronLeft, ChevronRight, ChevronUp, X} from 'lucide-react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import {Dialog, DialogPortal, DialogOverlay, DialogClose, useReturnFocus} from '~/components/ui/Dialog';
import {getOptimizedShopifyImage, getShopifySrcSet} from '~/lib/images';
import {ColorNotPictured} from '~/components/product/LeatherSwatch';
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
  /** Name of the chosen colour when these photos show other colours only. */
  colorNotPictured?: string;
}

export function ProductGallery({
  images,
  title,
  activeImageIndex = 0,
  onSelectImage,
  isExpanded: controlledExpanded,
  onToggleExpand,
  colorNotPictured,
}: ProductGalleryProps) {
  const ui = useUi();
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [zoomIndex, setZoomIndex] = useState(activeImageIndex);
  const [localExpanded, setLocalExpanded] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(activeImageIndex);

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
  const visibleImages =
    !isExpanded && hasMoreThanFour ? displayImages.slice(0, 4) : displayImages;
  const remainingCount = displayImages.length - 3;

  const currentZoomImage = displayImages[zoomIndex] || displayImages[0];

  const handleSelectImage = (idx: number) => {
    setSelectedIndex(idx);
    onSelectImage?.(idx);
  };

  const returnFocus = useReturnFocus();
  const openZoomAt = (idx: number) => {
    setZoomIndex(idx);
    setIsZoomOpen(true);
  };

  const handlePrev = () => {
    const newIdx =
      (selectedIndex - 1 + displayImages.length) % displayImages.length;
    handleSelectImage(newIdx);
  };

  const handleNext = () => {
    const newIdx = (selectedIndex + 1) % displayImages.length;
    handleSelectImage(newIdx);
  };

  // Touch swipe + tap-to-zoom support for mobile main slide
  const touchStartX = useRef<number | null>(null);
  const touchCurrentX = useRef<number | null>(null);
  const didSwipe = useRef(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchCurrentX.current = e.targetTouches[0].clientX;
    didSwipe.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchCurrentX.current = e.targetTouches[0].clientX;
    if (
      touchStartX.current !== null &&
      Math.abs(touchStartX.current - touchCurrentX.current) > 10
    ) {
      didSwipe.current = true;
    }
  };

  const handleTouchEnd = () => {
    if (touchStartX.current !== null && touchCurrentX.current !== null) {
      const diff = touchStartX.current - touchCurrentX.current;
      if (Math.abs(diff) > 35) {
        if (diff > 35) {
          handleNext();
        } else {
          handlePrev();
        }
      }
    }
    touchStartX.current = null;
    touchCurrentX.current = null;
  };

  const thumbnailRefs = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    const thumb = thumbnailRefs.current[selectedIndex];
    const strip = thumb?.parentElement;
    if (!thumb || !strip) return;
    // Centre the thumbnail by moving the strip only: scrollIntoView would move the page too.
    const t = thumb.getBoundingClientRect();
    const s = strip.getBoundingClientRect();
    strip.scrollBy({left: t.left + t.width / 2 - (s.left + s.width / 2), behavior: 'smooth'});
  }, [selectedIndex]);

  const nextZoom = () => {
    setZoomIndex((prev) => (prev + 1) % displayImages.length);
  };

  const prevZoom = () => {
    setZoomIndex(
      (prev) => (prev - 1 + displayImages.length) % displayImages.length,
    );
  };

  return (
    <div className="w-full">
      {/* 1. MOBILE VIEW: Full-Width Main Image (Swipe + Tap-to-Zoom) + Thumbnail Strip */}
      <div className="block lg:hidden -mx-4 sm:-mx-6 mb-5 select-none">
        <div
          className="relative w-full aspect-square bg-[#F5F2ED] overflow-hidden group touch-pan-y cursor-zoom-in"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onClick={() => {
            if (!didSwipe.current) {
              openZoomAt(selectedIndex);
            }
            didSwipe.current = false;
          }}
        >
          <img
            src={getOptimizedShopifyImage(currentImage.url, 720)}
            srcSet={getShopifySrcSet(currentImage.url, [360, 540, 720, 960])}
            sizes="(min-width: 1024px) 30vw, 100vw"
            alt={currentImage.altText || `${title} photo ${selectedIndex + 1}`}
            width={720}
            height={720}
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            className="w-full h-full object-cover object-center pointer-events-none select-none"
          />

          {colorNotPictured && <ColorNotPictured title={colorNotPictured} />}

          {/* Discreet Corner Zoom Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openZoomAt(selectedIndex);
            }}
            className="absolute bottom-3 right-3 rtl:right-auto rtl:left-3 w-10 h-10 bg-[#120F0D]/85 text-white hover:bg-[#120F0D] transition-colors flex items-center justify-center z-10 cursor-pointer"
            aria-label={fill(ui.viewPhoto, {n: String(selectedIndex + 1)})}
          >
            <ZoomIn className="w-4 h-4 stroke-[1.75]" />
          </button>

          {displayImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center text-white/75 hover:text-white transition-opacity cursor-pointer z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] bg-transparent border-0 outline-none focus-visible:ring-1 focus-visible:ring-accent-cognac"
                aria-label={ui.prevPhoto}
              >
                <ChevronLeft className="w-6 h-6 stroke-[1.75]" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center text-white/75 hover:text-white transition-opacity cursor-pointer z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] bg-transparent border-0 outline-none focus-visible:ring-1 focus-visible:ring-accent-cognac"
                aria-label={ui.nextPhoto}
              >
                <ChevronRight className="w-6 h-6 stroke-[1.75]" />
              </button>
            </>
          )}
        </div>

        {displayImages.length > 1 && (
          <div className="mt-3 px-4 sm:px-6">
            <div className="flex items-center gap-2.5 overflow-x-auto scrollbar-none snap-x snap-mandatory touch-pan-x py-1">
              {displayImages.map((img, idx) => {
                const isActive = selectedIndex === idx;

                return (
                  <button
                    key={img.id || idx}
                    ref={(el) => {
                      thumbnailRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => handleSelectImage(idx)}
                    className="flex flex-col items-center shrink-0 cursor-pointer select-none bg-transparent border-0 p-0 outline-none focus-visible:ring-1 focus-visible:ring-accent-cognac group snap-start"
                    aria-label={fill(ui.selectPhoto, {
                      n: String(idx + 1),
                      total: String(displayImages.length),
                    })}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    <div
                      className={`w-14 h-14 sm:w-16 sm:h-16 aspect-square overflow-hidden transition-opacity duration-200 ${
                        isActive ? 'opacity-100' : 'opacity-45 hover:opacity-80'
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

                    <div
                      className={`w-full h-[2px] mt-1.5 transition-colors duration-200 ${
                        isActive ? 'bg-[#8F4820]' : 'bg-transparent'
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
            const isFourthWithOverlay =
              !isExpanded && hasMoreThanFour && idx === 3;

            return (
              <div
                key={img.id || idx}
                role="button"
                onClick={() => {
                  if (isFourthWithOverlay) {
                    handleToggleExpand(true);
                    handleSelectImage(3);
                  } else {
                    handleSelectImage(idx);
                    openZoomAt(idx);
                  }
                }}
                className="group relative aspect-square w-full rounded-none overflow-hidden bg-[#F5F2ED] border border-border-subtle cursor-pointer select-none transition-colors duration-200 hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cognac"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (isFourthWithOverlay) {
                      handleToggleExpand(true);
                    } else {
                      handleSelectImage(idx);
                      openZoomAt(idx);
                    }
                  }
                }}
                aria-label={
                  isFourthWithOverlay
                    ? fill(ui.viewAllPhotos, {
                        total: String(displayImages.length),
                      })
                    : fill(ui.viewPhoto, {n: String(idx + 1)})
                }
              >
                <img
                  src={getOptimizedShopifyImage(img.url, 720)}
                  srcSet={getShopifySrcSet(img.url, [360, 540, 720, 960])}
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  alt={img.altText || `${title} photograph ${idx + 1}`}
                  width={720}
                  height={720}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                  decoding="async"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300 ease-out"
                />

                {idx === 0 && colorNotPictured && <ColorNotPictured title={colorNotPictured} />}

                {!isFourthWithOverlay && (
                  <div className="absolute top-3 right-3 rtl:right-auto rtl:left-3 p-2 rounded-none bg-canvas text-text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200 border border-border-subtle pointer-events-none">
                    <ZoomIn className="w-3.5 h-3.5 text-accent-cognac" />
                  </div>
                )}

                {isFourthWithOverlay && (
                  <div className="absolute inset-0 bg-[#120F0D]/80 flex flex-col items-center justify-center p-3 text-center transition-colors duration-200 group-hover:bg-[#120F0D]/90">
                    <span className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#E5BA82] font-normal leading-none tracking-[-0.015em] group-hover:scale-105 transition-transform duration-300">
                      +{remainingCount}
                    </span>
                    <span className="text-xs font-sans font-medium tracking-[0.16em] uppercase text-white mt-2.5">
                      {ui.viewAll}
                    </span>
                    <span className="text-xs font-sans text-neutral-300 mt-1 tracking-wider uppercase hidden sm:block">
                      {ui.gallery}
                    </span>
                  </div>
                )}
              </div>
            );
          })}

          {isExpanded && hasMoreThanFour && (
            <div className="col-span-2 pt-4 pb-2 flex justify-center">
              <button
                type="button"
                onClick={() => handleToggleExpand(false)}
                className="inline-flex items-center gap-2 min-h-11 px-4 text-xs font-sans font-medium uppercase tracking-[0.16em] text-text-muted hover:text-accent-cognac transition-colors duration-200 cursor-pointer select-none group"
              >
                <span>{ui.collapseGallery}</span>
                <ChevronUp className="w-4 h-4 text-accent-cognac group-hover:-translate-y-0.5 transition-transform duration-200" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* High-Resolution Zoom Lightbox Modal */}
      <Dialog open={isZoomOpen} onOpenChange={setIsZoomOpen}>
        <DialogPortal>
          <DialogOverlay className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
            <DialogPrimitive.Content
              aria-describedby={undefined}
              {...returnFocus}
              className="relative max-w-4xl w-full max-h-[92vh] flex flex-col items-center justify-center outline-none"
            >
              <DialogPrimitive.Title className="sr-only">
                {ui.gallery}
              </DialogPrimitive.Title>

              <DialogClose asChild>
                <button
                  type="button"
                  className="absolute -top-12 right-0 rtl:right-auto rtl:left-0 w-11 h-11 flex items-center justify-center text-white hover:text-[#E5BA82] transition-colors cursor-pointer"
                  aria-label={ui.closeZoom}
                >
                  <X className="w-6 h-6" />
                </button>
              </DialogClose>

              {displayImages.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    prevZoom();
                  }}
                  className="absolute left-2 sm:-left-14 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-none border border-white/25 bg-black/75 text-white hover:bg-white hover:text-black transition-colors cursor-pointer z-10"
                  aria-label={ui.prevPhoto}
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              {displayImages.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    nextZoom();
                  }}
                  className="absolute right-2 sm:-right-14 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-none border border-white/25 bg-black/75 text-white hover:bg-white hover:text-black transition-colors cursor-pointer z-10"
                  aria-label={ui.nextPhoto}
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}

              <div className="rounded-none overflow-auto touch-pinch-zoom max-h-[82vh] w-full bg-neutral-950 flex items-center justify-center">
                <img
                  src={getOptimizedShopifyImage(currentZoomImage.url, 1400)}
                  alt={currentZoomImage.altText || `${title} zoomed`}
                  width={1400}
                  height={1400}
                  className="max-h-[82vh] w-auto object-contain"
                />
              </div>

              <div className="mt-3 text-center text-xs font-sans text-neutral-300 flex items-center gap-2">
                <span>
                  {colorNotPictured
                    ? `${colorNotPictured.split(' / ')[0]}: ${ui.colorNotPictured}`
                    : ui.textureCaption}
                </span>
                <span className="text-white/30">•</span>
                <span className="font-mono tabular-nums text-[#E5BA82]">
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
