"use client";

import { useLocaleStore } from "@/lib/stores/localeStore";
import { messages } from "./messages";

export function useTranslations() {
  const locale = useLocaleStore((s) => s.locale);
  const t = (key: string) => (messages[locale] as Record<string, string>)[key] ?? key;
  return { t, locale };
}
