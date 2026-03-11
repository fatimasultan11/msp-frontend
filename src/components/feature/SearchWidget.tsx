"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Bed,
  Airplane,
  Car,
  Mosque,
  Star,
  MagnifyingGlass,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { SearchTabId } from "@/types";

const TABS: { id: SearchTabId; label: string; icon: React.ElementType }[] = [
  { id: "stays", label: "Stays", icon: Bed },
  { id: "flights", label: "Flights", icon: Airplane },
  { id: "transport", label: "Transport", icon: Car },
  { id: "umrah", label: "Umrah Packages", icon: Mosque },
  { id: "activities", label: "Activities", icon: Star },
];

export function SearchWidget({ className }: { className?: string }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<SearchTabId>("stays");

  const handleSearch = () => {
    router.push(`/search?type=${activeTab}`);
  };

  return (
    <div
      className={cn(
        "w-full max-w-4xl rounded-lg border border-border bg-card/95 p-4 shadow-lg backdrop-blur sm:p-5",
        className
      )}
    >
      <div className="mb-4 flex w-full flex-wrap gap-0 border-b border-border">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={cn(
              "flex items-center gap-1.5 border-b-2 border-transparent px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
              activeTab === id &&
                "border-[var(--madinah-gold)] bg-[var(--madinah-gold)]/15 text-foreground"
            )}
          >
            <Icon className="size-4" weight="duotone" />
            {label}
          </button>
        ))}
      </div>
      {activeTab === "stays" && <StaysForm onSearch={handleSearch} />}
      {activeTab === "flights" && <FlightsForm onSearch={handleSearch} />}
      {activeTab === "transport" && <TransportForm onSearch={handleSearch} />}
      {activeTab === "umrah" && <UmrahForm onSearch={handleSearch} />}
      {activeTab === "activities" && <ActivitiesForm onSearch={handleSearch} />}
    </div>
  );
}

function StaysForm({ onSearch }: { onSearch: () => void }) {
  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="min-w-[140px] flex-1">
        <label className="mb-1 block text-xs text-muted-foreground">Stays/Places</label>
        <Input placeholder="Riyadh, Saudi Arabia" defaultValue="Riyadh, Saudi Arabia" />
      </div>
      <div className="w-[120px]">
        <label className="mb-1 block text-xs text-muted-foreground">Date From</label>
        <Input placeholder="Thu, 5 Feb" />
      </div>
      <div className="w-[120px]">
        <label className="mb-1 block text-xs text-muted-foreground">Date To</label>
        <Input placeholder="Thu, 5 Feb" />
      </div>
      <div className="min-w-[160px] flex-1">
        <label className="mb-1 block text-xs text-muted-foreground">No. of People</label>
        <Input placeholder="1 Room, 2 Adults, 0 Child" defaultValue="1 Room, 2 Adults, 0 Child" />
      </div>
      <Button onClick={onSearch} className="bg-[var(--madinah-gold)] hover:opacity-90" size="lg">
        <MagnifyingGlass className="size-4" weight="bold" />
        Search
      </Button>
    </div>
  );
}

function FlightsForm({ onSearch }: { onSearch: () => void }) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-[140px] flex-1">
          <label className="mb-1 block text-xs text-muted-foreground">Takeoff From</label>
          <Input placeholder="Country / City / Airport" />
        </div>
        <div className="min-w-[140px] flex-1">
          <label className="mb-1 block text-xs text-muted-foreground">Takeoff In</label>
          <Input placeholder="Country / City / Airport" />
        </div>
        <div className="w-[120px]">
          <label className="mb-1 block text-xs text-muted-foreground">Depart</label>
          <Input placeholder="Add Date" />
        </div>
        <div className="w-[120px]">
          <label className="mb-1 block text-xs text-muted-foreground">Return</label>
          <Input placeholder="Add Date" />
        </div>
        <div className="min-w-[140px]">
          <label className="mb-1 block text-xs text-muted-foreground">Travelers / Cabin</label>
          <Input placeholder="1 Adult, Economy" defaultValue="1 Adult, Economy" />
        </div>
        <Button onClick={onSearch} className="bg-[var(--madinah-gold)] hover:opacity-90" size="lg">
          <MagnifyingGlass className="size-4" weight="bold" />
          Search
        </Button>
      </div>
      <div className="flex gap-4 text-sm">
        <label className="flex items-center gap-2">
          <input type="radio" name="trip" className="rounded-full" />
          One Way
        </label>
        <label className="flex items-center gap-2">
          <input type="radio" name="trip" defaultChecked className="rounded-full" />
          Two Way
        </label>
        <label className="flex items-center gap-2">
          <input type="radio" name="trip" className="rounded-full" />
          Multi City
        </label>
      </div>
    </div>
  );
}

function TransportForm({ onSearch }: { onSearch: () => void }) {
  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="min-w-[160px] flex-1">
        <label className="mb-1 block text-xs text-muted-foreground">Pickup Location</label>
        <Input placeholder="Airport / Station" />
      </div>
      <div className="w-[120px]">
        <label className="mb-1 block text-xs text-muted-foreground">Pickup Date</label>
        <Input placeholder="Add Date" />
      </div>
      <div className="w-[100px]">
        <label className="mb-1 block text-xs text-muted-foreground">Time</label>
        <Input placeholder="Pickup Time" />
      </div>
      <div className="w-[120px]">
        <label className="mb-1 block text-xs text-muted-foreground">Drop off Date</label>
        <Input placeholder="Add Date" />
      </div>
      <div className="w-[100px]">
        <label className="mb-1 block text-xs text-muted-foreground">Time</label>
        <Input placeholder="Pickup Time" />
      </div>
      <Button onClick={onSearch} className="bg-[var(--madinah-gold)] hover:opacity-90" size="lg">
        <MagnifyingGlass className="size-4" weight="bold" />
        Search
      </Button>
    </div>
  );
}

function UmrahForm({ onSearch }: { onSearch: () => void }) {
  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="min-w-[280px] flex-1">
        <label className="mb-1 block text-xs text-muted-foreground">Your Location</label>
        <Input placeholder="Departure Country / City / Airport" />
      </div>
      <Button onClick={onSearch} className="bg-[var(--madinah-gold)] hover:opacity-90" size="lg">
        <MagnifyingGlass className="size-4" weight="bold" />
        Search
      </Button>
    </div>
  );
}

function ActivitiesForm({ onSearch }: { onSearch: () => void }) {
  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="min-w-[140px] flex-1">
        <label className="mb-1 block text-xs text-muted-foreground">Location</label>
        <Input placeholder="Choose City" />
      </div>
      <div className="w-[120px]">
        <label className="mb-1 block text-xs text-muted-foreground">Date</label>
        <Input placeholder="Select Date" />
      </div>
      <div className="min-w-[120px]">
        <label className="mb-1 block text-xs text-muted-foreground">No of Travelers</label>
        <Input placeholder="No of People" />
      </div>
      <Button onClick={onSearch} className="bg-[var(--madinah-gold)] hover:opacity-90" size="lg">
        <MagnifyingGlass className="size-4" weight="bold" />
        Search
      </Button>
    </div>
  );
}
