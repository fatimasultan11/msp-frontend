"use client";

import { cn } from "@/lib/utils";

interface FilterSectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export function FilterSection({ title, children, className }: FilterSectionProps) {
  return (
    <section className={cn("space-y-3", className)} aria-labelledby={`section-${title.toLowerCase().replace(/\s+/g, "-")}`}>
      <h3
        id={`section-${title.toLowerCase().replace(/\s+/g, "-")}`}
        className="text-sm font-semibold text-gray-900"
      >
        {title}
      </h3>
      {children}
    </section>
  );
}

export function FilterDivider() {
  return <hr className="border-gray-200" aria-hidden="true" />;
}
