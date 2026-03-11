"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/umrah-packages", label: "Umrah Packages" },
  { href: "/hajj-packages", label: "Hajj Packages" },
  { href: "/deals", label: "Deals & Offers" },
  { href: "/guides", label: "Travel Guides" },
];

export function Header() {
  const pathname = usePathname();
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
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "text-sm font-medium text-foreground/90 transition-colors hover:text-foreground",
                pathname.startsWith(href) && "text-[var(--madinah-green)]"
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button variant="outline" size="sm" className="hidden sm:inline-flex" asChild>
            <Link href="/plan">Plan Your Journey</Link>
          </Button>
          <Button variant="ghost" size="icon-sm" className="text-muted-foreground" asChild>
            <Link href="/locale" aria-label="Language">
              <Globe className="size-4" weight="bold" />
            </Link>
          </Button>
          <span className="hidden text-sm text-muted-foreground sm:inline">العربية</span>
          {user ? (
            <Button variant="ghost" size="sm" asChild>
              <Link href="/profile">Account</Link>
            </Button>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/auth/login">Login</Link>
              </Button>
              <Button size="sm" className="bg-[var(--madinah-green)] hover:opacity-90" asChild>
                <Link href="/auth/register">Create Account</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
