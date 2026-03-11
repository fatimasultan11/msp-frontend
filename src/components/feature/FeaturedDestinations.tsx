"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { getDestinations } from "@/lib/api/landing-api";
import { useTranslations } from "@/lib/i18n/useTranslations";
import { cn } from "@/lib/utils";

const PLACEHOLDER_IMAGES: Record<string, string> = {
  makkah: "https://images.unsplash.com/photo-1546412414-e1885259563a?w=400&q=80",
  madinah: "https://images.unsplash.com/photo-1546412414-e1885259563a?w=400&q=80",
  jeddah: "https://images.unsplash.com/photo-1546412414-e1885259563a?w=400&q=80",
  riyadh: "https://images.unsplash.com/photo-1546412414-e1885259563a?w=400&q=80",
};

export function FeaturedDestinations({ className }: { className?: string }) {
  const { t } = useTranslations();
  const [destinations, setDestinations] = useState<Awaited<ReturnType<typeof getDestinations>> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    getDestinations().then(setDestinations).finally(() => setIsLoading(false));
  }, []);

  if (isLoading || !destinations?.length) {
    return (
      <section className={cn("mx-auto max-w-7xl px-4 py-12 sm:px-6", className)}>
        <h2 className="text-2xl font-semibold text-foreground">{t("destinations.title")}</h2>
        <p className="mt-1 text-muted-foreground">{t("destinations.subtitle")}</p>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-48 animate-pulse rounded-lg bg-muted" />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className={cn("mx-auto max-w-7xl px-4 py-12 sm:px-6", className)}>
      <h2 className="text-2xl font-semibold text-foreground">{t("destinations.title")}</h2>
      <p className="mt-1 text-muted-foreground">{t("destinations.subtitle")}</p>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {destinations.map((d) => (
          <Link
            key={d.id}
            href={`/search?destination=${d.slug}`}
            className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm transition hover:shadow-md"
          >
            <div className="relative aspect-square overflow-hidden bg-muted">
              <Image
                src={PLACEHOLDER_IMAGES[d.slug] ?? d.image}
                alt={d.name}
                fill
                className="object-cover transition group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, 25vw"
              />
            </div>
            <div className="p-3">
              <h3 className="font-semibold text-foreground">{d.name}</h3>
              <div className="mt-1 flex flex-wrap gap-1">
                {d.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-muted px-1.5 py-0.5 text-xs text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
