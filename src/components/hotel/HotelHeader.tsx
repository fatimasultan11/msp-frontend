"use client";

import { Star } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

interface HotelHeaderProps {
  name: string;
  rating: number;
  ratingLabel: string;
  reviewCount: number;
  price: number;
  originalPrice?: number;
  starRating: number;
}

export function HotelHeader({
  name,
  rating,
  ratingLabel,
  reviewCount,
  price,
  originalPrice,
  starRating,
}: HotelHeaderProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-gray-200 pb-4 sm:flex-row sm:items-start sm:justify-between">
      {/* Left: Hotel Info */}
      <div className="space-y-2">
        {/* Star Rating */}
        <div className="flex items-center gap-1">
          {Array.from({ length: starRating }).map((_, i) => (
            <Star
              key={i}
              className="size-4 text-[#c9a86c]"
              weight="fill"
              aria-hidden="true"
            />
          ))}
          <span className="sr-only">{starRating} star hotel</span>
        </div>

        {/* Hotel Name */}
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">{name}</h1>
      </div>

      {/* Right: Price & CTA */}
      <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:gap-2">
        <div className="text-right">
          <div className="flex items-baseline gap-1">
            <span className="text-sm text-gray-500">from</span>
            <span className="text-2xl font-bold text-gray-900">
              SAR {price.toLocaleString()}
            </span>
          </div>
          {originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              SAR {originalPrice.toLocaleString()}
            </span>
          )}
        </div>
        <button
          type="button"
          className="rounded-lg bg-[#c9a86c] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#c9a86c]/90 focus:outline-none focus:ring-2 focus:ring-[#c9a86c] focus:ring-offset-2"
        >
          View Pricing
        </button>
      </div>
    </div>
  );
}
