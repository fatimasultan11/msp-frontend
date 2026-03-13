export interface BookingChangeRequest {
  id: string;
  bookingReference: string;
  oldDates: string;
  newDates: string;
  fareDifference: number;
  permitSync: "pending" | "synced" | "failed";
}

export interface WaitlistEntry {
  id: string;
  propertyName: string;
  city: string;
  travelDates: string;
  position: number;
  offerExpiresAt?: string;
  status: "queued" | "offered" | "expired";
}

export interface RefundBreakdown {
  totalPaid: number;
  supplierFee: number;
  platformFee: number;
  gatewayFee: number;
  netRefund: number;
}

export interface ReviewDraft {
  id: string;
  bookingReference: string;
  hotelName: string;
  eligibleUntil: string;
}

export interface SubmittedReview {
  id: string;
  bookingReference: string;
  hotelName: string;
  submittedAt: string;
  moderationStatus: "under_review" | "published" | "changes_requested" | "rejected";
  moderationNote?: string;
  appealStatus?: "not_requested" | "pending" | "accepted" | "rejected";
  moderationQueueStage?: "automated_screening" | "manual_review" | "completed";
  moderationDeadlineAt?: string;
  moderationSlaState?: "within_sla" | "breached";
  policyFlags?: string[];
}

export interface DisputeCase {
  id: string;
  bookingReference: string;
  type: "booking_issue" | "service_quality" | "supplier_failure" | "payment_issue";
  severity: "low" | "medium" | "high" | "critical";
  status: "open" | "investigating" | "awaiting_supplier" | "resolved" | "escalated";
  createdAt: string;
  title: string;
}

export interface ManagedDocument {
  id: string;
  name: string;
  category: "passport" | "visa" | "permit" | "voucher" | "invoice";
  uploadedAt: string;
  status: "verified" | "processing" | "rejected";
  retentionClass?: "financial_7y" | "access_3y" | "account_7y";
  retentionUntil?: string;
  governanceState?: "active" | "legal_hold" | "scheduled_deletion";
  lastAccessedAt?: string;
  deletionState?: "none" | "requested" | "pending_approval" | "approved" | "executed" | "blocked_legal_hold";
}

export interface DocumentAccessLog {
  id: string;
  documentId: string;
  actor: string;
  action:
    | "viewed"
    | "downloaded"
    | "shared"
    | "governance_updated"
    | "deletion_requested"
    | "deletion_approved"
    | "deletion_executed";
  at: string;
}
