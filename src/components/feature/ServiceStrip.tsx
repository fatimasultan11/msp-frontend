"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

const SERVICES = [
  {
    href: "/hourly-stays",
    label: "Hourly Stays",
    badge: "New!",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Bed frame */}
        <rect x="8" y="24" width="28" height="12" rx="2" stroke="white" strokeWidth="1.5" fill="none"/>
        {/* Headboard */}
        <path d="M10 24V20C10 18 12 16 16 16H24C28 16 30 18 30 20V24" stroke="white" strokeWidth="1.5" fill="none"/>
        {/* Pillow */}
        <rect x="12" y="26" width="10" height="6" rx="1" stroke="white" strokeWidth="1.5" fill="none"/>
        {/* Clock */}
        <circle cx="38" cy="14" r="6" fill="#c9a86c"/>
        <path d="M38 11V14L40.5 15" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    href: "/ziyarah",
    label: "Ziyarah",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Dome top */}
        <circle cx="24" cy="10" r="2" stroke="white" strokeWidth="1.5" fill="none"/>
        <line x1="24" y1="12" x2="24" y2="16" stroke="white" strokeWidth="1.5"/>
        {/* Main dome */}
        <path d="M14 40V24C14 18 18 14 24 14C30 14 34 18 34 24V40" stroke="white" strokeWidth="1.5" fill="none"/>
        {/* Inner arch */}
        <path d="M18 40V28C18 24 20 20 24 20C28 20 30 24 30 28V40" stroke="white" strokeWidth="1.5" fill="none"/>
        {/* Base */}
        <line x1="12" y1="40" x2="36" y2="40" stroke="white" strokeWidth="1.5"/>
        {/* Decorative dots */}
        <circle cx="14" cy="36" r="1" fill="white"/>
        <circle cx="34" cy="36" r="1" fill="white"/>
      </svg>
    ),
  },
  {
    href: "/attractions",
    label: "Tourist Attractions",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Mountains */}
        <path d="M8 38L18 22L24 30L32 18L42 38H8Z" stroke="white" strokeWidth="1.5" fill="none"/>
        {/* Sun */}
        <circle cx="36" cy="14" r="5" fill="#c9a86c"/>
        {/* Water/waves */}
        <path d="M6 42C10 40 14 42 18 40C22 38 26 40 30 38C34 36 38 38 42 36" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    href: "/executive-rides",
    label: "Executive Rides",
    badge: "New!",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Car body */}
        <path d="M8 26H40V32H8V26Z" stroke="white" strokeWidth="1.5" fill="none"/>
        {/* Car roof */}
        <path d="M14 26L18 18H30L36 26" stroke="white" strokeWidth="1.5" fill="none"/>
        {/* Windows */}
        <line x1="22" y1="26" x2="22" y2="18" stroke="white" strokeWidth="1"/>
        {/* Wheels */}
        <circle cx="14" cy="32" r="3" stroke="white" strokeWidth="1.5" fill="none"/>
        <circle cx="34" cy="32" r="3" stroke="white" strokeWidth="1.5" fill="none"/>
        {/* Lights */}
        <rect x="6" y="27" width="2" height="3" fill="#c9a86c"/>
        <rect x="40" y="27" width="2" height="3" fill="#c9a86c"/>
      </svg>
    ),
  },
  {
    href: "/more",
    label: "More Services",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Stacked layers */}
        <path d="M24 8L40 16L24 24L8 16L24 8Z" stroke="white" strokeWidth="1.5" fill="none"/>
        <path d="M8 22L24 30L40 22" stroke="white" strokeWidth="1.5" fill="none"/>
        <path d="M8 28L24 36L40 28" stroke="white" strokeWidth="1.5" fill="none"/>
      </svg>
    ),
  },
];

export function ServiceStrip({ className }: { className?: string }) {
  return (
    <div
      className={cn("relative z-20 mx-auto w-[1232px] h-[160px] rounded-xl bg-[#1e5631] overflow-hidden -mt-[80px]", className)}
    >
      <div className="flex items-stretch h-full">
        {SERVICES.map(({ href, label, icon, badge }, index) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "relative flex flex-1 flex-col items-center justify-center gap-3 text-white transition hover:bg-white/10",
              index < SERVICES.length - 1 && "border-r border-white/20"
            )}
          >
            {badge && (
              <span className="absolute left-1/2 -translate-x-1/2 top-3 rounded bg-[#d35400] px-1.5 py-0.5 text-[9px] font-bold text-white">
                {badge}
              </span>
            )}
            <div className="flex items-center justify-center">
              {icon}
            </div>
            <span className="text-[13px] font-medium">{label}</span>
          </Link>
      ))}
      </div>
    </div>
  );
}
