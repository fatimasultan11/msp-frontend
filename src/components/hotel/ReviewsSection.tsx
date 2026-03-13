"use client";

import Image from "next/image";
import { Star, ThumbsUp, User } from "@phosphor-icons/react";
import { SectionHeader, RatingBadge, RatingBar } from "./ui";
import type { HotelReview, RatingCategory } from "@/types/hotelDetail";

interface ReviewsSectionProps {
  rating: number;
  ratingLabel: string;
  reviewCount: number;
  ratingCategories: RatingCategory[];
  reviews: HotelReview[];
}

function formatDate(dateStr: string): string {
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

interface RatingBreakdownProps {
  rating: number;
  ratingLabel: string;
  reviewCount: number;
  ratingCategories: RatingCategory[];
}

function RatingBreakdown({
  rating,
  ratingLabel,
  reviewCount,
  ratingCategories,
}: RatingBreakdownProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <div className="flex items-center gap-4">
        <RatingBadge rating={rating} size="lg" />
        <div>
          <p className="text-lg font-semibold text-gray-900">{ratingLabel}</p>
          <p className="text-sm text-gray-500">
            {reviewCount.toLocaleString()} reviews
          </p>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        {ratingCategories.map((category) => (
          <RatingBar
            key={category.name}
            label={category.name}
            score={category.score}
            labelWidth="w-24"
            barColor="bg-[#c9a86c]"
          />
        ))}
      </div>
    </div>
  );
}

interface ReviewCardProps {
  review: HotelReview;
}

function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="rounded-xl border border-gray-200 bg-white p-4">
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div className="relative size-10 shrink-0 overflow-hidden rounded-full bg-gray-200">
          {review.avatar ? (
            <Image
              src={review.avatar}
              alt=""
              fill
              sizes="40px"
              className="object-cover"
            />
          ) : (
            <div className="flex size-full items-center justify-center">
              <User className="size-5 text-gray-400" aria-hidden="true" />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          {/* Author & Rating */}
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate font-medium text-gray-900">
                {review.author}
              </p>
              <p className="text-xs text-gray-500">{formatDate(review.date)}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <Star
                className="size-4 text-[#c9a86c]"
                weight="fill"
                aria-hidden="true"
              />
              <span className="text-sm font-semibold text-gray-900">
                {review.rating}
              </span>
            </div>
          </div>

          {/* Review Content */}
          <h3 className="mt-2 font-medium text-gray-900">{review.title}</h3>
          <p className="mt-1 text-sm text-gray-600">{review.content}</p>

          {/* Helpful Button */}
          <button
            type="button"
            className="mt-3 flex items-center gap-1 text-xs text-gray-500 transition-colors hover:text-[#1e5631] focus:outline-none focus:underline"
            aria-label={`Mark review as helpful. Currently ${review.helpful} people found this helpful`}
          >
            <ThumbsUp className="size-4" aria-hidden="true" />
            Helpful ({review.helpful})
          </button>
        </div>
      </div>
    </article>
  );
}

export function ReviewsSection({
  rating,
  ratingLabel,
  reviewCount,
  ratingCategories,
  reviews,
}: ReviewsSectionProps) {
  return (
    <section
      id="reviews"
      className="scroll-mt-36 space-y-4"
      aria-labelledby="reviews-heading"
    >
      <SectionHeader id="reviews-heading" title="Guest Reviews" />

      <div className="grid gap-4 lg:grid-cols-[300px_1fr]">
        {/* Rating Breakdown */}
        <RatingBreakdown
          rating={rating}
          ratingLabel={ratingLabel}
          reviewCount={reviewCount}
          ratingCategories={ratingCategories}
        />

        {/* Reviews List */}
        <div className="space-y-3" role="feed" aria-label="Guest reviews">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}

          <button
            type="button"
            className="w-full rounded-lg border border-gray-200 py-2.5 text-sm font-medium text-[#1e5631] transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#1e5631] focus:ring-offset-2"
          >
            View all {reviewCount.toLocaleString()} reviews
          </button>
        </div>
      </div>
    </section>
  );
}
