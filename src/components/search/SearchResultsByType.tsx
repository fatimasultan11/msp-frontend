"use client";

import Link from "next/link";
import { AirplaneTakeoff, Car, ClockCountdown, MapPin, Mosque, SuitcaseSimple, Ticket } from "@phosphor-icons/react";
import { ResultsLayout } from "@/components/search/ResultsLayout";
import { AGENT_PACKAGE_DRAFTS } from "@/data/mock/agent";
import { FLIGHT_RESULTS } from "@/data/mock/flights";
import { TRANSFER_TYPES, TRANSPORT_ROUTES, TRANSPORT_VEHICLES } from "@/data/mock/transport";
import { ZIYARAH_TOURS } from "@/data/mock/ziyarah";
import type { SearchTabId } from "@/types";

interface SearchResultsByTypeProps {
  type: SearchTabId;
  location: string;
}

function formatPrice(value: number) {
  return `SAR ${value.toLocaleString()}`;
}

export function SearchResultsByType({ type, location }: SearchResultsByTypeProps) {
  if (type === "stays") {
    return <ResultsLayout />;
  }

  if (type === "flights") {
    return (
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="mb-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1e5631]">Flight search results</p>
          <h2 className="mt-2 text-2xl font-semibold text-gray-900">Available flights for your route</h2>
          <p className="mt-2 text-sm text-gray-600">
            Mock flight inventory with fare families, direct availability, and transparent bare-fare totals.
          </p>
        </div>
        <div className="space-y-4">
          {FLIGHT_RESULTS.map((flight) => (
            <article key={flight.id} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-lg font-semibold text-gray-900">
                    {flight.airline} • {flight.flightNumber}
                  </p>
                  <p className="mt-1 text-sm text-gray-600">
                    {flight.origin} {flight.departureTime} {"->"} {flight.destination} {flight.arrivalTime}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">Bare Fare Total</p>
                  <p className="text-2xl font-semibold text-gray-900">{formatPrice(flight.bareFareTotal)}</p>
                </div>
              </div>
              <div className="mt-4 grid gap-3 text-sm text-gray-700 sm:grid-cols-3">
                <div className="rounded-xl bg-[#f8fafb] p-3">
                  <p className="inline-flex items-center gap-2 font-medium text-gray-900">
                    <AirplaneTakeoff className="size-4 text-[#1e5631]" />
                    {flight.stops}
                  </p>
                  <p className="mt-1">{flight.duration}</p>
                </div>
                <div className="rounded-xl bg-[#f8fafb] p-3">
                  <p className="inline-flex items-center gap-2 font-medium text-gray-900">
                    <SuitcaseSimple className="size-4 text-[#1e5631]" />
                    Seats left
                  </p>
                  <p className="mt-1">{flight.seatsLeft}</p>
                </div>
                <div className="rounded-xl bg-[#f8fafb] p-3">
                  <p className="inline-flex items-center gap-2 font-medium text-gray-900">
                    <Ticket className="size-4 text-[#1e5631]" />
                    Fare family range
                  </p>
                  <p className="mt-1">
                    {formatPrice(flight.fareFamilies[0].price)} -{" "}
                    {formatPrice(flight.fareFamilies[flight.fareFamilies.length - 1].price)}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {flight.fareFamilies.map((fare) => (
                  <div key={fare.id} className="rounded-xl border border-gray-200 px-3 py-2 text-sm text-gray-700">
                    <span className="font-medium text-gray-900">{fare.label}</span> • {formatPrice(fare.price)}
                  </div>
                ))}
              </div>
              <div className="mt-5">
                <Link
                  href="/flights"
                  className="inline-flex rounded-xl bg-[#1e5631] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#1e5631]/90"
                >
                  Open flight module
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  if (type === "transport") {
    const routeCards = Object.values(TRANSPORT_ROUTES).flat();
    return (
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="mb-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1e5631]">Transport search results</p>
          <h2 className="mt-2 text-2xl font-semibold text-gray-900">Smart transport options</h2>
          <p className="mt-2 text-sm text-gray-600">
            Mock results include airport transfers, inter-city transfers, Hajj shuttles, and private hire options.
          </p>
        </div>
        <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            {routeCards.map((route) => (
              <article key={route.id} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-lg font-semibold text-gray-900">{route.label}</p>
                    <p className="mt-1 text-sm text-gray-600">
                      {route.pickup} {"->"} {route.dropoff}
                    </p>
                  </div>
                  <p className="text-xl font-semibold text-gray-900">{formatPrice(route.price)}</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-3 text-sm text-gray-700">
                  <span className="rounded-xl bg-[#f8fafb] px-3 py-2">{route.duration}</span>
                  <span className="rounded-xl bg-[#f8fafb] px-3 py-2">{route.distance}</span>
                </div>
              </article>
            ))}
          </div>
          <aside className="space-y-4">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900">Vehicle recommendations</h3>
              <div className="mt-4 space-y-3">
                {TRANSPORT_VEHICLES.map((vehicle) => (
                  <div key={vehicle.id} className="rounded-xl border border-gray-200 p-4">
                    <p className="font-medium text-gray-900">{vehicle.name}</p>
                    <p className="mt-1 text-sm text-gray-600">
                      {vehicle.capacity} passengers • {vehicle.luggageCapacity} bags • {formatPrice(vehicle.basePrice)}
                    </p>
                  </div>
                ))}
              </div>
              <Link
                href="/transport"
                className="mt-4 inline-flex rounded-xl bg-[#1e5631] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#1e5631]/90"
              >
                Open transport module
              </Link>
            </div>
          </aside>
        </div>
      </section>
    );
  }

  if (type === "umrah") {
    return (
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="mb-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1e5631]">Umrah package results</p>
          <h2 className="mt-2 text-2xl font-semibold text-gray-900">Curated packages matching your journey</h2>
          <p className="mt-2 text-sm text-gray-600">
            Bundle-oriented mock results for pilgrims searching from {location}.
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {AGENT_PACKAGE_DRAFTS.map((pkg) => (
            <article key={pkg.id} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1e5631]">{pkg.targetSegment}</p>
              <h3 className="mt-2 text-xl font-semibold text-gray-900">{pkg.name}</h3>
              <p className="mt-2 text-sm text-gray-600">{pkg.durationDays} day itinerary</p>
              <ul className="mt-4 space-y-2 text-sm text-gray-700">
                {pkg.inclusions.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
              <div className="mt-5 flex items-end justify-between">
                <div>
                  <p className="text-xs text-gray-500">From</p>
                  <p className="text-2xl font-semibold text-gray-900">{formatPrice(pkg.basePrice)}</p>
                </div>
                <Link
                  href="/umrah-packages"
                  className="rounded-xl bg-[#1e5631] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#1e5631]/90"
                >
                  View package
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="mb-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1e5631]">Activity search results</p>
        <h2 className="mt-2 text-2xl font-semibold text-gray-900">Guided activities and Ziyarah tours</h2>
        <p className="mt-2 text-sm text-gray-600">
          Discover mock spiritual and historical activity results connected to the Ziyarah content module.
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          {ZIYARAH_TOURS.map((tour) => (
            <article key={tour.id} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold text-gray-900">{tour.title}</p>
                  <p className="mt-1 text-sm text-gray-600">
                    {tour.city} • {tour.duration} • {tour.language}
                  </p>
                </div>
                <p className="text-xl font-semibold text-gray-900">{formatPrice(tour.price)}</p>
              </div>
              <p className="mt-3 text-sm text-gray-700">{tour.highlights.join(" • ")}</p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#f8fafb] px-3 py-2 text-sm text-gray-700">
                <ClockCountdown className="size-4 text-[#1e5631]" />
                {tour.reviews} reviews • Guide {tour.guideName}
              </div>
            </article>
          ))}
        </div>
        <aside className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900">Why these activity results matter</h3>
          <div className="mt-4 space-y-3 text-sm text-gray-700">
            <div className="rounded-xl bg-[#f8fafb] p-4">
              <p className="inline-flex items-center gap-2 font-medium text-gray-900">
                <Mosque className="size-4 text-[#1e5631]" />
                Spiritual content
              </p>
              <p className="mt-2">Manasik and guided spiritual content are part of the same search and discovery journey.</p>
            </div>
            <div className="rounded-xl bg-[#f8fafb] p-4">
              <p className="inline-flex items-center gap-2 font-medium text-gray-900">
                <MapPin className="size-4 text-[#1e5631]" />
                Destination aware
              </p>
              <p className="mt-2">Tours use city-aware metadata such as Makkah and Madinah to make discovery more relevant.</p>
            </div>
            <Link
              href="/ziyarah"
              className="inline-flex rounded-xl bg-[#1e5631] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#1e5631]/90"
            >
              Open activities module
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
