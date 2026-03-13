"use client";

import { useEffect, useMemo, useState } from "react";
import { AirplaneInFlight, SuitcaseRolling, Users } from "@phosphor-icons/react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { PortalCard } from "@/components/pilgrim/ui/PortalCard";
import { ErrorState } from "@/components/pilgrim/ui/PageStates";
import { Button } from "@/components/ui/button";
import { FLIGHT_ANCILLARIES, FLIGHT_RESULTS } from "@/data/mock/flights";
import {
  createFlightCheckoutDraft,
  getFlightDisruptionCases,
  resolveFlightDisruption,
} from "@/lib/mock-services";
import type { FareFamilyId } from "@/types/flight";
import { cn } from "@/lib/utils";

function formatPrice(value: number) {
  return `SAR ${value.toLocaleString()}`;
}

export default function FlightsPage() {
  const [selectedFlightId, setSelectedFlightId] = useState<string>(FLIGHT_RESULTS[0].id);
  const [selectedFare, setSelectedFare] = useState<FareFamilyId>("basic");
  const [selectedAncillaries, setSelectedAncillaries] = useState<string[]>([]);
  const [travelers, setTravelers] = useState(2);
  const [isDrafting, setIsDrafting] = useState(false);
  const [draftMessage, setDraftMessage] = useState<string | null>(null);
  const [draftError, setDraftError] = useState<string | null>(null);
  const [fallbackMode, setFallbackMode] = useState<"normal" | "queue_only" | "manual_desk">("normal");
  const [disruptions, setDisruptions] = useState<Array<{ id: string; type: string; status: string; fallback: string }>>([]);
  const [resolvingCaseId, setResolvingCaseId] = useState<string | null>(null);

  const selectedFlight =
    FLIGHT_RESULTS.find((flight) => flight.id === selectedFlightId) ?? FLIGHT_RESULTS[0];
  const selectedFareFamily =
    selectedFlight.fareFamilies.find((fare) => fare.id === selectedFare) ??
    selectedFlight.fareFamilies[0];

  const ancillariesTotal = useMemo(
    () =>
      FLIGHT_ANCILLARIES.filter((item) => selectedAncillaries.includes(item.id)).reduce(
        (sum, item) => sum + item.price,
        0
      ),
    [selectedAncillaries]
  );

  const perTravelerTotal = selectedFareFamily.price + ancillariesTotal;
  const grandTotal = perTravelerTotal * travelers;

  useEffect(() => {
    async function loadDisruptions() {
      const rows = await getFlightDisruptionCases();
      setDisruptions(rows);
    }
    void loadDisruptions();
  }, []);

  function onToggleAncillary(id: string) {
    setSelectedAncillaries((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  async function onContinue() {
    setDraftError(null);
    setDraftMessage(null);
    setIsDrafting(true);
    try {
      const draft = await createFlightCheckoutDraft({
        flightId: selectedFlight.id,
        fareId: selectedFareFamily.id,
        ancillaryIds: selectedAncillaries,
        travelers,
      });
      setDraftMessage(
        `Draft ${draft.draftId} created. Seat hold active until ${new Date(
          draft.holdExpiresAt
        ).toLocaleTimeString()}.`
      );
    } catch (error) {
      setDraftError(error instanceof Error ? error.message : "Unable to prepare booking draft");
    } finally {
      setIsDrafting(false);
    }
  }

  async function handleResolveDisruption(
    caseId: string,
    fallback: "next_available_flight" | "full_refund" | "manual_desk"
  ) {
    setResolvingCaseId(caseId);
    const updated = await resolveFlightDisruption(caseId, fallback);
    if (updated) {
      setDisruptions((prev) => prev.map((item) => (item.id === caseId ? updated : item)));
    }
    setResolvingCaseId(null);
  }

  return (
    <PageScaffold
      title="Flight Booking"
      description="Compare flights, choose fare families, add ancillaries, and review transparent booking totals."
    >
      <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          <PortalCard
            title="Operational Fallback Mode"
            description="Simulate disruption operation mode for flight search and booking continuity."
          >
            <div className="flex flex-wrap gap-2">
              {(["normal", "queue_only", "manual_desk"] as const).map((mode) => (
                <Button
                  key={mode}
                  type="button"
                  variant={fallbackMode === mode ? "default" : "outline"}
                  className={cn("rounded-md", fallbackMode === mode && "bg-[#1e5631] text-white hover:bg-[#1e5631]/90")}
                  onClick={() => setFallbackMode(mode)}
                >
                  {mode}
                </Button>
              ))}
            </div>
            <p className="mt-2 text-xs text-gray-600">
              {fallbackMode === "normal"
                ? "Normal booking flow."
                : fallbackMode === "queue_only"
                  ? "Bookings are queued while ticketing systems recover."
                  : "Manual desk fallback active for re-accommodation and ticket issue."}
            </p>
          </PortalCard>

          <PortalCard
            title="Available Flights"
            description="Mock flight search results with fare family selection."
          >
            <div className="space-y-3">
              {FLIGHT_RESULTS.map((flight) => {
                const isSelected = selectedFlightId === flight.id;
                return (
                  <article
                    key={flight.id}
                    className={cn(
                      "rounded-xl border p-4 transition-colors",
                      isSelected ? "border-[#1e5631] bg-[#1e5631]/5" : "border-gray-200"
                    )}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          {flight.airline} • {flight.flightNumber}
                        </p>
                        <p className="text-xs text-gray-600">
                          Bare Fare Total: {formatPrice(flight.bareFareTotal)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedFlightId(flight.id);
                          setSelectedFare("basic");
                        }}
                        className={cn(
                          "rounded-md px-3 py-1 text-xs font-medium",
                          isSelected
                            ? "bg-[#1e5631] text-white"
                            : "border border-gray-200 text-gray-700 hover:bg-gray-50"
                        )}
                      >
                        {isSelected ? "Selected" : "Select Flight"}
                      </button>
                    </div>

                    <div className="mt-3 grid gap-2 text-sm text-gray-700 sm:grid-cols-3">
                      <p className="inline-flex items-center gap-1.5">
                        <AirplaneInFlight className="size-4" aria-hidden="true" />
                        {flight.origin} {flight.departureTime} → {flight.destination}{" "}
                        {flight.arrivalTime}
                      </p>
                      <p>{flight.duration}</p>
                      <p>
                        {flight.stops} • {flight.seatsLeft} seats left
                      </p>
                    </div>

                    {isSelected ? (
                      <div className="mt-3 grid gap-2 sm:grid-cols-3">
                        {flight.fareFamilies.map((fare) => {
                          const selected = selectedFare === fare.id;
                          return (
                            <button
                              key={fare.id}
                              type="button"
                              onClick={() => setSelectedFare(fare.id)}
                              className={cn(
                                "rounded-lg border p-3 text-left text-xs",
                                selected
                                  ? "border-[#1e5631] bg-[#1e5631]/10"
                                  : "border-gray-200 bg-white"
                              )}
                            >
                              <p className="text-sm font-semibold text-gray-900">{fare.label}</p>
                              <p className="mt-0.5 text-gray-700">{formatPrice(fare.price)}</p>
                              <p className="mt-1 text-gray-500">{fare.baggage}</p>
                              <p className="text-gray-500">{fare.changePolicy}</p>
                            </button>
                          );
                        })}
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </PortalCard>

          <PortalCard
            title="Ancillaries"
            description="Optional add-ons with live total updates."
          >
            <div className="grid gap-2 sm:grid-cols-2">
              {FLIGHT_ANCILLARIES.map((item) => {
                const selected = selectedAncillaries.includes(item.id);
                return (
                  <label
                    key={item.id}
                    className={cn(
                      "flex cursor-pointer items-start justify-between gap-2 rounded-lg border p-3 text-sm",
                      selected ? "border-[#1e5631] bg-[#1e5631]/10" : "border-gray-200"
                    )}
                  >
                    <div>
                      <p className="font-medium text-gray-900">{item.label}</p>
                      <p className="text-xs text-gray-600">{item.description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-gray-900">
                        {formatPrice(item.price)}
                      </span>
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => onToggleAncillary(item.id)}
                        aria-label={`Toggle ${item.label}`}
                      />
                    </div>
                  </label>
                );
              })}
            </div>
          </PortalCard>

          <PortalCard
            title="Disruption & Re-accommodation Queue"
            description="Operational fallback actions for delayed/cancelled/overbooked flights."
          >
            <div className="space-y-2">
              {disruptions.map((item) => (
                <article key={item.id} className="rounded-lg border border-gray-200 p-3 text-sm">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="font-medium text-gray-900">
                      {item.id} • {item.type}
                    </p>
                    <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-700">{item.status}</span>
                  </div>
                  <p className="mt-1 text-xs text-gray-600">Current fallback: {item.fallback}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 rounded-md text-xs"
                      disabled={resolvingCaseId === item.id}
                      onClick={() => void handleResolveDisruption(item.id, "next_available_flight")}
                    >
                      Re-accommodate
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 rounded-md text-xs"
                      disabled={resolvingCaseId === item.id}
                      onClick={() => void handleResolveDisruption(item.id, "full_refund")}
                    >
                      Offer Refund
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 rounded-md text-xs"
                      disabled={resolvingCaseId === item.id}
                      onClick={() => void handleResolveDisruption(item.id, "manual_desk")}
                    >
                      Manual Desk
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </PortalCard>
        </div>

        <PortalCard
          title="Booking Summary"
          description="Transparent fare + ancillary breakdown."
        >
          <div className="space-y-3 text-sm">
            <div>
              <p className="font-medium text-gray-900">
                {selectedFlight.airline} • {selectedFlight.flightNumber}
              </p>
              <p className="text-xs text-gray-600">
                {selectedFlight.origin} → {selectedFlight.destination} • {selectedFlight.departureTime}
              </p>
            </div>

            <label className="space-y-1">
              <span className="text-xs text-gray-600 inline-flex items-center gap-1">
                <Users className="size-3.5" aria-hidden="true" />
                Travelers
              </span>
              <select
                value={travelers}
                onChange={(e) => setTravelers(Number(e.target.value))}
                className="h-9 w-full rounded-md border border-gray-200 px-2 text-sm"
              >
                {[1, 2, 3, 4, 5].map((count) => (
                  <option key={count} value={count}>
                    {count}
                  </option>
                ))}
              </select>
            </label>

            <dl className="space-y-1.5 border-t border-gray-200 pt-2 text-xs">
              <div className="flex justify-between">
                <dt className="text-gray-600">Fare family ({selectedFareFamily.label})</dt>
                <dd className="font-medium text-gray-900">{formatPrice(selectedFareFamily.price)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">Ancillaries</dt>
                <dd className="font-medium text-gray-900">{formatPrice(ancillariesTotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">Per traveler total</dt>
                <dd className="font-medium text-gray-900">{formatPrice(perTravelerTotal)}</dd>
              </div>
              <div className="flex justify-between border-t border-gray-200 pt-2">
                <dt className="text-sm font-semibold text-gray-900">Grand total</dt>
                <dd className="text-sm font-semibold text-gray-900">{formatPrice(grandTotal)}</dd>
              </div>
            </dl>

            {draftError ? <ErrorState message={draftError} onRetry={() => setDraftError(null)} /> : null}
            {draftMessage ? (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-800">
                {draftMessage}
              </div>
            ) : null}

            <Button
              className="w-full rounded-lg bg-[#1e5631] text-white hover:bg-[#1e5631]/90"
              disabled={isDrafting}
              onClick={() => void onContinue()}
            >
              {isDrafting ? "Preparing..." : "Continue to Traveler Details"}
            </Button>
            <p className="text-[11px] text-gray-500">
              Includes mandatory fees in displayed totals.
            </p>
          </div>
        </PortalCard>
      </div>
    </PageScaffold>
  );
}
