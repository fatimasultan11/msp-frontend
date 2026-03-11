"use client";

import Link from "next/link";
import { Bed, Mosque, TreePalm, Car, DotsThree } from "@phosphor-icons/react";
import { useTranslations } from "@/lib/i18n/useTranslations";
import { cn } from "@/lib/utils";

const SERVICES = [
  { href: "/hourly-stays", key: "services.hourlyStays" as const, icon: Bed },
  { href: "/ziyarah", key: "services.ziyarah" as const, icon: Mosque },
  { href: "/attractions", key: "services.attractions" as const, icon: TreePalm },
  { href: "/executive-rides", key: "services.rides" as const, icon: Car },
  { href: "/more", key: "services.more" as const, icon: DotsThree },
];

export function ServiceStrip({ className }: { className?: string }) {
  const { t } = useTranslations();
  return (
    <div
      className={cn(
        "relative z-20 mx-auto flex max-w-4xl items-center justify-center gap-6 rounded-lg bg-[var(--madinah-green)] px-4 py-4 text-white sm:gap-10 -mt-8 shadow-lg",
        className
      )}
    >
      {SERVICES.map(({ href, key, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          className="flex flex-col items-center gap-1 transition opacity-90 hover:opacity-100"
        >
          <Icon className="size-6 sm:size-8" weight="duotone" />
          <span className="text-xs font-medium sm:text-sm">{t(key)}</span>
        </Link>
      ))}
    </div>
  );
}
