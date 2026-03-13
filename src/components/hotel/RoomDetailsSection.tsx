"use client";

import { Calendar, Users, MagnifyingGlass } from "@phosphor-icons/react";
import { SectionHeader } from "./ui";
import type { DateAvailability } from "@/types/hotelDetail";
import { cn } from "@/lib/utils";

interface RoomDetailsSectionProps {
  checkin: string;
  checkout: string;
  guests: number;
  rooms: number;
  dateAvailability: DateAvailability[];
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });
  } catch {
    return dateStr;
  }
}

function formatDateRange(start: string, end: string): string {
  try {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const startDay = startDate.getDate();
    const endDay = endDate.getDate();
    const month = startDate.toLocaleDateString("en-US", { month: "short" });
    return `${startDay} ${month} - ${endDay} ${month}`;
  } catch {
    return `${start} - ${end}`;
  }
}

interface SearchParamFieldProps {
  icon: React.ElementType;
  label: string;
  value: string;
}

function SearchParamField({ icon: Icon, label, value }: SearchParamFieldProps) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2">
      <Icon className="size-4 shrink-0 text-gray-400" aria-hidden="true" />
      <div className="min-w-0">
        <span className="block text-xs text-gray-500">{label}</span>
        <p className="truncate text-sm font-medium text-gray-900">{value}</p>
      </div>
    </div>
  );
}

export function RoomDetailsSection({
  checkin,
  checkout,
  guests,
  rooms,
  dateAvailability,
}: RoomDetailsSectionProps) {
  return (
    <section
      id="room-info"
      className="scroll-mt-36 space-y-4"
      aria-labelledby="room-details-heading"
    >
      <SectionHeader id="room-details-heading" title="Room Details" />

      {/* Search Parameters */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-gray-200 bg-white p-4">
        <SearchParamField
          icon={Calendar}
          label="Dates"
          value={`${formatDate(checkin)} - ${formatDate(checkout)}`}
        />

        <SearchParamField
          icon={Users}
          label="Travelers"
          value={`${guests} traveler${guests !== 1 ? "s" : ""}, ${rooms} room${rooms !== 1 ? "s" : ""}`}
        />

        <button
          type="button"
          className="ml-auto flex items-center gap-2 rounded-lg border border-[#1e5631] px-4 py-2 text-sm font-medium text-[#1e5631] transition-colors hover:bg-[#1e5631]/5 focus:outline-none focus:ring-2 focus:ring-[#1e5631] focus:ring-offset-2"
        >
          <MagnifyingGlass className="size-4" aria-hidden="true" />
          Modify Search
        </button>
      </div>

      {/* Date Availability Strip */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-gray-700">
          Explore Dates for Your Trip
        </h3>
        <div
          className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
          role="listbox"
          aria-label="Available dates"
        >
          {dateAvailability.map((date, index) => (
            <button
              key={index}
              type="button"
              role="option"
              disabled={!date.available}
              aria-selected={false}
              aria-disabled={!date.available}
              className={cn(
                "flex min-w-[100px] shrink-0 flex-col items-center gap-1 rounded-lg border px-3 py-2 text-center transition-colors focus:outline-none focus:ring-2 focus:ring-[#1e5631] focus:ring-offset-2",
                date.available
                  ? "border-gray-200 bg-white hover:border-[#1e5631]"
                  : "cursor-not-allowed border-gray-100 bg-gray-50 opacity-60"
              )}
            >
              <span className="text-xs font-medium text-gray-900">
                {formatDateRange(date.startDate, date.endDate)}
              </span>
              <span
                className={cn(
                  "text-xs",
                  date.available ? "text-[#1e5631]" : "text-gray-400"
                )}
              >
                {date.price
                  ? `SAR ${date.price.toLocaleString()}`
                  : "Check Price"}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
