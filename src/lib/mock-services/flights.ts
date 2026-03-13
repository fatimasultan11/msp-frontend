import { FLIGHT_ANCILLARIES, FLIGHT_RESULTS } from "@/data/mock/flights";
import type { FareFamilyId, FlightDisruptionCase, FlightResult } from "@/types/flight";

export interface FlightCheckoutDraftInput {
  flightId: string;
  fareId: FareFamilyId;
  ancillaryIds: string[];
  travelers: number;
}

export interface FlightCheckoutDraft {
  draftId: string;
  flight: FlightResult;
  fareId: FareFamilyId;
  travelers: number;
  ancillaryTotal: number;
  total: number;
  holdExpiresAt: string;
}

let disruptionStore: FlightDisruptionCase[] = [
  {
    id: "fd-1",
    flightId: FLIGHT_RESULTS[0].id,
    type: "delay",
    status: "monitoring",
    fallback: "next_available_flight",
  },
  {
    id: "fd-2",
    flightId: FLIGHT_RESULTS[1]?.id ?? FLIGHT_RESULTS[0].id,
    type: "overbooked",
    status: "reaccommodation_required",
    fallback: "manual_desk",
  },
];

export async function createFlightCheckoutDraft(
  input: FlightCheckoutDraftInput
): Promise<FlightCheckoutDraft> {
  await new Promise((resolve) => setTimeout(resolve, 550));
  const flight = FLIGHT_RESULTS.find((item) => item.id === input.flightId) ?? FLIGHT_RESULTS[0];
  const fare = flight.fareFamilies.find((item) => item.id === input.fareId) ?? flight.fareFamilies[0];
  const ancillaryTotal = FLIGHT_ANCILLARIES.filter((item) =>
    input.ancillaryIds.includes(item.id)
  ).reduce((sum, item) => sum + item.price, 0);
  const total = (fare.price + ancillaryTotal) * input.travelers;

  return {
    draftId: `flt-draft-${Date.now()}`,
    flight,
    fareId: fare.id,
    travelers: input.travelers,
    ancillaryTotal,
    total,
    holdExpiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
  };
}

export async function getFlightDisruptionCases(): Promise<FlightDisruptionCase[]> {
  await new Promise((resolve) => setTimeout(resolve, 220));
  return disruptionStore;
}

export async function resolveFlightDisruption(
  caseId: string,
  fallback: FlightDisruptionCase["fallback"]
): Promise<FlightDisruptionCase | null> {
  await new Promise((resolve) => setTimeout(resolve, 320));
  disruptionStore = disruptionStore.map((item) =>
    item.id === caseId ? { ...item, fallback, status: "resolved" } : item
  );
  return disruptionStore.find((item) => item.id === caseId) ?? null;
}
