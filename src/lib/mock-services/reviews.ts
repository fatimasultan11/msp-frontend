import { SUBMITTED_REVIEWS } from "@/data/mock/workflows";
import type { SubmittedReview } from "@/types/workflows";

let reviewStore: SubmittedReview[] = [...SUBMITTED_REVIEWS];

export interface SubmitReviewInput {
  bookingReference: string;
  hotelName: string;
  overall: number;
  cleanliness: number;
  location: number;
  service: number;
  reviewText: string;
  valueForMoney: number;
  checkinExperience: number;
  accuracy: number;
  spiritualSuitability: number;
}

export async function getSubmittedReviews(): Promise<SubmittedReview[]> {
  await new Promise((resolve) => setTimeout(resolve, 260));
  return reviewStore;
}

export async function submitReview(input: SubmitReviewInput): Promise<SubmittedReview> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  const hasFlaggedKeywords = /(phone|email|http|hate|abuse)/i.test(input.reviewText);
  const created: SubmittedReview = {
    id: `sr-${Date.now()}`,
    bookingReference: input.bookingReference,
    hotelName: input.hotelName,
    submittedAt: new Date().toISOString().slice(0, 16).replace("T", " "),
    moderationStatus: "under_review",
    appealStatus: "not_requested",
    moderationQueueStage: hasFlaggedKeywords ? "manual_review" : "automated_screening",
    moderationDeadlineAt: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString().slice(0, 16).replace("T", " "),
    moderationSlaState: "within_sla",
    policyFlags: hasFlaggedKeywords ? ["pii_or_policy_keyword"] : [],
  };
  reviewStore = [created, ...reviewStore];
  return created;
}

export async function submitReviewAppeal(
  reviewId: string,
  _reason: string
): Promise<SubmittedReview | null> {
  await new Promise((resolve) => setTimeout(resolve, 420));
  reviewStore = reviewStore.map((review) =>
    review.id === reviewId
      ? {
          ...review,
          appealStatus: "pending",
          moderationNote: `${review.moderationNote ?? "Appeal requested"} | Appeal submitted for compliance review.`,
        }
      : review
  );
  return reviewStore.find((review) => review.id === reviewId) ?? null;
}

export async function moderateReview(
  reviewId: string,
  decision: "publish" | "request_changes" | "reject",
  note: string
): Promise<SubmittedReview | null> {
  await new Promise((resolve) => setTimeout(resolve, 360));
  reviewStore = reviewStore.map((review) => {
    if (review.id !== reviewId) return review;
    if (decision === "publish") {
      return {
        ...review,
        moderationStatus: "published",
        moderationNote: note,
        appealStatus: "not_requested",
        moderationQueueStage: "completed",
        moderationSlaState: "within_sla",
      };
    }
    if (decision === "request_changes") {
      return {
        ...review,
        moderationStatus: "changes_requested",
        moderationNote: note || "Please revise and resubmit.",
        appealStatus: "not_requested",
        moderationQueueStage: "completed",
      };
    }
    return {
      ...review,
      moderationStatus: "rejected",
      moderationNote: note || "Rejected by moderation policy checks.",
      appealStatus: "not_requested",
      moderationQueueStage: "completed",
    };
  });
  return reviewStore.find((review) => review.id === reviewId) ?? null;
}

export async function markReviewSla(
  reviewId: string,
  state: "within_sla" | "breached"
): Promise<SubmittedReview | null> {
  await new Promise((resolve) => setTimeout(resolve, 220));
  reviewStore = reviewStore.map((review) =>
    review.id === reviewId ? { ...review, moderationSlaState: state } : review
  );
  return reviewStore.find((review) => review.id === reviewId) ?? null;
}

export async function resolveReviewAppeal(
  reviewId: string,
  decision: "accepted" | "rejected"
): Promise<SubmittedReview | null> {
  await new Promise((resolve) => setTimeout(resolve, 260));
  reviewStore = reviewStore.map((review) =>
    review.id === reviewId
      ? {
          ...review,
          appealStatus: decision,
          moderationNote: `${review.moderationNote ?? "Appeal decision"} | Appeal ${decision}.`,
        }
      : review
  );
  return reviewStore.find((review) => review.id === reviewId) ?? null;
}
