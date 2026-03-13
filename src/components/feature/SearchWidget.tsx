"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Bed,
  AirplaneTilt,
  Car,
  Mosque,
  MapPin,
  MagnifyingGlass,
  CaretDown,
} from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import type { SearchTabId } from "@/types";

const TABS: { id: SearchTabId; label: string; icon: React.ElementType }[] = [
  { id: "stays", label: "Stays", icon: Bed },
  { id: "flights", label: "Flights", icon: AirplaneTilt },
  { id: "transport", label: "Transport", icon: Car },
  { id: "umrah", label: "Umrah Packages", icon: Mosque },
  { id: "activities", label: "Activities", icon: MapPin },
];

interface SearchFormData {
  location: string;
  checkin: string;
  checkout: string;
  guests: number;
  rooms: number;
}

const DEFAULT_SEARCH_BY_TAB: Record<SearchTabId, SearchFormData> = {
  stays: {
    location: "Riyadh, Saudi Arabia",
    checkin: "2026-02-05",
    checkout: "2026-02-08",
    guests: 2,
    rooms: 1,
  },
  flights: {
    location: "Cairo to Jeddah",
    checkin: "2026-02-05",
    checkout: "2026-02-12",
    guests: 2,
    rooms: 1,
  },
  transport: {
    location: "Jeddah Airport",
    checkin: "2026-02-05",
    checkout: "2026-02-05",
    guests: 5,
    rooms: 1,
  },
  umrah: {
    location: "Cairo, Egypt",
    checkin: "2026-02-05",
    checkout: "2026-02-12",
    guests: 2,
    rooms: 1,
  },
  activities: {
    location: "Madinah",
    checkin: "2026-02-06",
    checkout: "2026-02-06",
    guests: 2,
    rooms: 1,
  },
};

export function SearchWidget({ className }: { className?: string }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<SearchTabId>("stays");

  const handleSearch = () => {
    const formData = DEFAULT_SEARCH_BY_TAB[activeTab];
    const params = new URLSearchParams({
      type: activeTab,
      location: formData.location,
      checkin: formData.checkin,
      checkout: formData.checkout,
      guests: String(formData.guests),
      rooms: String(formData.rooms),
    });
    router.push(`/search?${params.toString()}`);
  };

  return (
    <div
      className={cn("mx-auto w-[1232px] bg-white shadow-xl", className)}
      style={{ 
        height: '251px', 
        borderRadius: '17px' 
      }}
    >
      {/* Tabs */}
      <div className="flex border-b border-gray-100 px-6">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={cn(
              "flex items-center gap-2 px-5 py-5 text-sm font-medium transition-colors border-b-[3px] -mb-[1px]",
              activeTab === id
                ? "border-[#c9a86c] text-[#c9a86c]"
                : "border-transparent text-[#1a1a1a] hover:text-[#1e5631]"
            )}
          >
            <Icon className="size-5" weight={activeTab === id ? "fill" : "regular"} />
            {label}
          </button>
        ))}
      </div>

      {/* Search Form */}
      <div className="px-6 py-8">
        {activeTab === "stays" && <StaysForm onSearch={handleSearch} />}
        {activeTab === "flights" && <FlightsForm onSearch={handleSearch} />}
        {activeTab === "transport" && <TransportForm onSearch={handleSearch} />}
        {activeTab === "umrah" && <UmrahForm onSearch={handleSearch} />}
        {activeTab === "activities" && <ActivitiesForm onSearch={handleSearch} />}
      </div>
    </div>
  );
}

// Floating label input field component
function FloatingField({ 
  label, 
  value, 
  className 
}: { 
  label: string; 
  value: string; 
  className?: string 
}) {
  return (
    <div className={cn("relative", className)}>
      {/* Floating label */}
      <span className="absolute -top-2.5 left-3 bg-white px-1 text-[11px] text-gray-500 z-10">
        {label}
      </span>
      {/* Field */}
      <button
        type="button"
        className="flex h-[52px] w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-4 text-left text-[14px] text-[#1a1a1a] transition hover:border-gray-400"
      >
        <span>{value}</span>
        <CaretDown className="size-4 text-gray-400 flex-shrink-0 ml-2" />
      </button>
    </div>
  );
}

function StaysForm({ onSearch }: { onSearch: () => void }) {
  return (
    <div className="flex items-center gap-4">
      <FloatingField
        label="Stays / Places"
        value={DEFAULT_SEARCH_BY_TAB.stays.location}
        className="flex-[2] min-w-0"
      />
      <FloatingField
        label="Date From"
        value="Thu, 5 Feb"
        className="flex-1 min-w-0"
      />
      <FloatingField
        label="Date To"
        value="Sun, 8 Feb"
        className="flex-1 min-w-0"
      />
      <FloatingField
        label="No. of People"
        value="1 Room, 2 Adults, 0 Child"
        className="flex-[2] min-w-0"
      />
      <button
        onClick={onSearch}
        className="flex h-[52px] items-center justify-center gap-2 rounded-lg bg-[#c9a86c] px-10 font-medium text-white transition-opacity hover:opacity-90 flex-shrink-0"
      >
        <MagnifyingGlass className="size-4" weight="bold" />
        Search
      </button>
    </div>
  );
}

function FlightsForm({ onSearch }: { onSearch: () => void }) {
  return (
    <div className="flex items-center gap-4">
      <FloatingField
        label="From"
        value="Cairo, Egypt"
        className="flex-[1.5] min-w-0"
      />
      <FloatingField
        label="To"
        value="Jeddah, Saudi Arabia"
        className="flex-[1.5] min-w-0"
      />
      <FloatingField
        label="Departure"
        value="Thu, 5 Feb"
        className="flex-1 min-w-0"
      />
      <FloatingField
        label="Return"
        value="Thu, 12 Feb"
        className="flex-1 min-w-0"
      />
      <FloatingField
        label="Passengers"
        value="2 Adults, 0 Child"
        className="flex-[1.5] min-w-0"
      />
      <button
        onClick={onSearch}
        className="flex h-[52px] items-center justify-center gap-2 rounded-lg bg-[#c9a86c] px-10 font-medium text-white transition-opacity hover:opacity-90 flex-shrink-0"
      >
        <MagnifyingGlass className="size-4" weight="bold" />
        Search
      </button>
    </div>
  );
}

function TransportForm({ onSearch }: { onSearch: () => void }) {
  return (
    <div className="flex items-center gap-4">
      <FloatingField
        label="Pickup Location"
        value="Jeddah Airport"
        className="flex-[1.5] min-w-0"
      />
      <FloatingField
        label="Pickup Date"
        value="Thu, 5 Feb"
        className="flex-1 min-w-0"
      />
      <FloatingField
        label="Time"
        value="10:30 AM"
        className="flex-1 min-w-0"
      />
      <FloatingField
        label="Drop-off"
        value="Makkah Hotel Zone"
        className="flex-1 min-w-0"
      />
      <FloatingField
        label="Travelers"
        value="5 People, 4 Bags"
        className="flex-1 min-w-0"
      />
      <button
        onClick={onSearch}
        className="flex h-[52px] items-center justify-center gap-2 rounded-lg bg-[#c9a86c] px-10 font-medium text-white transition-opacity hover:opacity-90 flex-shrink-0"
      >
        <MagnifyingGlass className="size-4" weight="bold" />
        Search
      </button>
    </div>
  );
}

function UmrahForm({ onSearch }: { onSearch: () => void }) {
  return (
    <div className="flex items-center gap-4">
      <FloatingField
        label="Your Location"
        value="Cairo, Egypt"
        className="flex-1 min-w-0"
      />
      <FloatingField
        label="Travel Window"
        value="5 Feb - 12 Feb"
        className="flex-1 min-w-0"
      />
      <FloatingField
        label="Pilgrims"
        value="2 Adults"
        className="flex-1 min-w-0"
      />
      <button
        onClick={onSearch}
        className="flex h-[52px] items-center justify-center gap-2 rounded-lg bg-[#c9a86c] px-10 font-medium text-white transition-opacity hover:opacity-90 flex-shrink-0"
      >
        <MagnifyingGlass className="size-4" weight="bold" />
        Search
      </button>
    </div>
  );
}

function ActivitiesForm({ onSearch }: { onSearch: () => void }) {
  return (
    <div className="flex items-center gap-4">
      <FloatingField
        label="Location"
        value="Madinah"
        className="flex-[1.5] min-w-0"
      />
      <FloatingField
        label="Select Date"
        value="Fri, 6 Feb"
        className="flex-1 min-w-0"
      />
      <FloatingField
        label="No. of Travelers"
        value="2 Travelers"
        className="flex-1 min-w-0"
      />
      <button
        onClick={onSearch}
        className="flex h-[52px] items-center justify-center gap-2 rounded-lg bg-[#c9a86c] px-10 font-medium text-white transition-opacity hover:opacity-90 flex-shrink-0"
      >
        <MagnifyingGlass className="size-4" weight="bold" />
        Search
      </button>
    </div>
  );
}
