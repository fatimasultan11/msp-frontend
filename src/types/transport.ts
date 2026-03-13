export type TransferType =
  | "airport_transfer"
  | "intercity_transfer"
  | "hajj_shuttle"
  | "private_hire";

export interface TransportVehicle {
  id: string;
  name: string;
  capacity: number;
  luggageCapacity: number;
  basePrice: number;
  comfort: "standard" | "premium" | "luxury";
  recommendationReason: string;
}

export interface TransportRouteOption {
  id: string;
  label: string;
  duration: string;
  distance: string;
  price: number;
  pickup: string;
  dropoff: string;
}

export interface TransportAddon {
  id: string;
  label: string;
  price: number;
  description: string;
}

export interface TransportDisruptionCase {
  id: string;
  transferType: TransferType;
  status: "normal" | "vehicle_breakdown" | "driver_delay" | "rerouted";
  fallback: "backup_vehicle" | "priority_reassignment" | "manual_dispatch";
}
