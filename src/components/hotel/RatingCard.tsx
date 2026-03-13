"use client";

import { ThumbsUp } from "@phosphor-icons/react";
import { RatingBadge, RatingBar, Badge } from "./ui";
import type { RatingCategory } from "@/types/hotelDetail";

interface RatingCardProps {
  rating: number;
  ratingLabel: string;
  reviewCount: number;
  ratingCategories: RatingCategory[];
}

export function RatingCard({
  rating,
  ratingLabel,
  reviewCount,
  ratingCategories,
}: RatingCardProps) {
  return (
    <aside
      className="rounded-xl border border-gray-200 bg-white p-4"
      aria-label="Hotel rating summary"
    >
      <div className="flex items-center gap-3">
        <RatingBadge rating={rating} />
        <div>
          <p className="font-semibold text-gray-900">{ratingLabel}</p>
          <a
            href="#reviews"
            className="text-sm text-[#1e5631] transition-colors hover:underline focus:outline-none focus:underline"
          >
            Based on {reviewCount.toLocaleString()} reviews
          </a>
        </div>
      </div>

      {/* Rating Breakdown */}
      <div className="mt-4 space-y-2">
        {ratingCategories.map((category) => (
          <RatingBar
            key={category.name}
            label={category.name}
            score={category.score}
            labelWidth="w-20"
          />
        ))}
      </div>

      {/* Tags */}
      <div className="mt-4 border-t border-gray-100 pt-4">
        <Badge
          variant="success"
          icon={<ThumbsUp className="size-3" weight="fill" />}
          className="text-[10px]"
        >
          Highly recommended
        </Badge>
      </div>
    </aside>
  );
}
