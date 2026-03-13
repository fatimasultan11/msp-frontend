import type {
  BookingChangeRequest,
  WaitlistEntry,
  RefundBreakdown,
  ReviewDraft,
  SubmittedReview,
  DisputeCase,
  ManagedDocument,
  DocumentAccessLog,
} from "@/types/workflows";

export const BOOKING_CHANGE_REQUESTS: BookingChangeRequest[] = [
  {
    id: "chg-1",
    bookingReference: "MS-784513",
    oldDates: "2026-02-05 - 2026-02-10",
    newDates: "2026-02-07 - 2026-02-12",
    fareDifference: 420,
    permitSync: "pending",
  },
];

export const REFUND_PREVIEW: RefundBreakdown = {
  totalPaid: 4000,
  supplierFee: 800,
  platformFee: 200,
  gatewayFee: 40,
  netRefund: 2960,
};

export const WAITLIST_ENTRIES: WaitlistEntry[] = [
  {
    id: "wl-1",
    propertyName: "Madinah Hilton",
    city: "Madinah",
    travelDates: "2026-02-12 - 2026-02-16",
    position: 12,
    status: "queued",
  },
  {
    id: "wl-2",
    propertyName: "Swissotel Makkah",
    city: "Makkah",
    travelDates: "2026-03-01 - 2026-03-05",
    position: 1,
    offerExpiresAt: "2026-01-20 18:00",
    status: "offered",
  },
];

export const REVIEW_DRAFTS: ReviewDraft[] = [
  {
    id: "rd-1",
    bookingReference: "MS-784511",
    hotelName: "Swissotel Makkah",
    eligibleUntil: "2026-01-31",
  },
];

export const SUBMITTED_REVIEWS: SubmittedReview[] = [
  {
    id: "sr-1",
    bookingReference: "MS-784510",
    hotelName: "InterContinental Riyadh by IHG",
    submittedAt: "2026-01-11 10:22",
    moderationStatus: "published",
    appealStatus: "not_requested",
    moderationQueueStage: "completed",
    moderationDeadlineAt: "2026-01-11 14:22",
    moderationSlaState: "within_sla",
  },
  {
    id: "sr-2",
    bookingReference: "MS-784509",
    hotelName: "Madinah Hilton",
    submittedAt: "2026-01-14 09:02",
    moderationStatus: "changes_requested",
    moderationNote: "Please remove personal contact details from the review body.",
    appealStatus: "not_requested",
    moderationQueueStage: "manual_review",
    moderationDeadlineAt: "2026-01-14 13:02",
    moderationSlaState: "within_sla",
    policyFlags: ["pii_detected"],
  },
  {
    id: "sr-3",
    bookingReference: "MS-784508",
    hotelName: "Swissotel Makkah",
    submittedAt: "2026-01-15 12:31",
    moderationStatus: "rejected",
    moderationNote: "Rejected due to abusive language policy violation.",
    appealStatus: "not_requested",
    moderationQueueStage: "manual_review",
    moderationDeadlineAt: "2026-01-15 16:31",
    moderationSlaState: "breached",
    policyFlags: ["abusive_language"],
  },
];

export const DISPUTE_CASES: DisputeCase[] = [
  {
    id: "DIS-12345",
    bookingReference: "MS-784513",
    type: "booking_issue",
    severity: "high",
    status: "investigating",
    createdAt: "2026-01-15 14:20",
    title: "Room type mismatch at check-in",
  },
  {
    id: "DIS-12344",
    bookingReference: "MS-784512",
    type: "payment_issue",
    severity: "medium",
    status: "resolved",
    createdAt: "2026-01-13 11:10",
    title: "Double charge reported",
  },
];

export const MANAGED_DOCUMENTS: ManagedDocument[] = [
  {
    id: "doc-1",
    name: "Passport Bio Page - Ahmed Ali",
    category: "passport",
    uploadedAt: "2026-01-10",
    status: "verified",
    retentionClass: "account_7y",
    retentionUntil: "2033-01-10",
    governanceState: "active",
    lastAccessedAt: "2026-01-16 10:12",
  },
  {
    id: "doc-2",
    name: "Visa Application - MS-784513",
    category: "visa",
    uploadedAt: "2026-01-15",
    status: "processing",
    retentionClass: "access_3y",
    retentionUntil: "2029-01-15",
    governanceState: "active",
    lastAccessedAt: "2026-01-16 09:04",
  },
  {
    id: "doc-3",
    name: "Vaccination Certificate",
    category: "permit",
    uploadedAt: "2026-01-12",
    status: "rejected",
    retentionClass: "financial_7y",
    retentionUntil: "2033-01-12",
    governanceState: "legal_hold",
    lastAccessedAt: "2026-01-14 18:21",
  },
];

export const DOCUMENT_ACCESS_LOGS: DocumentAccessLog[] = [
  {
    id: "dal-1",
    documentId: "doc-1",
    actor: "Pilgrim",
    action: "viewed",
    at: "2026-01-16 10:12",
  },
  {
    id: "dal-2",
    documentId: "doc-2",
    actor: "Compliance Officer",
    action: "governance_updated",
    at: "2026-01-16 09:50",
  },
  {
    id: "dal-3",
    documentId: "doc-3",
    actor: "Operations Agent",
    action: "shared",
    at: "2026-01-15 20:08",
  },
];
