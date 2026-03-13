"use client";

import { cn } from "@/lib/utils";

interface RatingBadgeProps {
  rating: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

function getRatingColor(rating: number): string {
  if (rating >= 8) return "bg-[#1e5631]";
  if (rating >= 7) return "bg-[#c9a86c]";
  return "bg-gray-500";
}

const SIZE_CLASSES = {
  sm: "size-10 text-base",
  md: "size-12 text-lg",
  lg: "size-16 text-2xl",
} as const;

export function RatingBadge({ rating, size = "md", className }: RatingBadgeProps) {
  return (
    <span
      className={cn(
        "flex items-center justify-center rounded-lg font-bold text-white",
        getRatingColor(rating),
        SIZE_CLASSES[size],
        className
      )}
      role="img"
      aria-label={`Rating: ${rating} out of 10`}
    >
      {rating}
    </span>
  );
}
