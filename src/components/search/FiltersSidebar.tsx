"use client";

import { useState, useCallback } from "react";
import { Plus, X } from "@phosphor-icons/react";
import { PriceSlider } from "./PriceSlider";
import { AmenitiesFilter } from "./AmenitiesFilter";
import { RatingFilter } from "./RatingFilter";
import {
  FilterCheckbox,
  FilterRadio,
  FilterSection,
  FilterDivider,
  SearchInput,
} from "./ui";
import {
  AMENITIES_OPTIONS,
  NEIGHBORHOOD_OPTIONS,
  POPULAR_FILTERS,
} from "@/data/mock/hotels";
import type { SearchFilters } from "@/types/hotel";
import { cn } from "@/lib/utils";

interface FiltersSidebarProps {
  filters: SearchFilters;
  onPropertyNameChange: (value: string) => void;
  onPriceRangeChange: (value: [number, number]) => void;
  onPriceTypeChange: (type: "per-day" | "hourly") => void;
  onAmenityToggle: (amenityId: string) => void;
  onNeighborhoodToggle: (neighborhoodId: string) => void;
  onPopularFilterToggle: (filterId: string) => void;
  onRatingChange: (rating: number | null) => void;
  onDistanceToHaramChange?: (value: number) => void;
  onPermitOnlyToggle?: (value: boolean) => void;
  onInstantBookOnlyToggle?: (value: boolean) => void;
  onHaramViewOnlyToggle?: (value: boolean) => void;
  isMobile?: boolean;
  onClose?: () => void;
}

const INITIAL_NEIGHBORHOODS_SHOWN = 3;

export function FiltersSidebar({
  filters,
  onPropertyNameChange,
  onPriceRangeChange,
  onPriceTypeChange,
  onAmenityToggle,
  onNeighborhoodToggle,
  onPopularFilterToggle,
  onRatingChange,
  onDistanceToHaramChange,
  onPermitOnlyToggle,
  onInstantBookOnlyToggle,
  onHaramViewOnlyToggle,
  isMobile = false,
  onClose,
}: FiltersSidebarProps) {
  const [showAllNeighborhoods, setShowAllNeighborhoods] = useState(false);

  const toggleNeighborhoodsVisibility = useCallback(() => {
    setShowAllNeighborhoods((prev) => !prev);
  }, []);

  const visibleNeighborhoods = showAllNeighborhoods
    ? NEIGHBORHOOD_OPTIONS
    : NEIGHBORHOOD_OPTIONS.slice(0, INITIAL_NEIGHBORHOODS_SHOWN);

  const hasMoreNeighborhoods = NEIGHBORHOOD_OPTIONS.length > INITIAL_NEIGHBORHOODS_SHOWN;

  return (
    <aside
      className={cn(
        "bg-white",
        isMobile ? "flex h-full flex-col" : "rounded-xl border border-gray-200"
      )}
      role="complementary"
      aria-label="Search filters"
    >
      {/* Mobile Header */}
      {isMobile && (
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3">
          <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
            aria-label="Close filters"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </header>
      )}

      <div className={cn("space-y-6 p-4", isMobile && "flex-1 overflow-y-auto")}>
        {/* Map Preview */}
        <button
          type="button"
          className="group w-full overflow-hidden rounded-lg border border-gray-200 transition-shadow hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-[#1e5631] focus:ring-offset-2"
          aria-label="View properties on map"
        >
          <div className="relative h-32 bg-[#e8e4d9]">
            <img
              src="https://api.mapbox.com/styles/v1/mapbox/streets-v11/static/46.6753,24.7136,11,0/280x128?access_token=pk.placeholder"
              alt=""
              className="h-full w-full object-cover opacity-60"
              loading="lazy"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="rounded bg-white/90 px-3 py-1.5 text-sm font-medium text-[#1e5631] transition-colors group-hover:bg-white">
                View in a map
              </span>
            </div>
          </div>
        </button>

        {/* Compare Properties */}
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-gray-900">Compare properties</h3>
            <p className="text-xs text-gray-500">
              Get a side-by-side view of up to 5 properties.
            </p>
          </div>
          <button
            type="button"
            className="flex size-8 shrink-0 items-center justify-center rounded-full border border-gray-300 text-gray-600 transition-colors hover:border-gray-400 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#1e5631] focus:ring-offset-2"
            aria-label="Add property to compare"
          >
            <Plus className="size-4" aria-hidden="true" />
          </button>
        </div>

        {/* Search by Property Name */}
        <FilterSection title="Search by property name">
          <SearchInput
            value={filters.propertyName}
            onChange={onPropertyNameChange}
            placeholder="e.g. Marriott"
            label="Search by property name"
          />
        </FilterSection>

        <FilterDivider />

        {/* Popular Filters */}
        <FilterSection title="Filter by">
          <div className="space-y-2.5">
            <h4 className="text-sm font-medium text-gray-700">Popular filters</h4>
            <div className="space-y-2" role="group" aria-label="Popular filters">
              {POPULAR_FILTERS.map((filter) => (
                <FilterCheckbox
                  key={filter.id}
                  id={`popular-${filter.id}`}
                  label={filter.label}
                  count={filter.count}
                  checked={filters.popularFilters.includes(filter.id)}
                  onChange={() => onPopularFilterToggle(filter.id)}
                />
              ))}
            </div>
          </div>
        </FilterSection>

        <FilterDivider />

        {/* Price */}
        <FilterSection title="Price">
          <PriceSlider
            min={0}
            max={1000}
            value={filters.priceRange}
            onChange={onPriceRangeChange}
            priceType={filters.priceType}
            onPriceTypeChange={onPriceTypeChange}
          />
        </FilterSection>

        <FilterDivider />

        {/* Neighborhood */}
        <FilterSection title="Neighborhood">
          <div className="space-y-2" role="radiogroup" aria-label="Neighborhood filter">
            {visibleNeighborhoods.map((neighborhood) => (
              <FilterRadio
                key={neighborhood.id}
                id={`neighborhood-${neighborhood.id}`}
                name="neighborhood"
                label={neighborhood.label}
                count={neighborhood.count}
                checked={filters.neighborhoods.includes(neighborhood.id)}
                onChange={() => onNeighborhoodToggle(neighborhood.id)}
              />
            ))}
          </div>
          {hasMoreNeighborhoods && (
            <button
              type="button"
              onClick={toggleNeighborhoodsVisibility}
              className="mt-2 text-sm font-medium text-[#1e5631] transition-colors hover:text-[#1e5631]/80 hover:underline focus:outline-none focus:underline"
            >
              {showAllNeighborhoods ? "See less" : "See more"}
            </button>
          )}
        </FilterSection>

        <FilterDivider />

        {/* Amenities */}
        <FilterSection title="Amenities">
          <AmenitiesFilter
            options={AMENITIES_OPTIONS}
            selected={filters.amenities}
            onChange={onAmenityToggle}
          />
        </FilterSection>

        <FilterDivider />

        {/* Hotel Rating */}
        <FilterSection title="Hotel Rating">
          <RatingFilter value={filters.rating} onChange={onRatingChange} />
        </FilterSection>

        <FilterDivider />

        <FilterSection title="Haram & Permit Controls">
          <div className="space-y-2">
            <label className="space-y-1 text-xs text-gray-700">
              <span>Max distance to Haram (meters): {filters.distanceToHaramMax}</span>
              <input
                type="range"
                min={100}
                max={5000}
                step={50}
                value={filters.distanceToHaramMax}
                onChange={(e) => onDistanceToHaramChange?.(Number(e.target.value))}
                className="w-full"
              />
            </label>
            <label className="flex items-center gap-2 text-xs text-gray-700">
              <input
                type="checkbox"
                checked={filters.permitOnly}
                onChange={(e) => onPermitOnlyToggle?.(e.target.checked)}
              />
              Permit available only
            </label>
            <label className="flex items-center gap-2 text-xs text-gray-700">
              <input
                type="checkbox"
                checked={filters.instantBookOnly}
                onChange={(e) => onInstantBookOnlyToggle?.(e.target.checked)}
              />
              Instant book only
            </label>
            <label className="flex items-center gap-2 text-xs text-gray-700">
              <input
                type="checkbox"
                checked={filters.haramViewOnly}
                onChange={(e) => onHaramViewOnlyToggle?.(e.target.checked)}
              />
              Haram view only
            </label>
          </div>
        </FilterSection>
      </div>

      {/* Mobile Apply Button */}
      {isMobile && (
        <footer className="sticky bottom-0 border-t border-gray-200 bg-white p-4">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-lg bg-[#1e5631] py-3 text-sm font-medium text-white transition-colors hover:bg-[#1e5631]/90 focus:outline-none focus:ring-2 focus:ring-[#1e5631] focus:ring-offset-2"
          >
            Apply Filters
          </button>
        </footer>
      )}
    </aside>
  );
}
