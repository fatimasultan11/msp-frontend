"use client";

import { MapPin, Calendar, Users, MagnifyingGlass, CaretDown } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import type { SearchTabId } from "@/types";

interface SearchBarStickyProps {
  type: SearchTabId;
  location: string;
  checkin: string;
  checkout: string;
  guests: number;
  rooms: number;
  className?: string;
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "Select date";
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  } catch {
    return "Select date";
  }
}

interface SearchFieldProps {
  icon: React.ElementType;
  label: string;
  value: React.ReactNode;
  hasDropdown?: boolean;
  className?: string;
  onClick?: () => void;
}

function SearchField({
  icon: Icon,
  label,
  value,
  hasDropdown = false,
  className,
  onClick,
}: SearchFieldProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex items-center gap-2.5 rounded-lg border border-gray-300 bg-white px-3 py-2 text-left transition-colors hover:border-gray-400 focus:border-[#1e5631] focus:outline-none focus:ring-1 focus:ring-[#1e5631]",
        className
      )}
      aria-label={`${label}: ${typeof value === 'string' ? value : ''}`}
    >
      <Icon className="size-5 shrink-0 text-gray-400" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <span className="block text-[10px] text-gray-500">{label}</span>
        <span className="block truncate text-sm font-medium text-gray-900">
          {value}
        </span>
      </div>
      {hasDropdown && (
        <CaretDown className="size-4 shrink-0 text-gray-400" aria-hidden="true" />
      )}
    </button>
  );
}

export function SearchBarSticky({
  type,
  location,
  checkin,
  checkout,
  guests,
  rooms,
  className,
}: SearchBarStickyProps) {
  const searchTypeLabel =
    type === "flights"
      ? "Flights"
      : type === "transport"
        ? "Transport"
        : type === "umrah"
          ? "Umrah Packages"
          : type === "activities"
            ? "Activities"
            : "Stays";

  return (
    <div
      className={cn(
        "sticky top-[68px] z-40 border-b border-gray-200 bg-white py-3",
        className
      )}
      role="search"
      aria-label="Modify search"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-2 hidden lg:flex">
          <span className="rounded-full bg-[#1e5631]/10 px-3 py-1 text-xs font-medium text-[#1e5631]">
            Showing {searchTypeLabel} results
          </span>
        </div>
        {/* Mobile: Simplified single row */}
        <div className="flex items-center gap-2 lg:hidden">
          <SearchField
            icon={MapPin}
            label="Going to"
            value={location || "Select destination"}
            className="flex-1"
          />
          <button
            type="button"
            className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-[#c9a86c] text-white transition-colors hover:bg-[#c9a86c]/90 focus:outline-none focus:ring-2 focus:ring-[#c9a86c] focus:ring-offset-2"
            aria-label="Search"
          >
            <MagnifyingGlass className="size-5" weight="bold" aria-hidden="true" />
          </button>
        </div>

        {/* Desktop: Full search bar */}
        <div className="hidden items-center gap-2 lg:flex">
          <SearchField
            icon={MapPin}
            label="Going to"
            value={location || "Select destination"}
            className="min-w-[200px] flex-[2]"
          />

          <SearchField
            icon={Calendar}
            label="Dates"
            value={
              <span className="flex items-center gap-1">
                <span>{formatDate(checkin)}</span>
                <span className="text-gray-400">-</span>
                <span>{formatDate(checkout)}</span>
              </span>
            }
            hasDropdown
            className="min-w-[220px]"
          />

          <SearchField
            icon={Users}
            label="Travelers"
            value={`${guests} traveler${guests !== 1 ? "s" : ""}, ${rooms} room${rooms !== 1 ? "s" : ""}`}
            hasDropdown
            className="min-w-[180px]"
          />

          <button
            type="button"
            className="flex size-[52px] shrink-0 items-center justify-center rounded-lg bg-[#c9a86c] text-white transition-colors hover:bg-[#c9a86c]/90 focus:outline-none focus:ring-2 focus:ring-[#c9a86c] focus:ring-offset-2"
            aria-label="Search"
          >
            <MagnifyingGlass className="size-5" weight="bold" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
