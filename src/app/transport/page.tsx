"use client";

import { useEffect, useMemo, useState } from "react";
import { Car, MapPinLine, Users } from "@phosphor-icons/react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { PortalCard } from "@/components/pilgrim/ui/PortalCard";
import { ErrorState } from "@/components/pilgrim/ui/PageStates";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  createTransportDispatch,
  getTransportDisruptionCases,
  resolveTransportDisruption,
} from "@/lib/mock-services";
import {
  TRANSFER_TYPES,
  TRANSPORT_ADDONS,
  TRANSPORT_ROUTES,
  TRANSPORT_VEHICLES,
} from "@/data/mock/transport";
import type { TransferType } from "@/types/transport";

function formatPrice(amount: number) {
  return `SAR ${amount.toLocaleString()}`;
}

export default function TransportPage() {
  const [transferType, setTransferType] = useState<TransferType>("airport_transfer");
  const [selectedRouteId, setSelectedRouteId] = useState(TRANSPORT_ROUTES.airport_transfer[0].id);
  const [selectedVehicleId, setSelectedVehicleId] = useState("suv");
  const [travelers, setTravelers] = useState(5);
  const [luggage, setLuggage] = useState(4);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [dispatchMessage, setDispatchMessage] = useState<string | null>(null);
  const [dispatchError, setDispatchError] = useState<string | null>(null);
  const [isDispatching, setIsDispatching] = useState(false);
  const [opsFallbackMode, setOpsFallbackMode] = useState<"normal" | "backup_fleet" | "manual_dispatch">("normal");
  const [disruptions, setDisruptions] = useState<Array<{ id: string; status: string; fallback: string }>>([]);
  const [resolvingCaseId, setResolvingCaseId] = useState<string | null>(null);

  const routes = TRANSPORT_ROUTES[transferType];
  const selectedRoute = routes.find((route) => route.id === selectedRouteId) ?? routes[0];
  const selectedVehicle =
    TRANSPORT_VEHICLES.find((vehicle) => vehicle.id === selectedVehicleId) ??
    TRANSPORT_VEHICLES[0];

  const recommendedVehicle = useMemo(() => {
    if (travelers >= 6 || luggage >= 6) return "van";
    if (travelers >= 4 || luggage >= 3) return "suv";
    if (travelers <= 2 && luggage <= 2) return "sedan";
    return "suv";
  }, [travelers, luggage]);

  const addonsTotal = useMemo(
    () =>
      TRANSPORT_ADDONS.filter((addon) => selectedAddons.includes(addon.id)).reduce(
        (sum, addon) => sum + addon.price,
        0
      ),
    [selectedAddons]
  );

  const total = selectedRoute.price + selectedVehicle.basePrice + addonsTotal;

  useEffect(() => {
    async function loadDisruptions() {
      const rows = await getTransportDisruptionCases();
      setDisruptions(rows);
    }
    void loadDisruptions();
  }, []);

  function handleTypeChange(nextType: TransferType) {
    setTransferType(nextType);
    const defaultRoute = TRANSPORT_ROUTES[nextType][0];
    setSelectedRouteId(defaultRoute.id);
  }

  function toggleAddon(id: string) {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  async function handleConfirmTransport() {
    setDispatchError(null);
    setDispatchMessage(null);
    setIsDispatching(true);
    try {
      const dispatch = await createTransportDispatch({
        transferType,
        routeId: selectedRoute.id,
        vehicleId: selectedVehicle.id,
        travelers,
      });
      setDispatchMessage(
        `Dispatch ${dispatch.bookingId} assigned: ${dispatch.driverName} (${dispatch.driverPhone}), ETA ${dispatch.etaMinutes} min.`
      );
    } catch (error) {
      setDispatchError(error instanceof Error ? error.message : "Unable to confirm transport");
    } finally {
      setIsDispatching(false);
    }
  }

  async function handleResolveDisruption(
    caseId: string,
    fallback: "backup_vehicle" | "priority_reassignment" | "manual_dispatch"
  ) {
    setResolvingCaseId(caseId);
    const updated = await resolveTransportDisruption(caseId, fallback);
    if (updated) {
      setDisruptions((prev) => prev.map((item) => (item.id === caseId ? updated : item)));
    }
    setResolvingCaseId(null);
  }

  return (
    <PageScaffold
      title="Transportation"
      description="Book airport transfers, inter-city routes, Hajj shuttles, and private car hire with smart vehicle recommendations."
    >
      <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          <PortalCard title="Dispatch Fallback Mode" description="Operational continuity during transport disruptions.">
            <div className="flex flex-wrap gap-2">
              {(["normal", "backup_fleet", "manual_dispatch"] as const).map((mode) => (
                <Button
                  key={mode}
                  type="button"
                  variant={opsFallbackMode === mode ? "default" : "outline"}
                  className={cn("rounded-md", opsFallbackMode === mode && "bg-[#1e5631] text-white hover:bg-[#1e5631]/90")}
                  onClick={() => setOpsFallbackMode(mode)}
                >
                  {mode}
                </Button>
              ))}
            </div>
            <p className="mt-2 text-xs text-gray-600">
              {opsFallbackMode === "normal"
                ? "Standard dispatch automation."
                : opsFallbackMode === "backup_fleet"
                  ? "Backup fleet routing enabled for breakdown or no-show contingencies."
                  : "Manual dispatch desk handling assignments and route overrides."}
            </p>
          </PortalCard>

          <PortalCard
            title="Transfer Type"
            description="Choose the transport workflow that matches your journey."
          >
            <div className="grid gap-2 sm:grid-cols-2">
              {TRANSFER_TYPES.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => handleTypeChange(type.id)}
                  className={cn(
                    "rounded-lg border p-3 text-left text-sm transition-colors",
                    transferType === type.id
                      ? "border-[#1e5631] bg-[#1e5631]/10"
                      : "border-gray-200 bg-white"
                  )}
                >
                  <p className="font-medium text-gray-900">{type.label}</p>
                  <p className="mt-1 text-xs text-gray-600">{type.desc}</p>
                </button>
              ))}
            </div>
          </PortalCard>

          <PortalCard
            title="Route Options"
            description="Select route, pickup/drop-off, and journey duration."
          >
            <div className="space-y-2">
              {routes.map((route) => {
                const selected = selectedRouteId === route.id;
                return (
                  <button
                    key={route.id}
                    type="button"
                    onClick={() => setSelectedRouteId(route.id)}
                    className={cn(
                      "w-full rounded-lg border p-3 text-left text-sm",
                      selected ? "border-[#1e5631] bg-[#1e5631]/10" : "border-gray-200"
                    )}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="font-medium text-gray-900">{route.label}</p>
                      <p className="font-semibold text-gray-900">{formatPrice(route.price)}</p>
                    </div>
                    <p className="mt-1 text-xs text-gray-600">
                      {route.duration} • {route.distance}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {route.pickup} → {route.dropoff}
                    </p>
                  </button>
                );
              })}
            </div>
          </PortalCard>

          <PortalCard
            title="Vehicle Recommendation"
            description="Recommendation based on traveler and luggage count."
          >
            <div className="mb-3 grid gap-3 sm:grid-cols-2">
              <label className="space-y-1 text-sm">
                <span className="text-gray-600 inline-flex items-center gap-1">
                  <Users className="size-4" aria-hidden="true" />
                  Travelers
                </span>
                <select
                  value={travelers}
                  onChange={(e) => setTravelers(Number(e.target.value))}
                  className="h-10 w-full rounded-md border border-gray-200 px-2 text-sm"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1 text-sm">
                <span className="text-gray-600 inline-flex items-center gap-1">
                  <Car className="size-4" aria-hidden="true" />
                  Luggage
                </span>
                <select
                  value={luggage}
                  onChange={(e) => setLuggage(Number(e.target.value))}
                  className="h-10 w-full rounded-md border border-gray-200 px-2 text-sm"
                >
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {TRANSPORT_VEHICLES.map((vehicle) => {
                const selected = selectedVehicleId === vehicle.id;
                const recommended = recommendedVehicle === vehicle.id;
                return (
                  <button
                    key={vehicle.id}
                    type="button"
                    onClick={() => setSelectedVehicleId(vehicle.id)}
                    className={cn(
                      "relative rounded-lg border p-3 text-left text-sm",
                      selected ? "border-[#1e5631] bg-[#1e5631]/10" : "border-gray-200"
                    )}
                  >
                    {recommended ? (
                      <span className="absolute right-2 top-2 rounded-full bg-[#c9a86c] px-2 py-0.5 text-[10px] font-medium text-white">
                        Recommended
                      </span>
                    ) : null}
                    <p className="font-medium text-gray-900">{vehicle.name}</p>
                    <p className="text-xs text-gray-600">
                      Capacity: {vehicle.capacity} • Luggage: {vehicle.luggageCapacity}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">{vehicle.recommendationReason}</p>
                    <p className="mt-1 text-xs font-semibold text-gray-900">
                      Base {formatPrice(vehicle.basePrice)}
                    </p>
                  </button>
                );
              })}
            </div>
          </PortalCard>

          <PortalCard
            title="Transport Add-ons"
            description="Optional services for a smoother transfer."
          >
            <div className="grid gap-2 sm:grid-cols-2">
              {TRANSPORT_ADDONS.map((addon) => {
                const selected = selectedAddons.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className={cn(
                      "flex cursor-pointer items-start justify-between gap-2 rounded-lg border p-3 text-sm",
                      selected ? "border-[#1e5631] bg-[#1e5631]/10" : "border-gray-200"
                    )}
                  >
                    <div>
                      <p className="font-medium text-gray-900">{addon.label}</p>
                      <p className="text-xs text-gray-600">{addon.description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-gray-900">
                        {formatPrice(addon.price)}
                      </span>
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => toggleAddon(addon.id)}
                        aria-label={`Toggle ${addon.label}`}
                      />
                    </div>
                  </label>
                );
              })}
            </div>
          </PortalCard>

          <PortalCard
            title="Disruption Cases"
            description="Vehicle/driver disruptions with fallback reassignment actions."
          >
            <div className="space-y-2">
              {disruptions.map((item) => (
                <article key={item.id} className="rounded-lg border border-gray-200 p-3 text-sm">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="font-medium text-gray-900">{item.id}</p>
                    <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-700">{item.status}</span>
                  </div>
                  <p className="mt-1 text-xs text-gray-600">Current fallback: {item.fallback}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 rounded-md text-xs"
                      disabled={resolvingCaseId === item.id}
                      onClick={() => void handleResolveDisruption(item.id, "backup_vehicle")}
                    >
                      Backup Vehicle
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 rounded-md text-xs"
                      disabled={resolvingCaseId === item.id}
                      onClick={() => void handleResolveDisruption(item.id, "priority_reassignment")}
                    >
                      Priority Reassign
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 rounded-md text-xs"
                      disabled={resolvingCaseId === item.id}
                      onClick={() => void handleResolveDisruption(item.id, "manual_dispatch")}
                    >
                      Manual Dispatch
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </PortalCard>
        </div>

        <PortalCard title="Booking Summary" description="Live transport pricing breakdown.">
          <div className="space-y-3 text-sm">
            <div>
              <p className="font-medium text-gray-900">{selectedRoute.label}</p>
              <p className="inline-flex items-center gap-1 text-xs text-gray-600">
                <MapPinLine className="size-3.5" aria-hidden="true" />
                {selectedRoute.pickup} → {selectedRoute.dropoff}
              </p>
            </div>

            <dl className="space-y-1.5 border-t border-gray-200 pt-2 text-xs">
              <div className="flex justify-between">
                <dt className="text-gray-600">Route base</dt>
                <dd className="font-medium text-gray-900">{formatPrice(selectedRoute.price)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">Vehicle ({selectedVehicle.name})</dt>
                <dd className="font-medium text-gray-900">{formatPrice(selectedVehicle.basePrice)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">Add-ons</dt>
                <dd className="font-medium text-gray-900">{formatPrice(addonsTotal)}</dd>
              </div>
              <div className="flex justify-between border-t border-gray-200 pt-2">
                <dt className="text-sm font-semibold text-gray-900">Total</dt>
                <dd className="text-sm font-semibold text-gray-900">{formatPrice(total)}</dd>
              </div>
            </dl>

            {dispatchError ? (
              <ErrorState message={dispatchError} onRetry={() => setDispatchError(null)} />
            ) : null}
            {dispatchMessage ? (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-800">
                {dispatchMessage}
              </div>
            ) : null}

            <Button
              className="w-full rounded-lg bg-[#1e5631] text-white hover:bg-[#1e5631]/90"
              onClick={() => void handleConfirmTransport()}
              disabled={isDispatching}
            >
              {isDispatching ? "Assigning..." : "Confirm Transport"}
            </Button>
            <p className="text-[11px] text-gray-500">
              Includes driver and fuel. Toll and parking may vary by route.
            </p>
          </div>
        </PortalCard>
      </div>
    </PageScaffold>
  );
}
