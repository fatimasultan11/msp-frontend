"use client";

import { useState, useEffect } from "react";
import { Star } from "@phosphor-icons/react";
import { getReviews } from "@/lib/api/landing-api";
import { cn } from "@/lib/utils";

export function ReviewsSection({ className }: { className?: string }) {
  const [reviews, setReviews] = useState<Awaited<ReturnType<typeof getReviews>> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    getReviews().then(setReviews).finally(() => setIsLoading(false));
  }, []);

  if (isLoading || !reviews?.length) return null;

  return (
    <section className={cn("mx-auto max-w-7xl px-4 py-12 sm:px-6", className)}>
      <h2 className="text-2xl font-semibold text-foreground">Reviews</h2>
      <p className="mt-1 text-muted-foreground">
        What people say about after experiencing Madinah Spaces services
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {reviews.map((r) => (
          <article
            key={r.id}
            className="flex flex-col rounded-lg border border-border bg-card p-6 shadow-sm"
          >
            <p className="text-foreground/90">&ldquo;{r.quote}&rdquo;</p>
            <a href="#" className="mt-2 text-sm font-medium text-[var(--madinah-green)] hover:underline">
              View more
            </a>
            <div className="mt-4 flex items-center gap-1 text-amber-500">
              {Array.from({ length: r.rating }).map((_, i) => (
                <Star key={i} className="size-4" weight="fill" />
              ))}
            </div>
            <p className="mt-2 font-medium text-foreground">{r.author}</p>
            <p className="text-sm text-muted-foreground">{r.location}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
