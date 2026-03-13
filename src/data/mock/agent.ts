import type {
  AgentCommissionEntry,
  AgentDeskBooking,
  AgentLead,
  AgentPackageDraft,
} from "@/types/agent";

export const AGENT_LEADS: AgentLead[] = [
  {
    id: "lead-1",
    agencyName: "Noor Travels LLC",
    contactPerson: "Khalid Hassan",
    country: "UAE",
    travelers: 42,
    expectedTravelMonth: "Rabi' al-Awwal 1448",
    stage: "new",
  },
  {
    id: "lead-2",
    agencyName: "Barakah Group",
    contactPerson: "Aisha Rahman",
    country: "UK",
    travelers: 28,
    expectedTravelMonth: "Jumada II 1448",
    stage: "proposal_sent",
  },
  {
    id: "lead-3",
    agencyName: "Safa Umrah Services",
    contactPerson: "Bilal Karim",
    country: "Pakistan",
    travelers: 65,
    expectedTravelMonth: "Rajab 1448",
    stage: "negotiation",
  },
];

export const AGENT_PACKAGE_DRAFTS: AgentPackageDraft[] = [
  {
    id: "pkg-1",
    name: "Premium 10 Nights Umrah",
    targetSegment: "Family Premium",
    durationDays: 10,
    inclusions: ["5* Makkah Hotel", "Madinah stay", "Airport transfers", "Guided Ziyarah"],
    basePrice: 4600,
    marginPercent: 14,
  },
  {
    id: "pkg-2",
    name: "Value Group 7 Nights",
    targetSegment: "Large Group",
    durationDays: 7,
    inclusions: ["4* Makkah Hotel", "Shared transport", "Visa support"],
    basePrice: 2750,
    marginPercent: 10,
  },
  {
    id: "pkg-3",
    name: "Elderly Comfort Package",
    targetSegment: "Senior Friendly",
    durationDays: 9,
    inclusions: ["Mobility support", "Ground floor requests", "Wheelchair transfer setup"],
    basePrice: 3900,
    marginPercent: 12,
  },
];

export const AGENT_BOOKING_DESK: AgentDeskBooking[] = [
  {
    id: "desk-1",
    leadAgency: "Noor Travels LLC",
    reference: "AG-BKG-7823",
    itinerary: "RUH -> JED, 4 nights Makkah, 3 nights Madinah",
    pax: 18,
    status: "hold",
    value: 98400,
  },
  {
    id: "desk-2",
    leadAgency: "Barakah Group",
    reference: "AG-BKG-7824",
    itinerary: "LHR -> JED, 5 nights Makkah, 4 nights Madinah",
    pax: 11,
    status: "awaiting_payment",
    value: 73100,
  },
  {
    id: "desk-3",
    leadAgency: "Safa Umrah Services",
    reference: "AG-BKG-7825",
    itinerary: "ISB -> MED, 4 nights Madinah, 4 nights Makkah",
    pax: 24,
    status: "ticketed",
    value: 129600,
  },
];

export const AGENT_COMMISSIONS: AgentCommissionEntry[] = [
  {
    id: "com-1",
    month: "January 2026",
    grossBookingValue: 420000,
    commissionRate: 12,
    commissionEarned: 50400,
    payoutStatus: "paid",
  },
  {
    id: "com-2",
    month: "February 2026",
    grossBookingValue: 376000,
    commissionRate: 11.5,
    commissionEarned: 43240,
    payoutStatus: "processing",
  },
  {
    id: "com-3",
    month: "March 2026",
    grossBookingValue: 301000,
    commissionRate: 11,
    commissionEarned: 33110,
    payoutStatus: "scheduled",
  },
];
