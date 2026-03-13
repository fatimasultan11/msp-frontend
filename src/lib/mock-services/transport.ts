import { TRANSFER_TYPES, TRANSPORT_ROUTES, TRANSPORT_VEHICLES } from "@/data/mock/transport";
import type { TransferType, TransportDisruptionCase } from "@/types/transport";

export interface TransportBookingInput {
  transferType: TransferType;
  routeId: string;
  vehicleId: string;
  travelers: number;
}

export interface TransportDispatch {
  bookingId: string;
  transferTypeLabel: string;
  routeLabel: string;
  vehicleLabel: string;
  driverName: string;
  driverPhone: string;
  etaMinutes: number;
  status: "assigned" | "driver_en_route";
}

let transportDisruptionStore: TransportDisruptionCase[] = [
  {
    id: "td-1",
    transferType: "airport_transfer",
    status: "vehicle_breakdown",
    fallback: "backup_vehicle",
  },
  {
    id: "td-2",
    transferType: "hajj_shuttle",
    status: "driver_delay",
    fallback: "priority_reassignment",
  },
];

export async function createTransportDispatch(
  input: TransportBookingInput
): Promise<TransportDispatch> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  const transferType = TRANSFER_TYPES.find((item) => item.id === input.transferType) ?? TRANSFER_TYPES[0];
  const route = TRANSPORT_ROUTES[input.transferType].find((item) => item.id === input.routeId);
  const vehicle = TRANSPORT_VEHICLES.find((item) => item.id === input.vehicleId) ?? TRANSPORT_VEHICLES[0];

  return {
    bookingId: `tr-${Date.now()}`,
    transferTypeLabel: transferType.label,
    routeLabel: route?.label ?? "Route",
    vehicleLabel: vehicle.name,
    driverName: input.travelers > 4 ? "Khaled R." : "Yousef A.",
    driverPhone: "+966 55 332 1100",
    etaMinutes: input.transferType === "airport_transfer" ? 18 : 26,
    status: "assigned",
  };
}

export async function getTransportDisruptionCases(): Promise<TransportDisruptionCase[]> {
  await new Promise((resolve) => setTimeout(resolve, 210));
  return transportDisruptionStore;
}

export async function resolveTransportDisruption(
  caseId: string,
  fallback: TransportDisruptionCase["fallback"]
): Promise<TransportDisruptionCase | null> {
  await new Promise((resolve) => setTimeout(resolve, 280));
  transportDisruptionStore = transportDisruptionStore.map((item) =>
    item.id === caseId ? { ...item, fallback, status: "rerouted" } : item
  );
  return transportDisruptionStore.find((item) => item.id === caseId) ?? null;
}
