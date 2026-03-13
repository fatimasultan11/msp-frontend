"use client";

import { useMemo, useState } from "react";
import { BookOpenText, MapPinLine, Star } from "@phosphor-icons/react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { PortalCard } from "@/components/pilgrim/ui/PortalCard";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  MANASIK_GUIDE_SECTIONS,
  SPIRITUAL_RECOMMENDATIONS,
  ZIYARAH_CATEGORIES,
  ZIYARAH_TOURS,
} from "@/data/mock/ziyarah";
import type { ZiyarahCategory } from "@/types/ziyarah";

function formatPrice(value: number) {
  return `SAR ${value.toLocaleString()}`;
}

export default function ZiyarahPage() {
  const [activeCategory, setActiveCategory] = useState<ZiyarahCategory | "all">("all");
  const [selectedTourId, setSelectedTourId] = useState(ZIYARAH_TOURS[0].id);
  const [opsMode, setOpsMode] = useState<"normal" | "weather_fallback" | "capacity_overflow">("normal");
  const [disruptions, setDisruptions] = useState([
    {
      id: "zy-dis-1",
      tour: "Quba, Uhud & Seven Mosques Journey",
      status: "guide_delay",
      fallback: "backup_guide",
    },
    {
      id: "zy-dis-2",
      tour: "Makkah Sacred Sites Reflection Tour",
      status: "site_capacity_limit",
      fallback: "staggered_departure",
    },
  ]);

  const tours = useMemo(
    () =>
      activeCategory === "all"
        ? ZIYARAH_TOURS
        : ZIYARAH_TOURS.filter((tour) => tour.category === activeCategory),
    [activeCategory]
  );

  const selectedTour = useMemo(
    () => tours.find((tour) => tour.id === selectedTourId) ?? tours[0],
    [selectedTourId, tours]
  );

  function resolveDisruption(id: string, fallback: "backup_guide" | "staggered_departure" | "refund_credit") {
    setDisruptions((prev) =>
      prev.map((item) => (item.id === id ? { ...item, fallback, status: "resolved" } : item))
    );
  }

  return (
    <PageScaffold
      title="Ziyarah & Spiritual Content"
      description="Discover guided visits, practical manasik guidance, and curated spiritual recommendations for a meaningful journey."
    >
      <div className="space-y-4">
        <PortalCard
          title="Operational Fallback Mode"
          description="Simulate Ziyarah continuity controls for crowding, weather, and guide availability."
        >
          <div className="flex flex-wrap gap-2">
            {(["normal", "weather_fallback", "capacity_overflow"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setOpsMode(mode)}
                className={cn(
                  "rounded-md border px-3 py-1.5 text-xs font-medium",
                  opsMode === mode ? "border-[#1e5631] bg-[#1e5631] text-white" : "border-gray-200 text-gray-700"
                )}
              >
                {mode}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-gray-600">
            {opsMode === "normal"
              ? "Normal departures and standard guide assignment."
              : opsMode === "weather_fallback"
                ? "Weather fallback active: indoor alternatives and shortened routes."
                : "Capacity overflow mode: staggered departures and overflow waitlist enabled."}
          </p>
        </PortalCard>

        <PortalCard
          title="Tour Catalog"
          description="Filter by category and explore available guided Ziyarah tours."
        >
          <div className="mb-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium",
                activeCategory === "all"
                  ? "border-[#1e5631] bg-[#1e5631] text-white"
                  : "border-gray-200 text-gray-700"
              )}
            >
              All Tours
            </button>
            {ZIYARAH_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-medium",
                  activeCategory === category.id
                    ? "border-[#1e5631] bg-[#1e5631] text-white"
                    : "border-gray-200 text-gray-700"
                )}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="grid gap-3 lg:grid-cols-2">
            {tours.map((tour) => {
              const selected = selectedTour?.id === tour.id;
              return (
                <button
                  key={tour.id}
                  type="button"
                  onClick={() => setSelectedTourId(tour.id)}
                  className={cn(
                    "rounded-xl border p-4 text-left transition-colors",
                    selected ? "border-[#1e5631] bg-[#1e5631]/5" : "border-gray-200 bg-white"
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-gray-900">{tour.title}</p>
                    <span className="text-sm font-semibold text-gray-900">{formatPrice(tour.price)}</span>
                  </div>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-gray-600">
                    <MapPinLine className="size-3.5" aria-hidden="true" />
                    {tour.city} • {tour.duration} • {tour.language}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-gray-700">
                    <Star className="size-3.5 text-[#c9a86c]" weight="fill" aria-hidden="true" />
                    {tour.rating} ({tour.reviews} reviews)
                  </p>
                </button>
              );
            })}
          </div>
        </PortalCard>

        {selectedTour ? (
          <PortalCard
            title="Tour Detail"
            description="Detailed highlights for the selected guided experience."
          >
            <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
              <div className="space-y-2">
                <h3 className="text-base font-semibold text-gray-900">{selectedTour.title}</h3>
                <p className="text-xs text-gray-600">
                  Guide: {selectedTour.guideName} • Language: {selectedTour.language}
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {selectedTour.highlights.map((highlight) => (
                    <div
                      key={highlight}
                      className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-700"
                    >
                      {highlight}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col justify-between gap-2 rounded-lg border border-gray-200 bg-white p-3">
                <p className="text-xs text-gray-500">From</p>
                <p className="text-xl font-bold text-gray-900">{formatPrice(selectedTour.price)}</p>
                <Button className="rounded-lg bg-[#1e5631] text-white hover:bg-[#1e5631]/90">
                  Reserve Tour
                </Button>
              </div>
            </div>
          </PortalCard>
        ) : null}

        <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
          <PortalCard
            title="Manasik Guide"
            description="Step-by-step support for each stage of pilgrimage."
          >
            <div className="space-y-2">
              {MANASIK_GUIDE_SECTIONS.map((section) => (
                <article key={section.id} className="rounded-lg border border-gray-200 p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-gray-900">{section.title}</h3>
                    <span className="rounded-full bg-[#c9a86c]/20 px-2 py-0.5 text-[11px] font-medium text-[#8a6b34]">
                      {section.phase}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-gray-600">{section.summary}</p>
                  <ul className="mt-2 space-y-1 text-xs text-gray-700">
                    {section.actions.map((action) => (
                      <li key={action} className="inline-flex items-center gap-1">
                        <BookOpenText className="size-3.5 text-[#1e5631]" aria-hidden="true" />
                        {action}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </PortalCard>

          <PortalCard
            title="Spiritual Recommendations"
            description="Personalized reading and reflection blocks."
          >
            <div className="space-y-2">
              {SPIRITUAL_RECOMMENDATIONS.map((recommendation) => (
                <article key={recommendation.id} className="rounded-lg border border-gray-200 p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-gray-900">{recommendation.title}</p>
                    <span className="rounded-full bg-[#1e5631]/10 px-2 py-0.5 text-[11px] font-medium text-[#1e5631]">
                      {recommendation.type}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-gray-600">
                    Audience: {recommendation.audience} • {recommendation.readTime}
                  </p>
                </article>
              ))}
            </div>
          </PortalCard>
        </div>

        <PortalCard
          title="Ziyarah Disruption Queue"
          description="Operational fallback decisions for guide, capacity, and route interruptions."
        >
          <div className="space-y-2">
            {disruptions.map((item) => (
              <article key={item.id} className="rounded-lg border border-gray-200 p-3 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-medium text-gray-900">{item.tour}</p>
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-700">{item.status}</span>
                </div>
                <p className="mt-1 text-xs text-gray-600">Current fallback: {item.fallback}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 rounded-md text-xs"
                    onClick={() => resolveDisruption(item.id, "backup_guide")}
                  >
                    Backup Guide
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 rounded-md text-xs"
                    onClick={() => resolveDisruption(item.id, "staggered_departure")}
                  >
                    Stagger Departures
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 rounded-md text-xs"
                    onClick={() => resolveDisruption(item.id, "refund_credit")}
                  >
                    Offer Credit
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </PortalCard>
      </div>
    </PageScaffold>
  );
}
