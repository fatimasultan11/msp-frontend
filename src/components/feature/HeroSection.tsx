"use client";

import { SearchWidget } from "./SearchWidget";
import { cn } from "@/lib/utils";

export function HeroSection({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        "relative flex min-h-[580px] flex-col items-center justify-start pt-12 pb-[100px] sm:min-h-[620px] sm:pt-16",
        className
      )}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url(https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=1920&q=80)",
        }}
      />
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="relative z-10 flex w-full flex-col items-center gap-4 text-center px-4">
        <h1 className="font-serif text-4xl font-normal tracking-wide text-white uppercase sm:text-5xl md:text-[56px]" style={{ letterSpacing: '0.15em' }}>
          Plan Your Perfect Pilgrimage
        </h1>
        <p className="text-lg text-white/90 sm:text-xl">
          From Arrival to Prayer, We Manage It All !
        </p>
      </div>

      {/* Search Widget - no wrapper constraints */}
      <div className="relative z-10 mt-8 w-full">
        <SearchWidget />
      </div>
    </section>
  );
}
