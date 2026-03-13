"use client";

import { Check } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

interface FeatureTagProps {
  children: React.ReactNode;
  showCheck?: boolean;
  variant?: "default" | "outline";
  className?: string;
}

export function FeatureTag({
  children,
  showCheck = true,
  variant = "default",
  className,
}: FeatureTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs",
        variant === "default"
          ? "bg-gray-100 text-gray-700"
          : "border border-gray-200 bg-white text-gray-700",
        className
      )}
    >
      {showCheck && (
        <Check
          className="size-3 text-[#1e5631]"
          weight="bold"
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}
