"use client";

import { Car, Barbell, SwimmingPool, WifiHigh, Flower, Bathtub } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import type { FilterOption } from "@/types/hotel";

interface AmenitiesFilterProps {
  options: FilterOption[];
  selected: string[];
  onChange: (amenityId: string) => void;
}

const AMENITY_ICONS: Record<string, React.ElementType> = {
  "airport-shuttle": Car,
  gym: Barbell,
  pool: SwimmingPool,
  wifi: WifiHigh,
  spa: Flower,
  "hot-tub": Bathtub,
};

export function AmenitiesFilter({
  options,
  selected,
  onChange,
}: AmenitiesFilterProps) {
  return (
    <div
      className="grid grid-cols-2 gap-2"
      role="group"
      aria-label="Amenities filter"
    >
      {options.map((option) => {
        const Icon = AMENITY_ICONS[option.id] || WifiHigh;
        const isSelected = selected.includes(option.id);

        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            className={cn(
              "flex flex-col items-center gap-1.5 rounded-lg border p-3 transition-colors focus:outline-none focus:ring-2 focus:ring-[#1e5631] focus:ring-offset-2",
              isSelected
                ? "border-[#1e5631] bg-[#1e5631]/5"
                : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
            )}
            aria-pressed={isSelected}
            aria-label={`${option.label}${isSelected ? " (selected)" : ""}`}
          >
            <Icon
              className={cn(
                "size-5 transition-colors",
                isSelected ? "text-[#1e5631]" : "text-gray-500"
              )}
              aria-hidden="true"
            />
            <span
              className={cn(
                "text-center text-xs transition-colors",
                isSelected ? "font-medium text-[#1e5631]" : "text-gray-600"
              )}
            >
              {option.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
