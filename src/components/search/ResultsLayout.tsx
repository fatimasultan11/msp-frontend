"use client";

import { useState, useCallback, useEffect } from "react";
import { Funnel, X } from "@phosphor-icons/react";
import { FiltersSidebar } from "./FiltersSidebar";
import { HotelCard } from "./HotelCard";
import { ResultsHeader } from "./ResultsHeader";
import { AdsSidebar } from "./AdsSidebar";
import { PromoBanner } from "./PromoBanner";
import { MOCK_HOTELS } from "@/data/mock/hotels";
import { useSearchFilters } from "@/hooks/useSearchFilters";
import type { Hotel } from "@/types/hotel";
import { cn } from "@/lib/utils";

export function ResultsLayout() {
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const {
    filters,
    updateFilter,
    updatePriceRange,
    toggleAmenity,
    toggleNeighborhood,
    togglePopularFilter,
    setSortBy,
    setRating,
    setPropertyType,
    filterHotels,
  } = useSearchFilters();

  // Prevent body scroll when mobile filters are open
  useEffect(() => {
    if (isMobileFiltersOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileFiltersOpen]);

  const openMobileFilters = useCallback(() => setIsMobileFiltersOpen(true), []);
  const closeMobileFilters = useCallback(() => setIsMobileFiltersOpen(false), []);

  const handleFavoriteToggle = useCallback((hotelId: string) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(hotelId)) {
        newFavorites.delete(hotelId);
      } else {
        newFavorites.add(hotelId);
      }
      return newFavorites;
    });
  }, []);

  const filteredHotels = filterHotels(MOCK_HOTELS);

  const hotelsWithFavorites: Hotel[] = filteredHotels.map((hotel) => ({
    ...hotel,
    isFavorite: favorites.has(hotel.id),
  }));

  const activeFiltersCount =
    filters.amenities.length +
    filters.neighborhoods.length +
    filters.popularFilters.length +
    (filters.rating ? 1 : 0) +
    (filters.propertyName ? 1 : 0);

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="sticky top-[120px] z-30 border-b border-gray-200 bg-white px-4 py-3 lg:hidden">
        <button
          type="button"
          onClick={openMobileFilters}
          className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#1e5631] focus:ring-offset-2"
          aria-expanded={isMobileFiltersOpen}
          aria-controls="mobile-filters"
        >
          <Funnel className="size-4" aria-hidden="true" />
          <span>Filters</span>
          {activeFiltersCount > 0 && (
            <span className="flex size-5 items-center justify-center rounded-full bg-[#1e5631] text-xs font-semibold text-white">
              {activeFiltersCount}
            </span>
          )}
        </button>
      </div>

      {/* Mobile Filters Drawer */}
      <div
        id="mobile-filters"
        className={cn(
          "fixed inset-0 z-50 lg:hidden",
          isMobileFiltersOpen ? "visible" : "invisible"
        )}
        aria-hidden={!isMobileFiltersOpen}
      >
        {/* Backdrop */}
        <div
          className={cn(
            "absolute inset-0 bg-black/50 transition-opacity duration-300",
            isMobileFiltersOpen ? "opacity-100" : "opacity-0"
          )}
          onClick={closeMobileFilters}
          aria-hidden="true"
        />

        {/* Drawer */}
        <div
          className={cn(
            "absolute inset-y-0 left-0 w-full max-w-md transform bg-white shadow-xl transition-transform duration-300 ease-out",
            isMobileFiltersOpen ? "translate-x-0" : "-translate-x-full"
          )}
          role="dialog"
          aria-modal="true"
          aria-label="Filter options"
        >
          <FiltersSidebar
            filters={filters}
            onPropertyNameChange={(value) => updateFilter("propertyName", value)}
            onPriceRangeChange={updatePriceRange}
            onPriceTypeChange={(type) => updateFilter("priceType", type)}
            onAmenityToggle={toggleAmenity}
            onNeighborhoodToggle={toggleNeighborhood}
            onPopularFilterToggle={togglePopularFilter}
            onRatingChange={setRating}
                onDistanceToHaramChange={(value) => updateFilter("distanceToHaramMax", value)}
                onPermitOnlyToggle={(value) => updateFilter("permitOnly", value)}
                onInstantBookOnlyToggle={(value) => updateFilter("instantBookOnly", value)}
                onHaramViewOnlyToggle={(value) => updateFilter("haramViewOnly", value)}
            isMobile
            onClose={closeMobileFilters}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr] xl:grid-cols-[280px_1fr_300px]">
          {/* Filters Sidebar - Desktop */}
          <aside className="hidden lg:block" aria-label="Filters">
            <div className="sticky top-[140px]">
              <FiltersSidebar
                filters={filters}
                onPropertyNameChange={(value) => updateFilter("propertyName", value)}
                onPriceRangeChange={updatePriceRange}
                onPriceTypeChange={(type) => updateFilter("priceType", type)}
                onAmenityToggle={toggleAmenity}
                onNeighborhoodToggle={toggleNeighborhood}
                onPopularFilterToggle={togglePopularFilter}
                onRatingChange={setRating}
                onDistanceToHaramChange={(value) => updateFilter("distanceToHaramMax", value)}
                onPermitOnlyToggle={(value) => updateFilter("permitOnly", value)}
                onInstantBookOnlyToggle={(value) => updateFilter("instantBookOnly", value)}
                onHaramViewOnlyToggle={(value) => updateFilter("haramViewOnly", value)}
              />
            </div>
          </aside>

          {/* Results */}
          <main aria-label="Search results">
            <ResultsHeader
              totalResults={filteredHotels.length > 300 ? 300 : filteredHotels.length}
              sortBy={filters.sortBy}
              onSortChange={setSortBy}
              propertyType={filters.propertyType}
              onPropertyTypeChange={setPropertyType}
            />

            <div className="space-y-4">
              {hotelsWithFavorites.length === 0 ? (
                <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
                  <p className="text-gray-600">
                    No properties found matching your criteria.
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    Try adjusting your filters to see more results.
                  </p>
                </div>
              ) : (
                <>
                  {hotelsWithFavorites.slice(0, 3).map((hotel) => (
                    <HotelCard
                      key={hotel.id}
                      hotel={hotel}
                      onFavoriteToggle={handleFavoriteToggle}
                    />
                  ))}

                  {/* Car + Stay Promo */}
                  <PromoBanner />

                  {/* Remaining hotels */}
                  {hotelsWithFavorites.slice(3).map((hotel, index) => (
                    <div key={hotel.id} className="relative">
                      {index === 0 && (
                        <div className="absolute -top-2 left-4 z-10 rounded bg-[#c9a86c] px-2 py-0.5 text-xs font-semibold text-white">
                          VIP Access
                        </div>
                      )}
                      <HotelCard
                        hotel={hotel}
                        onFavoriteToggle={handleFavoriteToggle}
                      />
                    </div>
                  ))}
                </>
              )}
            </div>
          </main>

          {/* Ads Sidebar - Desktop XL only */}
          <aside className="hidden xl:block" aria-label="Promotions">
            <div className="sticky top-[140px]">
              <AdsSidebar />
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
