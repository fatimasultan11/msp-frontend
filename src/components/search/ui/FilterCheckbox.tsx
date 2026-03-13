"use client";

import { cn } from "@/lib/utils";

interface FilterCheckboxProps {
  id: string;
  label: string;
  count?: number;
  checked: boolean;
  onChange: () => void;
  className?: string;
}

export function FilterCheckbox({
  id,
  label,
  count,
  checked,
  onChange,
  className,
}: FilterCheckboxProps) {
  return (
    <label
      htmlFor={id}
      className={cn("flex items-center gap-2.5 cursor-pointer group", className)}
    >
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={onChange}
        className="sr-only peer"
        aria-describedby={count ? `${id}-count` : undefined}
      />
      <span
        className={cn(
          "flex size-4 shrink-0 items-center justify-center rounded border transition-colors",
          checked
            ? "border-[#1e5631] bg-[#1e5631]"
            : "border-gray-300 bg-white group-hover:border-gray-400"
        )}
        aria-hidden="true"
      >
        {checked && (
          <svg
            className="size-3 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </span>
      <span className="text-sm text-gray-700 select-none">
        {label}
        {count !== undefined && (
          <span id={`${id}-count`} className="text-gray-400 ml-1">
            ({count})
          </span>
        )}
      </span>
    </label>
  );
}
