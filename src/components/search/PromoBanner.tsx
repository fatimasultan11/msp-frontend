"use client";

import { cn } from "@/lib/utils";

interface PromoBannerProps {
  className?: string;
}

export function PromoBanner({ className }: PromoBannerProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-xl bg-[#f0f7f2] p-4",
        className
      )}
      role="complementary"
      aria-label="Special offer"
    >
      <div
        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#1e5631]"
        aria-hidden="true"
      >
        <svg
          className="size-5 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm text-gray-700">
          Unlock trip savings up to 25% when you book a car + stay
        </p>
        <a
          href="/car-stay"
          className="text-sm font-medium text-[#1e5631] transition-colors hover:text-[#1e5631]/80 hover:underline focus:outline-none focus:underline"
        >
          Shop car + stay
        </a>
      </div>
    </div>
  );
}
