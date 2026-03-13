"use client";

import { useState, useCallback, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import type { SearchFilters, SortOption, Hotel } from "@/types/hotel";

const DEFAULT_FILTERS: SearchFilters = {
  location: "",
  checkin: "",
  checkout: "",
  guests: 2,
  rooms: 1,
  priceRange: [0, 1000],
  priceType: "per-day",
  rating: null,
  amenities: [],
  neighborhoods: [],
  propertyName: "",
  popularFilters: [],
  sortBy: "recommended",
  propertyType: "all",
  distanceToHaramMax: 10000,
  permitOnly: false,
  instantBookOnly: false,
  haramViewOnly: false,
};

export function useSearchFilters() {
  const searchParams = useSearchParams();
  
  const initialFilters: SearchFilters = {
    ...DEFAULT_FILTERS,
    location: searchParams.get("location") || "",
    checkin: searchParams.get("checkin") || "",
    checkout: searchParams.get("checkout") || "",
    guests: Number(searchParams.get("guests")) || 2,
    rooms: Number(searchParams.get("rooms")) || 1,
    permitOnly: searchParams.get("permitOnly") === "1",
    instantBookOnly: searchParams.get("instantBookOnly") === "1",
    haramViewOnly: searchParams.get("haramViewOnly") === "1",
  };

  const [filters, setFilters] = useState<SearchFilters>(initialFilters);

  const updateFilter = useCallback(<K extends keyof SearchFilters>(
    key: K,
    value: SearchFilters[K]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const updatePriceRange = useCallback((range: [number, number]) => {
    setFilters((prev) => ({ ...prev, priceRange: range }));
  }, []);

  const toggleAmenity = useCallback((amenityId: string) => {
    setFilters((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenityId)
        ? prev.amenities.filter((a) => a !== amenityId)
        : [...prev.amenities, amenityId],
    }));
  }, []);

  const toggleNeighborhood = useCallback((neighborhoodId: string) => {
    setFilters((prev) => ({
      ...prev,
      neighborhoods: prev.neighborhoods.includes(neighborhoodId)
        ? prev.neighborhoods.filter((n) => n !== neighborhoodId)
        : [...prev.neighborhoods, neighborhoodId],
    }));
  }, []);

  const togglePopularFilter = useCallback((filterId: string) => {
    setFilters((prev) => ({
      ...prev,
      popularFilters: prev.popularFilters.includes(filterId)
        ? prev.popularFilters.filter((f) => f !== filterId)
        : [...prev.popularFilters, filterId],
    }));
  }, []);

  const setSortBy = useCallback((sortBy: SortOption) => {
    setFilters((prev) => ({ ...prev, sortBy }));
  }, []);

  const setRating = useCallback((rating: number | null) => {
    setFilters((prev) => ({ ...prev, rating }));
  }, []);

  const setPropertyType = useCallback((propertyType: 'all' | 'hotels' | 'apartments') => {
    setFilters((prev) => ({ ...prev, propertyType }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({
      ...DEFAULT_FILTERS,
      location: initialFilters.location,
      checkin: initialFilters.checkin,
      checkout: initialFilters.checkout,
      guests: initialFilters.guests,
      rooms: initialFilters.rooms,
    });
  }, [initialFilters]);

  const filterHotels = useCallback((hotels: Hotel[]): Hotel[] => {
    let filtered = [...hotels];

    // Filter by property name
    if (filters.propertyName) {
      filtered = filtered.filter((hotel) =>
        hotel.name.toLowerCase().includes(filters.propertyName.toLowerCase())
      );
    }

    // Filter by price range
    filtered = filtered.filter(
      (hotel) =>
        hotel.price >= filters.priceRange[0] &&
        hotel.price <= filters.priceRange[1]
    );

    // Filter by rating
    if (filters.rating) {
      filtered = filtered.filter((hotel) => hotel.rating >= filters.rating!);
    }

    // Filter by amenities
    if (filters.amenities.length > 0) {
      filtered = filtered.filter((hotel) =>
        filters.amenities.some((amenity) => hotel.amenities.includes(amenity))
      );
    }

    // Filter by neighborhoods
    if (filters.neighborhoods.length > 0) {
      filtered = filtered.filter((hotel) =>
        filters.neighborhoods.some(
          (n) => hotel.neighborhood.toLowerCase().includes(n.toLowerCase())
        )
      );
    }

    // Filter by Haram distance
    filtered = filtered.filter((hotel) => (hotel.distanceToHaramMeters ?? 99999) <= filters.distanceToHaramMax);

    // Module parity boolean filters
    if (filters.permitOnly) {
      filtered = filtered.filter((hotel) => hotel.permitAvailable);
    }
    if (filters.instantBookOnly) {
      filtered = filtered.filter((hotel) => hotel.instantBook);
    }
    if (filters.haramViewOnly) {
      filtered = filtered.filter((hotel) => hotel.haramView);
    }

    // Sort
    switch (filters.sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "distance-haram":
        filtered.sort((a, b) => (a.distanceToHaramMeters ?? 99999) - (b.distanceToHaramMeters ?? 99999));
        break;
      case "proximity-score":
        filtered.sort((a, b) => {
          const aScore = 100 - Math.min((a.distanceToHaramMeters ?? 99999) / 100, 100);
          const bScore = 100 - Math.min((b.distanceToHaramMeters ?? 99999) / 100, 100);
          return bScore - aScore;
        });
        break;
      default:
        // recommended - keep original order
        break;
    }

    return filtered;
  }, [filters]);

  return {
    filters,
    updateFilter,
    updatePriceRange,
    toggleAmenity,
    toggleNeighborhood,
    togglePopularFilter,
    setSortBy,
    setRating,
    setPropertyType,
    resetFilters,
    filterHotels,
  };
}
