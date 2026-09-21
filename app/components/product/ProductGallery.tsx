import React, {useState} from 'react';
import {Image} from '@shopify/hydrogen';
import {ZoomIn, ChevronLeft, ChevronRight, X} from 'lucide-react';
import {Dialog, DialogPortal, DialogOverlay, DialogClose} from '~/components/ui/Dialog';

export interface GalleryImage {
  id?: string | null;
  url: string;
  altText?: string | null;
  width?: number | null;
  height?: number | null;
}

interface ProductGalleryProps {
  images: GalleryImage[];
  title: string;
  activeImageIndex: number;
  onSelectImage: (index: number) => void;
}

export function ProductGallery({
  images,
  title,
  activeImageIndex,
  onSelectImage,
}: ProductGalleryProps) {
  const [isZoomOpen, setIsZoomOpen] = useState(false);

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

  const currentImage = displayImages[activeImageIndex] || displayImages[0];

  const nextImage = () => {
    onSelectImage((activeImageIndex + 1) % displayImages.length);
  };

  const prevImage = () => {
    onSelectImage(
      (activeImageIndex - 1 + displayImages.length) % displayImages.length,
    );
  };

  return (
    <div className="w-full flex flex-col md:flex-row gap-4 lg:gap-6">
      {/* 1. Desktop Left Vertical Thumbnail Strip - Clean 1:1 Thumbnails Without Heavy Borders */}
      <div className="hidden md:flex flex-col gap-2.5 shrink-0 order-2 md:order-1">
        {displayImages.map((img, idx) => (
          <button
            key={img.id || idx}
            type="button"
            onClick={() => onSelectImage(idx)}
            className={`relative w-16 h-16 rounded-xl overflow-hidden transition-all duration-200 cursor-pointer bg-[#FAFAFA] border border-neutral-200/70 ${
              activeImageIndex === idx
                ? 'ring-2 ring-accent-cognac shadow-sm'
                : 'opacity-70 hover:opacity-100'
            }`}
          >
            <Image
              data={{
                id: img.id,
                url: img.url,
                altText: img.altText || `${title} thumbnail ${idx + 1}`,
                width: 120,
                height: 120,
              }}
              sizes="80px"
              className="w-full h-full object-cover object-center"
            />
          </button>
        ))}
      </div>

      {/* 2. Main Viewport - 1:1 Aspect Ratio, Clean No Border */}
      <div className="relative flex-1 rounded-2xl sm:rounded-3xl overflow-hidden bg-[#FAFAFA] border border-neutral-200/60 group aspect-square order-1 md:order-2 shadow-xs">
        <Image
          data={{
            id: currentImage.id,
            url: currentImage.url,
            altText: currentImage.altText || `${title} view`,
            width: currentImage.width || 1000,
            height: currentImage.height || 1000,
          }}
          sizes="(min-width: 1024px) 50vw, 100vw"
          loading="eager"
          className="w-full h-full object-cover object-center transition-all duration-300"
        />

        {/* Zoom Lightbox Trigger Button */}
        <button
          type="button"
          onClick={() => setIsZoomOpen(true)}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-white/90 text-text-primary backdrop-blur-sm shadow-md hover:bg-white transition-all opacity-80 group-hover:opacity-100 cursor-pointer"
          aria-label="Perbesar detail tekstur kulit"
        >
          <ZoomIn className="w-4 h-4 text-accent-cognac" />
        </button>

        {/* Mobile Navigation Arrows */}
        {displayImages.length > 1 && (
          <div className="md:hidden">
            <button
              type="button"
              onClick={prevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 text-text-primary backdrop-blur-xs shadow-sm hover:bg-white"
              aria-label="Foto sebelumnya"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 text-text-primary backdrop-blur-xs shadow-sm hover:bg-white"
              aria-label="Foto berikutnya"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Mobile Position Indicators */}
            <div className="absolute bottom-4 inset-x-0 flex items-center justify-center gap-1.5 pointer-events-none">
              {displayImages.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    activeImageIndex === idx
                      ? 'w-6 bg-accent-cognac'
                      : 'w-1.5 bg-black/30'
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 3. High-Resolution Zoom Lightbox Modal */}
      <Dialog open={isZoomOpen} onOpenChange={setIsZoomOpen}>
        <DialogPortal>
          <DialogOverlay className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
            <div className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center justify-center">
              <DialogClose asChild>
                <button
                  type="button"
                  className="absolute -top-12 right-0 p-2 text-white hover:text-accent-cognac transition-colors cursor-pointer"
                  aria-label="Tutup zoom foto"
                >
                  <X className="w-6 h-6" />
                </button>
              </DialogClose>

              <div className="rounded-2xl overflow-hidden max-h-[85vh] bg-neutral-900 shadow-2xl flex items-center justify-center">
                <Image
                  data={{
                    id: currentImage.id,
                    url: currentImage.url,
                    altText: currentImage.altText || `${title} zoomed`,
                    width: 1400,
                    height: 1400,
                  }}
                  sizes="100vw"
                  className="max-h-[85vh] w-auto object-contain"
                />
              </div>

              <div className="mt-3 text-center text-xs text-neutral-400 font-light">
                Tekstur Asli 100% Kulit Sapi Reven Leather ({activeImageIndex + 1} dari {displayImages.length})
              </div>
            </div>
          </DialogOverlay>
        </DialogPortal>
      </Dialog>
    </div>
  );
}
