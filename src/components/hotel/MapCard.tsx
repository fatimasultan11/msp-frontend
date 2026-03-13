"use client";

import { MapPin } from "@phosphor-icons/react";

interface MapCardProps {
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export function MapCard({ address, coordinates }: MapCardProps) {
  const mapUrl = `https://api.mapbox.com/styles/v1/mapbox/streets-v11/static/pin-s+1e5631(${coordinates.lng},${coordinates.lat})/${coordinates.lng},${coordinates.lat},13,0/320x180?access_token=pk.placeholder`;

  return (
    <aside
      id="location"
      className="scroll-mt-36 overflow-hidden rounded-xl border border-gray-200 bg-white"
      aria-label="Hotel location"
    >
      <h3 className="px-4 pt-4 font-semibold text-gray-900">Explore the Area</h3>

      {/* Map Preview */}
      <div className="relative mt-3 h-[140px] bg-[#e8e4d9]">
        <img
          src={mapUrl}
          alt={`Map showing location of hotel at ${address}`}
          className="h-full w-full object-cover opacity-70"
          loading="lazy"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            type="button"
            className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-[#1e5631] shadow-sm transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#1e5631] focus:ring-offset-2"
          >
            View in a map
          </button>
        </div>
      </div>

      {/* Address */}
      <div className="flex items-start gap-2 p-4">
        <MapPin
          className="mt-0.5 size-4 shrink-0 text-gray-400"
          aria-hidden="true"
        />
        <address className="text-xs not-italic text-gray-600">{address}</address>
      </div>
    </aside>
  );
}
