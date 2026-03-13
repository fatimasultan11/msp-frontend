"use client";

import { ThumbsUp, Check } from "@phosphor-icons/react";
import { SectionHeader, RatingBadge, RatingBar, Badge } from "./ui";
import type { RatingCategory } from "@/types/hotelDetail";

interface OverviewSectionProps {
  description: string;
  rating: number;
  ratingLabel: string;
  reviewCount: number;
  ratingCategories: RatingCategory[];
}

export function OverviewSection({
  description,
  rating,
  ratingLabel,
  reviewCount,
  ratingCategories,
}: OverviewSectionProps) {
  return (
    <section
      id="overview"
      className="scroll-mt-36 space-y-6"
      aria-labelledby="overview-heading"
    >
      <SectionHeader id="overview-heading" title="Overview" />

      {/* Description */}
      <p className="text-sm leading-relaxed text-gray-600">{description}</p>

      {/* Rating Summary Card */}
      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          {/* Rating Badge & Label */}
          <div className="flex items-center gap-3">
            <RatingBadge rating={rating} />
            <div>
              <p className="font-semibold text-gray-900">{ratingLabel}</p>
              <p className="text-sm text-gray-500">
                Based on {reviewCount.toLocaleString()} reviews
              </p>
            </div>
          </div>

          {/* Rating Categories */}
          <div className="flex-1 space-y-2 sm:max-w-xs">
            {ratingCategories.slice(0, 3).map((category) => (
              <RatingBar
                key={category.name}
                label={category.name}
                score={category.score}
                labelWidth="w-24"
              />
            ))}
          </div>
        </div>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-2 border-t border-gray-100 pt-4">
          <Badge
            variant="success"
            icon={<ThumbsUp className="size-3" weight="fill" />}
          >
            Highly recommended
          </Badge>
          <Badge
            variant="neutral"
            icon={<Check className="size-3" weight="bold" />}
          >
            Great for families
          </Badge>
        </div>
      </div>
    </section>
  );
}
