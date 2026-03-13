"use client";

import {
  Car,
  Barbell,
  Bathtub,
  Flower,
  SwimmingPool,
  WifiHigh,
  ForkKnife,
  BellSimple,
  TShirt,
  Buildings,
  Headset,
} from "@phosphor-icons/react";
import { SectionHeader } from "./ui";
import { cn } from "@/lib/utils";

interface AmenitiesSectionProps {
  amenities: string[];
}

const AMENITY_CONFIG: Record<string, { icon: React.ElementType; label: string }> = {
  "airport-shuttle": { icon: Car, label: "Airport Shuttle" },
  gym: { icon: Barbell, label: "Gym" },
  "hot-tub": { icon: Bathtub, label: "Hot Tub" },
  spa: { icon: Flower, label: "Spa" },
  pool: { icon: SwimmingPool, label: "Pool" },
  wifi: { icon: WifiHigh, label: "Free WiFi" },
  parking: { icon: Car, label: "Parking" },
  restaurant: { icon: ForkKnife, label: "Restaurant" },
  "room-service": { icon: BellSimple, label: "Room Service" },
  laundry: { icon: TShirt, label: "Laundry" },
  "business-center": { icon: Buildings, label: "Business Center" },
  concierge: { icon: Headset, label: "Concierge" },
};

export function AmenitiesSection({ amenities }: AmenitiesSectionProps) {
  const validAmenities = amenities.filter((id) => AMENITY_CONFIG[id]);

  return (
    <section
      id="facilities"
      className="scroll-mt-36 space-y-4"
      aria-labelledby="amenities-heading"
    >
      <SectionHeader id="amenities-heading" title="Facilities / Amenities" />

      <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
        {validAmenities.map((amenityId) => {
          const { icon: Icon, label } = AMENITY_CONFIG[amenityId];

          return (
            <li
              key={amenityId}
              className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 bg-white p-4 text-center transition-colors hover:border-gray-300"
            >
              <Icon className="size-6 text-gray-600" aria-hidden="true" />
              <span className="text-xs text-gray-700">{label}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
