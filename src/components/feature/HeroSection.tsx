"use client";

import { SearchWidget } from "./SearchWidget";
import { useTranslations } from "@/lib/i18n/useTranslations";
import { cn } from "@/lib/utils";

export function HeroSection({ className }: { className?: string }) {
  const { t } = useTranslations();
  return (
    <section
      className={cn(
        "relative flex min-h-[420px] flex-col items-center justify-center bg-foreground/5 px-4 py-16 sm:min-h-[480px] sm:py-24",
        className
      )}
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{
          backgroundImage: "url(https://images.unsplash.com/photo-1546412414-e1885259563a?w=1920&q=80)",
        }}
      />
      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center gap-8 text-center">
        <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
          {t("hero.title")}
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground sm:text-xl">
          {t("hero.subtitle")}
        </p>
        <SearchWidget className="w-full" />
      </div>
    </section>
  );
}
