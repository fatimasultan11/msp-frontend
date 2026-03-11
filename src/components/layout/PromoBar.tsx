"use client";

import { useTranslations } from "@/lib/i18n/useTranslations";
import { cn } from "@/lib/utils";

interface PromoBarProps {
  className?: string;
}

export function PromoBar({ className }: PromoBarProps) {
  const { t } = useTranslations();
  return (
    <div
      className={cn(
        "flex items-center justify-between bg-[var(--madinah-green)] px-4 py-2 text-xs font-medium text-white",
        className
      )}
    >
      <span className="truncate">{t("promo.left")}</span>
      <span className="hidden truncate sm:inline">{t("promo.right")}</span>
    </div>
  );
}
