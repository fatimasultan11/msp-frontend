"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  SwimmingPool,
  Bathtub,
  CaretLeft,
  CaretRight,
  Check,
} from "@phosphor-icons/react";
import type { Hotel } from "@/types/hotel";
import { cn } from "@/lib/utils";

function generateHotelSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

interface HotelCardProps {
  hotel: Hotel;
  onFavoriteToggle?: (hotelId: string) => void;
}

const RATING_COLORS = {
  excellent: "bg-[#1e5631]",
  good: "bg-[#c9a86c]",
  average: "bg-gray-500",
} as const;

function getRatingColor(rating: number): string {
  if (rating >= 8) return RATING_COLORS.excellent;
  if (rating >= 7) return RATING_COLORS.good;
  return RATING_COLORS.average;
}

function Badge({
  children,
  variant = "promo",
  className,
}: {
  children: React.ReactNode;
  variant?: "promo" | "urgent" | "ad";
  className?: string;
}) {
  const variantStyles = {
    promo: "bg-[#1e5631] text-white",
    urgent: "bg-red-500 text-white",
    ad: "bg-white/90 text-gray-600",
  };

  return (
    <span
      className={cn(
        "rounded px-2 py-0.5 text-xs font-semibold",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

function AmenityTag({
  icon: Icon,
  label,
}: {
  icon: React.ElementType;
  label: string;
}) {
  return (
    <div className="flex items-center gap-1 text-xs text-gray-600">
      <Icon className="size-4" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export function HotelCard({ hotel, onFavoriteToggle }: HotelCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handlePrevImage = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === 0 ? hotel.images.length - 1 : prev - 1
    );
  }, [hotel.images.length]);

  const handleNextImage = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === hotel.images.length - 1 ? 0 : prev + 1
    );
  }, [hotel.images.length]);

  const handleFavoriteClick = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      onFavoriteToggle?.(hotel.id);
    },
    [hotel.id, onFavoriteToggle]
  );

  const currentImage = hotel.images[currentImageIndex] || hotel.image;
  const hasMultipleImages = hotel.images.length > 1;
  const hotelSlug = generateHotelSlug(hotel.name);
  const hotelUrl = `/hotel/${hotelSlug}`;

  return (
    <Link
      href={hotelUrl}
      className="group block"
      aria-labelledby={`hotel-${hotel.id}-name`}
    >
      <article className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-3 transition-shadow hover:shadow-md sm:flex-row">
      {/* Image Section */}
      <div className="relative h-48 w-full shrink-0 overflow-hidden rounded-lg sm:h-[180px] sm:w-[240px]">
        <Image
          src={currentImage}
          alt={`${hotel.name} - Image ${currentImageIndex + 1}`}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, 240px"
          priority={false}
        />

        {/* Favorite Button */}
        <button
          type="button"
          onClick={handleFavoriteClick}
          className="absolute right-2 top-2 rounded-full bg-white/90 p-1.5 transition-colors hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#1e5631] focus:ring-offset-2"
          aria-label={
            hotel.isFavorite
              ? `Remove ${hotel.name} from favorites`
              : `Add ${hotel.name} to favorites`
          }
          aria-pressed={hotel.isFavorite}
        >
          <Heart
            className={cn(
              "size-5 transition-colors",
              hotel.isFavorite ? "text-red-500" : "text-gray-600"
            )}
            weight={hotel.isFavorite ? "fill" : "regular"}
            aria-hidden="true"
          />
        </button>

        {/* Badges */}
        <div className="absolute right-2 top-12 flex flex-col gap-1.5">
          {hotel.promoBadge && <Badge variant="promo">{hotel.promoBadge}</Badge>}
          {hotel.roomsLeft && (
            <Badge variant="urgent">{hotel.roomsLeft} Rooms Left</Badge>
          )}
        </div>

        {/* Image Navigation */}
        {hasMultipleImages && (
          <>
            <button
              type="button"
              onClick={handlePrevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-1.5 opacity-0 transition-opacity hover:bg-white focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-[#1e5631] group-hover:opacity-100"
              aria-label="Previous image"
            >
              <CaretLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-1.5 opacity-0 transition-opacity hover:bg-white focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-[#1e5631] group-hover:opacity-100"
              aria-label="Next image"
            >
              <CaretRight className="size-4" aria-hidden="true" />
            </button>
          </>
        )}

        {/* Ad Label */}
        <Badge variant="ad" className="absolute bottom-2 left-2">
          Ad
        </Badge>
      </div>

      {/* Content Section */}
      <div className="flex flex-1 flex-col justify-between gap-3 py-1">
        <div className="space-y-2">
          {/* Hotel Name & Location */}
          <header>
            <h3
              id={`hotel-${hotel.id}-name`}
              className="line-clamp-1 text-base font-semibold text-gray-900"
            >
              {hotel.name}
            </h3>
            <p className="text-sm text-gray-500">{hotel.neighborhood}</p>
            {hotel.distanceToHaramMeters ? (
              <p className="text-xs text-gray-500">
                {hotel.distanceToHaramMeters}m to Haram
              </p>
            ) : null}
          </header>

          {/* Amenities */}
          {(hotel.hasPool || hotel.hasHotTub) && (
            <div className="flex flex-wrap items-center gap-3" role="list" aria-label="Amenities">
              {hotel.hasPool && <AmenityTag icon={SwimmingPool} label="Pool" />}
              {hotel.hasHotTub && <AmenityTag icon={Bathtub} label="Hot tub" />}
            </div>
          )}

          {/* Description */}
          <div>
            <p className="text-sm font-medium text-gray-900">
              {hotel.description.split(".")[0]}
            </p>
            <p className="mt-0.5 line-clamp-2 text-xs text-gray-500">
              {hotel.description}
            </p>
          </div>

          {/* Refundable */}
          {hotel.isRefundable && (
            <p className="text-xs font-medium text-[#1e5631]">
              Reserve now, pay later
            </p>
          )}
          <div className="flex flex-wrap gap-1">
            {hotel.permitAvailable ? (
              <Badge variant="promo" className="bg-emerald-600">
                Permit Available
              </Badge>
            ) : null}
            {hotel.instantBook ? <Badge variant="promo">Instant Book</Badge> : null}
            {hotel.haramView ? <Badge variant="promo" className="bg-[#c9a86c]">Haram View</Badge> : null}
          </div>
        </div>

        {/* Bottom Section */}
        <footer className="flex flex-wrap items-end justify-between gap-3">
          {/* Rating */}
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "rounded px-2 py-1 text-sm font-bold text-white",
                getRatingColor(hotel.rating)
              )}
              aria-label={`Rating: ${hotel.rating} out of 10`}
            >
              {hotel.rating}
            </span>
            <div>
              <span className="text-sm font-medium text-gray-900">
                {hotel.ratingLabel}
              </span>
              <span className="ml-1 text-xs text-gray-500">
                ({hotel.reviews} reviews)
              </span>
            </div>
          </div>

          {/* Price */}
          <div className="text-right">
            <div className="flex items-baseline justify-end gap-1">
              <span className="text-lg font-bold text-gray-900">
                SAR {hotel.price.toLocaleString()}
              </span>
              <span className="text-sm text-gray-500">/day</span>
            </div>
            {hotel.originalPrice && (
              <span className="text-xs text-gray-400 line-through">
                SAR {hotel.originalPrice.toLocaleString()}
              </span>
            )}
            {hotel.priceLabel && (
              <p className="text-xs text-gray-500">{hotel.priceLabel}</p>
            )}
            <div className="mt-0.5 flex items-center justify-end gap-1 text-xs text-gray-500">
              <Check
                className="size-3 text-[#1e5631]"
                aria-hidden="true"
              />
              <span>Total with taxes and fees</span>
            </div>
          </div>
        </footer>
      </div>
    </article>
    </Link>
  );
}
