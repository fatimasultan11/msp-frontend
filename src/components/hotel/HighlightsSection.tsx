"use client";

import {
  SwimmingPool,
  Car,
  Coffee,
  ForkKnife,
  Barbell,
  BellSimple,
  Clock,
  Sparkle,
  Taxi,
  Desk,
} from "@phosphor-icons/react";
import { SectionHeader } from "./ui";
import { cn } from "@/lib/utils";

interface HighlightsSectionProps {
  highlights: string[];
}

const HIGHLIGHT_ICONS: Record<string, React.ElementType> = {
  "Outdoor Pool": SwimmingPool,
  "Free Parking": Car,
  Breakfast: Coffee,
  Restaurants: ForkKnife,
  Gym: Barbell,
  "Room Service": BellSimple,
  "Hourly Availability": Clock,
  "Fitness Center": Sparkle,
  "Shuttle Service": Taxi,
  "24-Hour Front Desk": Desk,
};

const MAX_HIGHLIGHTS = 10;

export function HighlightsSection({ highlights }: HighlightsSectionProps) {
  const visibleHighlights = highlights.slice(0, MAX_HIGHLIGHTS);

  return (
    <section className="space-y-4" aria-labelledby="highlights-heading">
      <SectionHeader id="highlights-heading" title="Highlights" />

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {visibleHighlights.map((highlight) => {
          const Icon = HIGHLIGHT_ICONS[highlight] || Sparkle;

          return (
            <li
              key={highlight}
              className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 bg-white p-3 text-center"
            >
              <Icon
                className="size-5 text-gray-600"
                aria-hidden="true"
              />
              <span className="text-xs text-gray-700">{highlight}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
