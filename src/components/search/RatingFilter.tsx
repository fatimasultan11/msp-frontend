"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

interface RatingFilterProps {
  value: number | null;
  onChange: (rating: number | null) => void;
}

const RATING_OPTIONS: { value: number | null; label: string }[] = [
  { value: null, label: "All hotels" },
  { value: 10, label: "10" },
  { value: 9, label: "9" },
  { value: 8, label: "8" },
];

export function RatingFilter({ value, onChange }: RatingFilterProps) {
  const id = useId();

  return (
    <fieldset>
      <legend className="sr-only">Hotel rating filter</legend>
      <div className="space-y-2" role="radiogroup" aria-label="Hotel rating">
        {RATING_OPTIONS.map((option) => {
          const optionId = `${id}-rating-${option.value ?? "all"}`;
          const isSelected = value === option.value;

          return (
            <label
              key={option.label}
              htmlFor={optionId}
              className="flex cursor-pointer items-center gap-2.5 group"
            >
              <input
                type="radio"
                id={optionId}
                name={`${id}-rating`}
                checked={isSelected}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />
              <span
                className={cn(
                  "flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors",
                  isSelected
                    ? "border-[#1e5631]"
                    : "border-gray-300 group-hover:border-gray-400"
                )}
                aria-hidden="true"
              >
                {isSelected && (
                  <span className="size-2 rounded-full bg-[#1e5631]" />
                )}
              </span>
              <span
                className={cn(
                  "text-sm transition-colors",
                  isSelected
                    ? "font-medium text-gray-900"
                    : "text-gray-700"
                )}
              >
                {option.label}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
