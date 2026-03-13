"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { getPromotions } from "@/lib/api/landing-api";
import { useTranslations } from "@/lib/i18n/useTranslations";
import { cn } from "@/lib/utils";

export function PromotionsSection({ className }: { className?: string }) {
  const { t } = useTranslations();
  const [promotions, setPromotions] = useState<Awaited<ReturnType<typeof getPromotions>> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    getPromotions().then(setPromotions).finally(() => setIsLoading(false));
  }, []);

  if (isLoading || !promotions?.length) return null;

  return (
    <section 
      className={cn("mx-auto py-12", className)}
      style={{
        maxWidth: "1232px",
        paddingLeft: "16px",
        paddingRight: "16px",
      }}
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-foreground">{t("promotions.title")}</h2>
        <Link href="/promos" className="text-sm font-medium text-[var(--madinah-gold)] hover:underline">
          {t("promotions.viewAll")}
        </Link>
      </div>
      <div className="flex gap-[38px]">
        {promotions.map((p) => (
          <div
            key={p.id}
            className={cn(
              "relative flex flex-col justify-between overflow-hidden p-6 text-white",
              p.theme === "blue" && "bg-[#1e3a5f]",
              p.theme === "purple" && "bg-[#7c3aed]",
              p.theme === "default" && "bg-[var(--madinah-green)]"
            )}
            style={{
              width: "597px",
              height: "281px",
              borderRadius: "14px",
            }}
          >
            {p.theme === "blue" && (
              <div className="absolute bottom-0 right-0 opacity-20">
                <svg className="h-32 w-32" viewBox="0 0 100 100" fill="currentColor" aria-hidden>
                  <path d="M50 10 L90 50 L50 90 L10 50 Z" />
                </svg>
              </div>
            )}
            <div className="relative z-10">
              <h3 className="text-xl font-bold">{p.title}</h3>
              {p.subtitle && <p className="mt-1 text-sm opacity-90">{p.subtitle}</p>}
              {p.theme === "blue" && (
                <p className="mt-2 max-w-sm text-xs opacity-90">
                  {t("promo.saudiAirDesc")}
                </p>
              )}
            </div>
            <div className="relative z-10 mt-4">
              <span className="inline-block rounded-md border border-white/80 bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur hover:bg-white/30">
                {p.theme === "blue" ? t("promo.bookNow") : p.cta}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
