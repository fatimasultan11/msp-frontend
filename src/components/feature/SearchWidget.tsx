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
import { useTranslations } from "@/lib/i18n/useTranslations";
import { cn } from "@/lib/utils";
import type { SearchTabId } from "@/types";

const TABS: { id: SearchTabId; key: "search.tab.stays" | "search.tab.flights" | "search.tab.transport" | "search.tab.umrah" | "search.tab.activities"; icon: React.ElementType }[] = [
  { id: "stays", key: "search.tab.stays", icon: Bed },
  { id: "flights", key: "search.tab.flights", icon: Airplane },
  { id: "transport", key: "search.tab.transport", icon: Car },
  { id: "umrah", key: "search.tab.umrah", icon: Mosque },
  { id: "activities", key: "search.tab.activities", icon: Star },
];

export function SearchWidget({ className }: { className?: string }) {
  const router = useRouter();
  const { t } = useTranslations();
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
        {TABS.map(({ id, key, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={cn(
              "flex items-center gap-1.5 border-b-2 border-transparent px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
              activeTab === id &&
                "border-[var(--madinah-green)] bg-[var(--madinah-gold)]/15 text-foreground"
            )}
          >
            <Icon className="size-4" weight="duotone" />
            {t(key)}
          </button>
        ))}
      </div>
      {/* Fixed min-height so UI stays consistent when switching tabs */}
      <div className="min-h-[88px] w-full">
        {activeTab === "stays" && <StaysForm onSearch={handleSearch} t={t} />}
        {activeTab === "flights" && <FlightsForm onSearch={handleSearch} t={t} />}
        {activeTab === "transport" && <TransportForm onSearch={handleSearch} t={t} />}
        {activeTab === "umrah" && <UmrahForm onSearch={handleSearch} t={t} />}
        {activeTab === "activities" && <ActivitiesForm onSearch={handleSearch} t={t} />}
      </div>
    </div>
  );
}

type T = (key: string) => string;

function StaysForm({ onSearch, t }: { onSearch: () => void; t: T }) {
  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="min-w-[140px] flex-1">
        <label className="mb-1 block text-xs text-muted-foreground">{t("search.staysPlaces")}</label>
        <Input placeholder="Riyadh, Saudi Arabia" defaultValue="Riyadh, Saudi Arabia" />
      </div>
      <div className="w-[120px]">
        <label className="mb-1 block text-xs text-muted-foreground">{t("search.dateFrom")}</label>
        <Input placeholder="Thu, 5 Feb" />
      </div>
      <div className="w-[120px]">
        <label className="mb-1 block text-xs text-muted-foreground">{t("search.dateTo")}</label>
        <Input placeholder="Thu, 5 Feb" />
      </div>
      <div className="min-w-[160px] flex-1">
        <label className="mb-1 block text-xs text-muted-foreground">{t("search.noOfPeople")}</label>
        <Input placeholder="1 Room, 2 Adults, 0 Child" defaultValue="1 Room, 2 Adults, 0 Child" />
      </div>
      <Button onClick={onSearch} className="bg-[var(--madinah-gold)] text-foreground hover:opacity-90" size="lg">
        <MagnifyingGlass className="size-4" weight="bold" />
        {t("search.button")}
      </Button>
    </div>
  );
}

function FlightsForm({ onSearch, t }: { onSearch: () => void; t: T }) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-[140px] flex-1">
          <label className="mb-1 block text-xs text-muted-foreground">{t("search.takeoffFrom")}</label>
          <Input placeholder="Riyadh, Saudi Arabia" />
        </div>
        <div className="min-w-[140px] flex-1">
          <label className="mb-1 block text-xs text-muted-foreground">{t("search.takeoffIn")}</label>
          <Input placeholder="Doha, Qatar" />
        </div>
        <div className="w-[120px]">
          <label className="mb-1 block text-xs text-muted-foreground">{t("search.dateFrom")}</label>
          <Input placeholder="Thu, 4 Feb" />
        </div>
        <div className="w-[120px]">
          <label className="mb-1 block text-xs text-muted-foreground">{t("search.dateTo")}</label>
          <Input placeholder="Thu, 4 Feb" />
        </div>
        <div className="min-w-[140px]">
          <label className="mb-1 block text-xs text-muted-foreground">{t("search.noOfPeople")}</label>
          <Input placeholder="1 Room, 2 Adults, 0 Child" defaultValue="1 Room, 2 Adults, 0 Child" />
        </div>
        <Button onClick={onSearch} className="bg-[var(--madinah-gold)] text-foreground hover:opacity-90" size="lg">
          <MagnifyingGlass className="size-4" weight="bold" />
          {t("search.button")}
        </Button>
      </div>
    </div>
  );
}

function TransportForm({ onSearch, t }: { onSearch: () => void; t: T }) {
  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="min-w-[160px] flex-1">
        <label className="mb-1 block text-xs text-muted-foreground">{t("search.pickupLocation")}</label>
        <Input placeholder="Airport / Station" />
      </div>
      <div className="w-[120px]">
        <label className="mb-1 block text-xs text-muted-foreground">{t("search.pickupDate")}</label>
        <Input placeholder="Add Date" />
      </div>
      <div className="w-[100px]">
        <label className="mb-1 block text-xs text-muted-foreground">{t("search.time")}</label>
        <Input placeholder="Time" />
      </div>
      <div className="w-[120px]">
        <label className="mb-1 block text-xs text-muted-foreground">{t("search.dropoffDate")}</label>
        <Input placeholder="Add Date" />
      </div>
      <div className="w-[100px]">
        <label className="mb-1 block text-xs text-muted-foreground">{t("search.time")}</label>
        <Input placeholder="Time" />
      </div>
      <Button onClick={onSearch} className="bg-[var(--madinah-gold)] text-foreground hover:opacity-90" size="lg">
        <MagnifyingGlass className="size-4" weight="bold" />
        {t("search.button")}
      </Button>
    </div>
  );
}

function UmrahForm({ onSearch, t }: { onSearch: () => void; t: T }) {
  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="min-w-[280px] flex-1">
        <label className="mb-1 block text-xs text-muted-foreground">{t("search.yourLocation")}</label>
        <Input placeholder="Departure Country / City / Airport" />
      </div>
      <Button onClick={onSearch} className="bg-[var(--madinah-gold)] text-foreground hover:opacity-90" size="lg">
        <MagnifyingGlass className="size-4" weight="bold" />
        {t("search.button")}
      </Button>
    </div>
  );
}

function ActivitiesForm({ onSearch, t }: { onSearch: () => void; t: T }) {
  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="min-w-[140px] flex-1">
        <label className="mb-1 block text-xs text-muted-foreground">{t("search.location")}</label>
        <Input placeholder="Choose City" />
      </div>
      <div className="w-[120px]">
        <label className="mb-1 block text-xs text-muted-foreground">{t("search.selectDate")}</label>
        <Input placeholder="Select Date" />
      </div>
      <div className="min-w-[120px]">
        <label className="mb-1 block text-xs text-muted-foreground">{t("search.noOfTravelers")}</label>
        <Input placeholder="No of People" />
      </div>
      <Button onClick={onSearch} className="bg-[var(--madinah-gold)] text-foreground hover:opacity-90" size="lg">
        <MagnifyingGlass className="size-4" weight="bold" />
        {t("search.button")}
      </Button>
    </div>
  );
}
