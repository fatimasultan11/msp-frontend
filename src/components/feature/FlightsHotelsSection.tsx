"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CaretLeft, CaretRight, PaperPlaneTilt } from "@phosphor-icons/react";
import { useTranslations } from "@/lib/i18n/useTranslations";
import { cn } from "@/lib/utils";

const CAROUSEL_ITEMS = [
  {
    id: "flights",
    href: "/search?type=flights",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80",
    titleKey: "flights.title" as const,
    subtitleKey: "flights.subtitle" as const,
    ctaKey: "flights.cta" as const,
  },
  {
    id: "hotels",
    href: "/search?type=stays",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80",
    titleKey: "hotels.title" as const,
    subtitleKey: "hotels.subtitle" as const,
    ctaKey: "hotels.cta" as const,
  },
  {
    id: "umrah",
    href: "/search?type=umrah",
    image: "https://images.unsplash.com/photo-1546412414-e1885259563a?w=800&q=80",
    titleKey: "search.tab.umrah" as const,
    subtitleKey: "destinations.subtitle" as const,
    ctaKey: "search.button" as const,
  },
  {
    id: "stays",
    href: "/search?type=stays",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80",
    titleKey: "search.tab.stays" as const,
    subtitleKey: "destinations.subtitle" as const,
    ctaKey: "search.button" as const,
  },
  {
    id: "transport",
    href: "/search?type=transport",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80",
    titleKey: "search.tab.transport" as const,
    subtitleKey: "destinations.subtitle" as const,
    ctaKey: "search.button" as const,
  },
  {
    id: "activities",
    href: "/search?type=activities",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    titleKey: "search.tab.activities" as const,
    subtitleKey: "destinations.subtitle" as const,
    ctaKey: "search.button" as const,
  },
];

export function FlightsHotelsSection({ className }: { className?: string }) {
  const { t } = useTranslations();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "left" ? -320 : 320, behavior: "smooth" });
    setTimeout(updateScrollState, 300);
  };

  return (
    <section 
      className={cn("mx-auto py-12", className)}
      style={{
        maxWidth: "1232px",
        paddingLeft: "16px",
        paddingRight: "16px",
      }}
    >
      <div className="relative">
        <div
          ref={scrollRef}
          onScroll={updateScrollState}
          className="flex gap-6 overflow-x-auto scroll-smooth py-2 pb-4 scrollbar-hide"
        >
          {CAROUSEL_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group relative overflow-hidden bg-foreground/90 text-white flex-shrink-0"
              style={{
                width: "604px",
                height: "559px",
                borderRadius: "20px",
              }}
            >
              <div className="relative w-full h-full">
                <Image
                  src={item.image}
                  alt={t(item.titleKey)}
                  fill
                  className="object-cover opacity-80 transition group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold">{t(item.titleKey)}</h3>
                  <p className="mt-1 text-sm text-white/90 line-clamp-2">
                    {t(item.subtitleKey)}
                  </p>
                  <span className="mt-4 inline-flex h-9 items-center gap-2 rounded-md bg-[var(--madinah-gold)] px-4 text-sm font-medium text-foreground hover:opacity-90">
                    <PaperPlaneTilt className="size-4" weight="fill" />
                    {t(item.ctaKey)}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <button
          type="button"
          onClick={() => scroll("left")}
          aria-label="Previous"
          className={cn(
            "absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background shadow-md transition hover:bg-muted",
            !canScrollLeft && "invisible"
          )}
        >
          <CaretLeft className="size-5" weight="bold" />
        </button>
        <button
          type="button"
          onClick={() => scroll("right")}
          aria-label="Next"
          className={cn(
            "absolute right-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background shadow-md transition hover:bg-muted",
            !canScrollRight && "invisible"
          )}
        >
          <CaretRight className="size-5" weight="bold" />
        </button>
      </div>
    </section>
  );
}
