export type AgentLeadStage = "new" | "qualified" | "proposal_sent" | "negotiation" | "closed";

export interface AgentLead {
  id: string;
  agencyName: string;
  contactPerson: string;
  country: string;
  travelers: number;
  expectedTravelMonth: string;
  stage: AgentLeadStage;
}

export interface AgentPackageDraft {
  id: string;
  name: string;
  targetSegment: string;
  durationDays: number;
  inclusions: string[];
  basePrice: number;
  marginPercent: number;
}

export interface AgentDeskBooking {
  id: string;
  leadAgency: string;
  reference: string;
  itinerary: string;
  pax: number;
  status: "hold" | "awaiting_payment" | "ticketed" | "cancelled";
  value: number;
}

export interface AgentCommissionEntry {
  id: string;
  month: string;
  grossBookingValue: number;
  commissionRate: number;
  commissionEarned: number;
  payoutStatus: "scheduled" | "processing" | "paid";
}
