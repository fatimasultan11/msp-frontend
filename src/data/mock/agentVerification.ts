import type {
  AgentKycProfile,
  ReviewerStatusCard,
  VerificationDocumentItem,
  VerificationReviewState,
  VerificationTimelineEvent,
} from "@/types/agentVerification";

export const AGENT_VERIFICATION_STATE: VerificationReviewState = "under_review";

export const AGENT_KYC_PROFILE: AgentKycProfile = {
  legalEntityName: "Noor Travels Wholesale FZ LLC",
  registrationNumber: "UAE-FZ-982313",
  countryOfIncorporation: "United Arab Emirates",
  taxNumber: "TRN-100889132900003",
  contactName: "Khalid Hassan",
  contactEmail: "khalid@noortravels.example",
  contactPhone: "+971 55 987 1112",
};

export const AGENT_VERIFICATION_DOCS: VerificationDocumentItem[] = [
  {
    id: "doc-license",
    title: "Trade License",
    required: true,
    status: "verified",
  },
  {
    id: "doc-tax",
    title: "Tax Registration Certificate",
    required: true,
    status: "uploaded",
    note: "Awaiting reviewer confirmation.",
  },
  {
    id: "doc-owner-id",
    title: "Beneficial Owner ID",
    required: true,
    status: "rejected",
    note: "Image blur detected. Please upload a clearer scan.",
  },
  {
    id: "doc-bank",
    title: "Bank Account Letter",
    required: true,
    status: "missing",
  },
  {
    id: "doc-insurance",
    title: "Professional Liability Insurance",
    required: false,
    status: "uploaded",
  },
];

export const AGENT_VERIFICATION_TIMELINE: VerificationTimelineEvent[] = [
  {
    id: "evt-1",
    date: "2026-03-08 09:00",
    title: "Application initiated",
    detail: "Agent verification profile created.",
  },
  {
    id: "evt-2",
    date: "2026-03-08 11:20",
    title: "KYC details submitted",
    detail: "Legal entity and tax information submitted.",
  },
  {
    id: "evt-3",
    date: "2026-03-09 10:40",
    title: "Compliance review started",
    detail: "Assigned to compliance queue for document checks.",
  },
  {
    id: "evt-4",
    date: "2026-03-10 16:05",
    title: "Document revision requested",
    detail: "Beneficial Owner ID requires clearer image upload.",
  },
];

export const AGENT_REVIEWER_STATUS: ReviewerStatusCard[] = [
  {
    id: "rev-1",
    reviewerName: "Fatima Al-Harith",
    queue: "Entity Validation",
    state: "completed",
    slaHours: 4,
  },
  {
    id: "rev-2",
    reviewerName: "Omar Naji",
    queue: "Document Quality Check",
    state: "in_progress",
    slaHours: 8,
  },
  {
    id: "rev-3",
    reviewerName: "Maha Salem",
    queue: "Final Approval",
    state: "assigned",
    slaHours: 12,
  },
];
