"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { useTranslations } from "@/lib/i18n/useTranslations";
import { useLocaleStore } from "@/lib/stores/localeStore";
import { cn } from "@/lib/utils";

const NAV_KEYS = [
  { href: "/", key: "nav.home" as const },
  { href: "/umrah-packages", key: "nav.umrah" as const },
  { href: "/e-visa", key: "nav.evisa" as const },
  { href: "/promotions", key: "nav.promotions" as const },
  { href: "/guides", key: "nav.guides" as const },
];

export function Header() {
  const pathname = usePathname();
  const { t, locale } = useTranslations();
  const setLocale = useLocaleStore((s) => s.setLocale);
  const [user, setUser] = useState<{ id: string } | null>(null);

  useEffect(() => {
    const check = () => setUser(localStorage.getItem("msp_access_token") ? { id: "user" } : null);
    check();
    window.addEventListener("auth:login", check);
    window.addEventListener("auth:logout", check);
    return () => {
      window.removeEventListener("auth:login", check);
      window.removeEventListener("auth:logout", check);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-baseline gap-0.5 font-serif text-xl font-semibold tracking-tight text-[var(--madinah-green)]"
        >
          <span className="text-[var(--madinah-green)]">M</span>adinah
          <span className="ml-0.5 block text-[10px] font-sans font-normal text-muted-foreground">
            Spaces
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_KEYS.map(({ href, key }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "text-sm font-medium text-foreground/90 transition-colors hover:text-foreground",
                (href === "/" ? pathname === "/" : pathname.startsWith(href)) && "text-[var(--madinah-green)]"
              )}
            >
              {t(key)}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button variant="outline" size="sm" className="hidden sm:inline-flex" asChild>
            <Link href="/list-property">{t("nav.listProperty")}</Link>
          </Button>
          <button
            type="button"
            onClick={() => setLocale(locale === "en" ? "ar" : "en")}
            className="flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm text-muted-foreground transition hover:text-foreground"
            aria-label={locale === "en" ? "Switch to Arabic" : "Switch to English"}
          >
            <Globe className="size-4" weight="bold" />
            <span className="hidden sm:inline">{locale === "en" ? "العربية" : "English"}</span>
          </button>
          {user ? (
            <Button variant="ghost" size="sm" asChild>
              <Link href="/profile">{t("nav.account")}</Link>
            </Button>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/auth/login">{t("nav.login")}</Link>
              </Button>
              <Button size="sm" className="bg-[var(--madinah-gold)] text-foreground hover:opacity-90" asChild>
                <Link href="/auth/register">{t("nav.createAccount")}</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
