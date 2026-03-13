export type FareFamilyId = "basic" | "standard" | "flex";

export interface FareFamily {
  id: FareFamilyId;
  label: string;
  price: number;
  baggage: string;
  changePolicy: string;
  refundable: boolean;
}

export interface FlightResult {
  id: string;
  airline: string;
  flightNumber: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: string;
  bareFareTotal: number;
  seatsLeft: number;
  fareFamilies: FareFamily[];
}

export interface FlightAncillary {
  id: string;
  label: string;
  description: string;
  price: number;
}

export interface FlightDisruptionCase {
  id: string;
  flightId: string;
  type: "delay" | "cancellation" | "overbooked";
  status: "monitoring" | "reaccommodation_required" | "resolved";
  fallback: "next_available_flight" | "full_refund" | "manual_desk";
}
