"use client";

import { cn } from "@/lib/utils";

interface PromoBarProps {
  className?: string;
}

export function PromoBar({ className }: PromoBarProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[var(--madinah-green)] py-2.5 text-sm text-white",
        className
      )}
    >
      <div className="animate-marquee flex whitespace-nowrap">
        <span className="mx-8">
          Travel as a Group of 5 & Enjoy an Exclusive 10% Savings — Code: <strong>UMRAH10</strong>
        </span>
        <span className="mx-8">
          Travel as a Group of 5 & Enjoy an Exclusive 10% Savings — Code: <strong>UMRAH10</strong>
        </span>
        <span className="mx-8">
          Travel as a Group of 5 & Enjoy an Exclusive 10% Savings — Code: <strong>UMRAH10</strong>
        </span>
        <span className="mx-8">
          Travel as a Group of 5 & Enjoy an Exclusive 10% Savings — Code: <strong>UMRAH10</strong>
        </span>
      </div>
    </div>
  );
}
