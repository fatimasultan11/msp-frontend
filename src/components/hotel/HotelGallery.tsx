"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { CaretLeft, CaretRight, X, Plus } from "@phosphor-icons/react";
import type { HotelImage } from "@/types/hotelDetail";
import { cn } from "@/lib/utils";

interface HotelGalleryProps {
  images: HotelImage[];
  hotelName: string;
}

const THUMBNAILS_COUNT = 6;

export function HotelGallery({ images, hotelName }: HotelGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const lightboxRef = useRef<HTMLDivElement>(null);

  const mainImage = images[0];
  const thumbnails = images.slice(1, THUMBNAILS_COUNT + 1);
  const remainingCount = Math.max(0, images.length - THUMBNAILS_COUNT - 1);

  const openLightbox = useCallback((index: number) => {
    setSelectedIndex(index);
    setIsLightboxOpen(true);
  }, []);

  const closeLightbox = useCallback(() => {
    setIsLightboxOpen(false);
  }, []);

  const goToPrevious = useCallback(() => {
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  const goToNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (isLightboxOpen) {
      document.body.style.overflow = "hidden";
      lightboxRef.current?.focus();
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isLightboxOpen]);

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      switch (e.key) {
        case "Escape":
          closeLightbox();
          break;
        case "ArrowLeft":
          goToPrevious();
          break;
        case "ArrowRight":
          goToNext();
          break;
      }
    },
    [closeLightbox, goToPrevious, goToNext]
  );

  return (
    <>
      {/* Gallery Grid */}
      <section
        className="mx-auto max-w-7xl px-4 py-4 sm:px-6"
        aria-label={`${hotelName} photo gallery`}
      >
        <div className="flex gap-2">
          {/* Main Image */}
          <button
            type="button"
            onClick={() => openLightbox(0)}
            className="relative h-[280px] flex-1 overflow-hidden rounded-l-xl focus:outline-none focus:ring-2 focus:ring-[#1e5631] focus:ring-offset-2 sm:h-[380px]"
            aria-label={`View ${mainImage?.alt || "main hotel image"} in fullscreen`}
          >
            {mainImage && (
              <Image
                src={mainImage.url}
                alt={mainImage.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
                className="object-cover transition-transform duration-300 hover:scale-105"
              />
            )}
          </button>

          {/* Thumbnails Grid */}
          <div
            className="hidden grid-cols-3 grid-rows-2 gap-2 sm:grid"
            role="list"
            aria-label="Gallery thumbnails"
          >
            {thumbnails.map((image, index) => {
              const isLast = index === thumbnails.length - 1;
              const actualIndex = index + 1;

              return (
                <button
                  key={image.id}
                  type="button"
                  onClick={() => openLightbox(actualIndex)}
                  className={cn(
                    "relative h-[186px] w-[150px] overflow-hidden focus:outline-none focus:ring-2 focus:ring-[#1e5631] focus:ring-offset-2",
                    isLast && "rounded-tr-xl rounded-br-xl"
                  )}
                  role="listitem"
                  aria-label={`View ${image.alt}`}
                >
                  <Image
                    src={image.url}
                    alt={image.alt}
                    fill
                    sizes="150px"
                    className="object-cover transition-transform duration-300 hover:scale-105"
                  />
                  {/* Remaining count overlay */}
                  {isLast && remainingCount > 0 && (
                    <div
                      className="absolute inset-0 flex items-center justify-center bg-black/50"
                      aria-hidden="true"
                    >
                      <span className="flex items-center gap-1 text-lg font-semibold text-white">
                        <Plus className="size-5" weight="bold" />
                        {remainingCount}
                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div
          ref={lightboxRef}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95"
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery lightbox"
          onKeyDown={handleKeyDown}
          tabIndex={0}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2.5 text-white transition-colors hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Close gallery"
          >
            <X className="size-6" aria-hidden="true" />
          </button>

          {/* Navigation: Previous */}
          <button
            type="button"
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Previous image"
          >
            <CaretLeft className="size-6" aria-hidden="true" />
          </button>

          {/* Main Image */}
          <figure className="relative h-[80vh] w-[90vw] max-w-5xl">
            <Image
              src={images[selectedIndex].url}
              alt={images[selectedIndex].alt}
              fill
              sizes="90vw"
              priority
              className="object-contain"
            />
            <figcaption className="sr-only">
              {images[selectedIndex].alt}
            </figcaption>
          </figure>

          {/* Navigation: Next */}
          <button
            type="button"
            onClick={goToNext}
            className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Next image"
          >
            <CaretRight className="size-6" aria-hidden="true" />
          </button>

          {/* Image Counter */}
          <div
            className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-2 text-sm text-white"
            aria-live="polite"
          >
            {selectedIndex + 1} / {images.length}
          </div>

          {/* Thumbnails Strip */}
          <nav
            className="absolute bottom-16 left-1/2 flex -translate-x-1/2 gap-2"
            aria-label="Gallery navigation"
          >
            {images.slice(0, 8).map((image, index) => (
              <button
                key={image.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                className={cn(
                  "relative size-14 overflow-hidden rounded-lg transition-opacity focus:outline-none focus:ring-2 focus:ring-white",
                  selectedIndex === index
                    ? "ring-2 ring-white"
                    : "opacity-60 hover:opacity-100"
                )}
                aria-label={`Go to image ${index + 1}`}
                aria-current={selectedIndex === index ? "true" : undefined}
              >
                <Image
                  src={image.url}
                  alt=""
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </button>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
