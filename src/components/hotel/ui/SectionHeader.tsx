"use client";

import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  id?: string;
  title: string;
  className?: string;
  as?: "h2" | "h3";
}

export function SectionHeader({
  id,
  title,
  className,
  as: Component = "h2",
}: SectionHeaderProps) {
  return (
    <Component
      id={id}
      className={cn("text-lg font-bold text-gray-900", className)}
    >
      {title}
    </Component>
  );
}
