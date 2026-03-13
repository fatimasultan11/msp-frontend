"use client";

import {
  Storefront,
  Train,
  AirplaneTilt,
  MapTrifold,
  ForkKnife,
} from "@phosphor-icons/react";
import type { NearbyPlace } from "@/types/hotelDetail";

interface NearbyPlacesProps {
  places: NearbyPlace[];
}

const PLACE_ICONS: Record<NearbyPlace["type"], React.ElementType> = {
  mall: Storefront,
  metro: Train,
  airport: AirplaneTilt,
  attraction: MapTrifold,
  restaurant: ForkKnife,
};

export function NearbyPlaces({ places }: NearbyPlacesProps) {
  return (
    <aside
      className="rounded-xl border border-gray-200 bg-white p-4"
      aria-labelledby="nearby-places-heading"
    >
      <h3 id="nearby-places-heading" className="font-semibold text-gray-900">
        Places Nearby
      </h3>

      <ul className="mt-3 space-y-3" aria-label="Nearby places">
        {places.map((place) => {
          const Icon = PLACE_ICONS[place.type] || MapTrifold;

          return (
            <li
              key={place.id}
              className="flex items-center justify-between gap-2"
            >
              <div className="flex min-w-0 items-center gap-2">
                <Icon
                  className="size-4 shrink-0 text-gray-400"
                  aria-hidden="true"
                />
                <span className="truncate text-sm text-gray-700">
                  {place.name}
                </span>
              </div>
              <span className="shrink-0 text-xs text-gray-500">
                {place.distance}
              </span>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        className="mt-4 w-full text-center text-sm font-medium text-[#1e5631] transition-colors hover:underline focus:outline-none focus:underline"
      >
        See all nearby places →
      </button>
    </aside>
  );
}
