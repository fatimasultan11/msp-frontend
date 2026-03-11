"use client";

import { useEffect } from "react";
import { useLocaleStore } from "@/lib/stores/localeStore";

export function ClientLocaleSync() {
  const locale = useLocaleStore((s) => s.locale);

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute("lang", locale);
    html.setAttribute("dir", locale === "ar" ? "rtl" : "ltr");
  }, [locale]);

  return null;
}
