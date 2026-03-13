"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useLocaleStore } from "@/lib/stores/localeStore";
import { useAuthStore } from "@/lib/stores/authStore";

const NAV_ITEMS = [
  { href: "/umrah-packages", label: "Umrah packages" },
  { href: "/custom-packages", label: "Custom Packages", badge: "Bundle & Save!" },
  { href: "/promos", label: "Promos & Deals" },
  { href: "/guides", label: "Travel Guides" },
];

// Logo component with stylized 'n' as dome/arch
function MadinahLogo() {
  return (
    <div className="flex items-baseline">
      <span className="font-serif text-[26px] font-normal tracking-tight text-[#1e5631]">
        M
      </span>
      <span className="font-serif text-[26px] font-normal tracking-tight text-[#1e5631]">
        adi
      </span>
      {/* Stylized 'n' as dome shape */}
      <svg width="16" height="24" viewBox="0 0 16 24" className="relative -mx-[1px] top-[2px]">
        <path
          d="M2 24 L2 10 Q2 2 8 2 Q14 2 14 10 L14 24"
          fill="none"
          stroke="#c9a86c"
          strokeWidth="2.5"
        />
      </svg>
      <span className="font-serif text-[26px] font-normal tracking-tight text-[#1e5631]">
        ah
      </span>
      <span className="ml-1.5 text-[9px] font-normal tracking-[0.2em] text-[#1e5631]/50 uppercase self-end mb-[5px]">
        Spaces
      </span>
    </div>
  );
}

export function Header() {
  const locale = useLocaleStore((s) => s.locale);
  const setLocale = useLocaleStore((s) => s.setLocale);
  const user = useAuthStore((s) => s.user);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-baseline">
          <MadinahLogo />
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map(({ href, label, badge }) => (
            <Link
              key={href}
              href={href}
              className="relative flex items-center gap-1 text-[13px] font-medium text-[#1a1a1a] transition-colors hover:text-[#1e5631]"
            >
              {badge && (
                <span className="absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#1e5631] px-3 py-1 text-[10px] font-medium text-white">
                  {badge}
                </span>
              )}
              {label}
            </Link>
          ))}
        </nav>

        {/* Right side actions */}
        <div className="flex shrink-0 items-center gap-4">
          {/* List Your Property - tan/gold outline */}
          <Button
            variant="outline"
            size="sm"
            className="hidden h-9 rounded-md border-[#c9a86c] px-4 text-[13px] font-medium text-[#c9a86c] hover:bg-[#c9a86c]/5 sm:inline-flex"
            asChild
          >
            <Link href="/list-property">List Your Property</Link>
          </Button>

          {/* Language Toggle */}
          <button
            type="button"
            onClick={() => setLocale(locale === "en" ? "ar" : "en")}
            className="text-[13px] text-[#1a1a1a] transition hover:text-[#c9a86c]"
          >
            العربية
          </button>

          {/* Currency */}
          <div className="flex items-center gap-1.5 text-[13px] text-[#1a1a1a]">
            <span>SAR</span>
            <span className="text-[#c9a86c]">ريال</span>
            <span className="flex items-center justify-center size-5 rounded bg-[#1e5631] text-[8px] text-white font-bold">
              SAR
            </span>
          </div>

          {/* Auth buttons */}
          {user ? (
            <Button variant="ghost" size="sm" asChild>
              <Link href="/profile">Account</Link>
            </Button>
          ) : (
            <>
              <Link
                href="/auth/login"
                className="text-[13px] font-medium text-[#c9a86c] transition hover:text-[#c9a86c]/80"
              >
                Login
              </Link>
              <Button
                size="sm"
                className="h-9 rounded-md bg-[#c9a86c] px-5 text-[13px] font-medium text-white hover:bg-[#c9a86c]/90"
                asChild
              >
                <Link href="/auth/register">Create Account</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
