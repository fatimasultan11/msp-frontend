"use client";

import { useState, useEffect } from "react";
import { getPromotions } from "@/lib/api/landing-api";
import { cn } from "@/lib/utils";

export function PromotionsSection({ className }: { className?: string }) {
  const [promotions, setPromotions] = useState<Awaited<ReturnType<typeof getPromotions>> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    getPromotions().then(setPromotions).finally(() => setIsLoading(false));
  }, []);

  if (isLoading || !promotions?.length) return null;

  return (
    <section className={cn("mx-auto max-w-7xl px-4 py-12 sm:px-6", className)}>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-foreground">Promotions and Deals</h2>
        <a href="/deals" className="text-sm font-medium text-[var(--madinah-green)] hover:underline">
          View all
        </a>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {promotions.map((p) => (
          <div
            key={p.id}
            className={cn(
              "flex min-h-[160px] flex-col justify-between rounded-lg p-6 text-white",
              p.theme === "blue" && "bg-[#2563eb]",
              p.theme === "purple" && "bg-[#7c3aed]",
              p.theme === "default" && "bg-[var(--madinah-green)]"
            )}
          >
            <div>
              <h3 className="text-xl font-bold">{p.title}</h3>
              {p.subtitle && <p className="mt-1 text-sm opacity-90">{p.subtitle}</p>}
            </div>
            <button
              type="button"
              className="mt-4 w-fit rounded border border-white/80 bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur hover:bg-white/30"
            >
              {p.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
