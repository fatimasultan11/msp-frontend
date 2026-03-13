"use client";

import { cn } from "@/lib/utils";
import { SortDropdown } from "./SortDropdown";
import type { SortOption } from "@/types/hotel";

interface ResultsHeaderProps {
  totalResults: number;
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
  propertyType: "all" | "hotels" | "apartments";
  onPropertyTypeChange: (type: "all" | "hotels" | "apartments") => void;
}

const PROPERTY_TYPES: { value: "all" | "hotels" | "apartments"; label: string }[] = [
  { value: "all", label: "All stays" },
  { value: "hotels", label: "Hotels" },
  { value: "apartments", label: "Apartments" },
];

export function ResultsHeader({
  totalResults,
  sortBy,
  onSortChange,
  propertyType,
  onPropertyTypeChange,
}: ResultsHeaderProps) {
  return (
    <header className="mb-4 space-y-4">
      {/* Property Type Tabs */}
      <nav aria-label="Property type filter">
        <ul className="flex items-center gap-2" role="tablist">
          {PROPERTY_TYPES.map((type) => (
            <li key={type.value} role="presentation">
              <button
                type="button"
                role="tab"
                onClick={() => onPropertyTypeChange(type.value)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#1e5631] focus:ring-offset-2",
                  propertyType === type.value
                    ? "bg-[#1e5631] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                )}
                aria-selected={propertyType === type.value}
                aria-controls="results-panel"
              >
                {type.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Results Count & Sort */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-gray-600" aria-live="polite">
          <span className="font-semibold text-gray-900">
            {totalResults.toLocaleString()}+
          </span>{" "}
          properties
        </p>
        <SortDropdown value={sortBy} onChange={onSortChange} />
      </div>
    </header>
  );
}
