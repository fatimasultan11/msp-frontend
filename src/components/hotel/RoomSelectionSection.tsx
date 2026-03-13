"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { Bed, Users, Ruler } from "@phosphor-icons/react";
import { SectionHeader, FeatureTag } from "./ui";
import type { HotelRoom } from "@/types/hotelDetail";
import { cn } from "@/lib/utils";

interface RoomSelectionSectionProps {
  rooms: HotelRoom[];
}

type RoomFilter = "all" | "1-bed" | "2-bed";

const FILTER_OPTIONS: { id: RoomFilter; label: string }[] = [
  { id: "all", label: "All Rooms" },
  { id: "1-bed", label: "1 Bed" },
  { id: "2-bed", label: "2 Bed" },
];

interface RoomCardProps {
  room: HotelRoom;
}

function RoomCard({ room }: RoomCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-md">
      {/* Room Image */}
      <div className="relative h-40 w-full">
        <Image
          src={room.image}
          alt={room.name}
          fill
          sizes="(max-width: 640px) 100vw, 300px"
          className="object-cover"
        />
      </div>

      {/* Room Info */}
      <div className="flex flex-1 flex-col p-4">
        {/* Header */}
        <h3 className="font-semibold text-gray-900">{room.name}</h3>

        {/* Room Details */}
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-600">
          <span className="flex items-center gap-1">
            <Bed className="size-4" aria-hidden="true" />
            {room.bedType}
          </span>
          <span className="flex items-center gap-1">
            <Ruler className="size-4" aria-hidden="true" />
            {room.size}
          </span>
        </div>

        <div className="mt-1 flex items-center gap-1 text-xs text-gray-600">
          <Users className="size-4" aria-hidden="true" />
          Up to {room.maxGuests} guests
        </div>

        {/* Features */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {room.features.map((feature) => (
            <FeatureTag key={feature} variant="outline">
              {feature}
            </FeatureTag>
          ))}
        </div>

        {/* Price & Select */}
        <div className="mt-auto flex items-end justify-between pt-4">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold text-gray-900">SAR</span>
              <span className="text-sm text-gray-500">/night</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {room.price.toLocaleString()}
            </div>
            {room.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                SAR {room.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          <button
            type="button"
            disabled={!room.available}
            className={cn(
              "rounded-lg px-5 py-2.5 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2",
              room.available
                ? "bg-[#1e5631] text-white hover:bg-[#1e5631]/90 focus:ring-[#1e5631]"
                : "cursor-not-allowed bg-gray-200 text-gray-500"
            )}
            aria-label={
              room.available
                ? `Select ${room.name}`
                : `${room.name} is sold out`
            }
          >
            {room.available ? "Select" : "Sold Out"}
          </button>
        </div>
      </div>
    </article>
  );
}

export function RoomSelectionSection({ rooms }: RoomSelectionSectionProps) {
  const [filter, setFilter] = useState<RoomFilter>("all");

  const filterRooms = useCallback(
    (room: HotelRoom): boolean => {
      if (filter === "all") return true;
      if (filter === "1-bed") return room.bedType.includes("1");
      if (filter === "2-bed") return room.bedType.includes("2");
      return true;
    },
    [filter]
  );

  const filteredRooms = rooms.filter(filterRooms);

  return (
    <section className="space-y-4" aria-labelledby="room-selection-heading">
      <SectionHeader id="room-selection-heading" title="Choose Your Room" />

      {/* Filter Tabs */}
      <div
        className="flex gap-2"
        role="tablist"
        aria-label="Filter rooms by bed type"
      >
        {FILTER_OPTIONS.map((option) => (
          <button
            key={option.id}
            type="button"
            role="tab"
            onClick={() => setFilter(option.id)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#1e5631] focus:ring-offset-2",
              filter === option.id
                ? "bg-[#1e5631]/10 text-[#1e5631]"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            )}
            aria-selected={filter === option.id}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* Room Cards */}
      <div
        className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide lg:grid lg:grid-cols-3 lg:overflow-visible"
        role="list"
        aria-label="Available rooms"
      >
        {filteredRooms.map((room) => (
          <div
            key={room.id}
            className="w-[300px] shrink-0 lg:w-auto"
            role="listitem"
          >
            <RoomCard room={room} />
          </div>
        ))}
      </div>

      {filteredRooms.length === 0 && (
        <p className="py-8 text-center text-gray-500">
          No rooms available for the selected filter.
        </p>
      )}
    </section>
  );
}
