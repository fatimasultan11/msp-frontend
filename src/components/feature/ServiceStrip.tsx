"use client";

import Link from "next/link";
import { Bed, Mosque, TreePalm, Car, DotsThree } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

const SERVICES = [
  { href: "/hourly-stays", label: "Hourly Stays", icon: Bed },
  { href: "/umrah", label: "Umrah", icon: Mosque },
  { href: "/attractions", label: "Tourist Attractions", icon: TreePalm },
  { href: "/executive-rides", label: "Executive Rides", icon: Car },
  { href: "/more", label: "More Services", icon: DotsThree },
];

export function ServiceStrip({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center justify-center gap-6 bg-[var(--madinah-green)] px-4 py-4 text-white sm:gap-10",
        className
      )}
    >
      {SERVICES.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          className="flex flex-col items-center gap-1 transition opacity-90 hover:opacity-100"
        >
          <Icon className="size-6 sm:size-8" weight="duotone" />
          <span className="text-xs font-medium sm:text-sm">{label}</span>
        </Link>
      ))}
    </div>
  );
}
