"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Star } from "@phosphor-icons/react";
import { getReviews } from "@/lib/api/landing-api";
import { useTranslations } from "@/lib/i18n/useTranslations";
import { cn } from "@/lib/utils";
import Link from "next/link";


export function ReviewsSection({ className }: { className?: string }) {
  const { t } = useTranslations();
  const [reviews, setReviews] = useState<Awaited<ReturnType<typeof getReviews>> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    getReviews().then(setReviews).finally(() => setIsLoading(false));
  }, []);

  if (isLoading || !reviews?.length) return null;

  return (
    <section className={cn("mx-auto max-w-7xl px-4 py-12 sm:px-6", className)}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">{t("reviews.title")}</h2>
          <p className="mt-1 text-muted-foreground">{t("reviews.subtitle")}</p>
        </div>
        <Link
          href="/reviews"
          className="shrink-0 rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-muted"
        >
          {t("reviews.viewAll")}
        </Link>
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {reviews.map((r) => {
          const imageUrl = r.image;
          return (
            <article
              key={r.id}
              className="flex min-h-[320px] flex-col rounded-xl border border-border bg-card p-6 shadow-sm"
            >
              <p className="line-clamp-3 text-foreground/90">&ldquo;{r.quote}&rdquo;</p>
              <a href="#" className="mt-2 text-sm font-medium text-[var(--madinah-green)] hover:underline">
                {t("reviews.viewMore")}
              </a>
              <div className="mt-4 flex items-center gap-1 text-amber-500">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="size-4" weight="fill" />
                ))}
              </div>
              <p className="mt-2 font-medium text-foreground">{r.author}</p>
              <p className="text-sm text-muted-foreground">{r.location}</p>
              {r.source && (
                <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-muted text-[10px] font-bold text-foreground">
                    G
                  </span>
                  <span>{r.source}</span>
                </p>
              )}
              {imageUrl && (
                <div className="relative mt-4 aspect-video w-full overflow-hidden rounded-lg bg-muted">
                  <Image
                    src={imageUrl}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 25vw"
                  />
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
