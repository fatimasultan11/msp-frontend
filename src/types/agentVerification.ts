export type VerificationReviewState =
  | "pending_submission"
  | "under_review"
  | "needs_changes"
  | "approved";

export interface AgentKycProfile {
  legalEntityName: string;
  registrationNumber: string;
  countryOfIncorporation: string;
  taxNumber: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
}

export interface VerificationDocumentItem {
  id: string;
  title: string;
  required: boolean;
  status: "missing" | "uploaded" | "verified" | "rejected";
  note?: string;
}

export interface VerificationTimelineEvent {
  id: string;
  date: string;
  title: string;
  detail: string;
}

export interface ReviewerStatusCard {
  id: string;
  reviewerName: string;
  queue: string;
  state: "assigned" | "in_progress" | "completed";
  slaHours: number;
}
