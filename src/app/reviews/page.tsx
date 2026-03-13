"use client";

import { useEffect, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { PortalCard } from "@/components/pilgrim/ui/PortalCard";
import { ErrorState, LoadingState } from "@/components/pilgrim/ui/PageStates";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { REVIEW_DRAFTS, SUBMITTED_REVIEWS } from "@/data/mock/workflows";
import { getSubmittedReviews, submitReview, submitReviewAppeal } from "@/lib/mock-services";
import type { SubmittedReview } from "@/types/workflows";

const REVIEW_STATUS_STYLES = {
  under_review: "bg-blue-50 text-blue-700",
  published: "bg-emerald-50 text-emerald-700",
  changes_requested: "bg-amber-50 text-amber-700",
  rejected: "bg-red-50 text-red-700",
} as const;

const REVIEW_SLA_STYLES = {
  within_sla: "bg-emerald-50 text-emerald-700",
  breached: "bg-red-50 text-red-700",
} as const;

export default function ReviewsPage() {
  const [overall, setOverall] = useState(4);
  const [cleanliness, setCleanliness] = useState(4);
  const [location, setLocation] = useState(5);
  const [service, setService] = useState(4);
  const [valueForMoney, setValueForMoney] = useState(4);
  const [checkinExperience, setCheckinExperience] = useState(4);
  const [accuracy, setAccuracy] = useState(4);
  const [spiritualSuitability, setSpiritualSuitability] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [appealReason, setAppealReason] = useState("");
  const [appealTargetId, setAppealTargetId] = useState<string | null>(null);
  const [submittedReviews, setSubmittedReviews] = useState<SubmittedReview[]>(SUBMITTED_REVIEWS);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAppealing, setIsAppealing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      setError(null);
      setIsLoading(true);
      try {
        const data = await getSubmittedReviews();
        setSubmittedReviews(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load review statuses");
      } finally {
        setIsLoading(false);
      }
    }
    void load();
  }, []);

  async function handleSubmitReview() {
    if (!REVIEW_DRAFTS[0]) return;
    setError(null);
    setIsSubmitting(true);
    try {
      const created = await submitReview({
        bookingReference: REVIEW_DRAFTS[0].bookingReference,
        hotelName: REVIEW_DRAFTS[0].hotelName,
        overall,
        cleanliness,
        location,
        service,
        reviewText,
        valueForMoney,
        checkinExperience,
        accuracy,
        spiritualSuitability,
      });
      setSubmittedReviews((prev) => [created, ...prev]);
      setReviewText("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit review");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleSubmitAppeal() {
    if (!appealTargetId || appealReason.trim().length < 20) return;
    setError(null);
    setIsAppealing(true);
    try {
      const updated = await submitReviewAppeal(appealTargetId, appealReason);
      if (updated) {
        setSubmittedReviews((prev) => prev.map((review) => (review.id === updated.id ? updated : review)));
      }
      setAppealReason("");
      setAppealTargetId(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit appeal");
    } finally {
      setIsAppealing(false);
    }
  }

  return (
    <PageScaffold
      title="Reviews & Ratings"
      description="Submit verified post-stay reviews and track moderation outcomes."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <PortalCard title="Write a Review" description="Eligible completed bookings only.">
          <div className="space-y-3">
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs text-gray-600">
              Prompt cadence: 4h (SMS + push + email), 24h (email), 48h final reminder. Review window closes 14 days
              after check-out.
            </div>
            {REVIEW_DRAFTS.map((draft) => (
              <div key={draft.id} className="rounded-lg border border-gray-200 p-3 text-sm">
                <p className="font-medium text-gray-900">{draft.hotelName}</p>
                <p className="text-gray-600">{draft.bookingReference}</p>
                <p className="text-xs text-gray-500">Eligible until {draft.eligibleUntil}</p>
              </div>
            ))}

            <div className="grid gap-2 sm:grid-cols-2">
              <label className="space-y-1 text-sm">
                <span className="text-gray-600">Overall</span>
                <Input type="number" min={1} max={5} value={overall} onChange={(e) => setOverall(Number(e.target.value))} />
              </label>
              <label className="space-y-1 text-sm">
                <span className="text-gray-600">Cleanliness</span>
                <Input type="number" min={1} max={5} value={cleanliness} onChange={(e) => setCleanliness(Number(e.target.value))} />
              </label>
              <label className="space-y-1 text-sm">
                <span className="text-gray-600">Location</span>
                <Input type="number" min={1} max={5} value={location} onChange={(e) => setLocation(Number(e.target.value))} />
              </label>
              <label className="space-y-1 text-sm">
                <span className="text-gray-600">Service</span>
                <Input type="number" min={1} max={5} value={service} onChange={(e) => setService(Number(e.target.value))} />
              </label>
              <label className="space-y-1 text-sm">
                <span className="text-gray-600">Value for Money</span>
                <Input
                  type="number"
                  min={1}
                  max={5}
                  value={valueForMoney}
                  onChange={(e) => setValueForMoney(Number(e.target.value))}
                />
              </label>
              <label className="space-y-1 text-sm">
                <span className="text-gray-600">Check-in Experience</span>
                <Input
                  type="number"
                  min={1}
                  max={5}
                  value={checkinExperience}
                  onChange={(e) => setCheckinExperience(Number(e.target.value))}
                />
              </label>
              <label className="space-y-1 text-sm">
                <span className="text-gray-600">Accuracy</span>
                <Input type="number" min={1} max={5} value={accuracy} onChange={(e) => setAccuracy(Number(e.target.value))} />
              </label>
              <label className="space-y-1 text-sm">
                <span className="text-gray-600">Spiritual Suitability</span>
                <Input
                  type="number"
                  min={1}
                  max={5}
                  value={spiritualSuitability}
                  onChange={(e) => setSpiritualSuitability(Number(e.target.value))}
                />
              </label>
            </div>

            <label className="space-y-1 text-sm">
              <span className="text-gray-600">Review text</span>
              <textarea
                className="min-h-28 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
                maxLength={1000}
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Share your experience to help fellow pilgrims..."
              />
              <p className="text-xs text-gray-500">{reviewText.length}/1000</p>
            </label>

            {error ? <ErrorState message={error} onRetry={() => setError(null)} /> : null}

            <Button
              className="rounded-lg bg-[#1e5631] text-white hover:bg-[#1e5631]/90"
              onClick={() => void handleSubmitReview()}
              disabled={isSubmitting || reviewText.trim().length < 20}
            >
              {isSubmitting ? "Submitting..." : "Submit Review"}
            </Button>
          </div>
        </PortalCard>

        <PortalCard
          title="Moderation Status"
          description="Track your submitted reviews through publication workflow."
        >
          {isLoading ? <LoadingState rows={2} /> : null}
          {!isLoading ? (
            <div className="space-y-2">
              {submittedReviews.map((review) => (
                <article key={review.id} className="rounded-lg border border-gray-200 p-3 text-sm">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-gray-900">{review.hotelName}</p>
                      <p className="text-xs text-gray-500">{review.bookingReference}</p>
                    </div>
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-medium ${REVIEW_STATUS_STYLES[review.moderationStatus]}`}
                    >
                      {review.moderationStatus.replace("_", " ")}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap gap-2">
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-medium ${
                        REVIEW_SLA_STYLES[review.moderationSlaState ?? "within_sla"]
                      }`}
                    >
                      {review.moderationSlaState ?? "within_sla"}
                    </span>
                    <span className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-700">
                      Stage: {review.moderationQueueStage ?? "manual_review"}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-gray-500">Submitted: {review.submittedAt}</p>
                  <p className="mt-1 text-xs text-gray-500">
                    Moderation SLA deadline: {review.moderationDeadlineAt ?? "n/a"}
                  </p>
                  {review.moderationNote ? (
                    <p className="mt-1 text-xs text-gray-600">Moderation note: {review.moderationNote}</p>
                  ) : null}
                  {review.appealStatus ? (
                    <p className="mt-1 text-xs text-gray-500">Appeal: {review.appealStatus.replace("_", " ")}</p>
                  ) : null}
                  {(review.moderationStatus === "rejected" ||
                    review.moderationStatus === "changes_requested") &&
                  review.appealStatus !== "pending" ? (
                    <div className="mt-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="rounded-md"
                        onClick={() => setAppealTargetId(review.id)}
                      >
                        File Appeal
                      </Button>
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          ) : null}

          {appealTargetId ? (
            <div className="mt-3 rounded-lg border border-gray-200 bg-gray-50 p-3">
              <label className="space-y-1 text-sm">
                <span className="text-gray-700">Appeal reason</span>
                <textarea
                  className="min-h-20 w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
                  value={appealReason}
                  onChange={(e) => setAppealReason(e.target.value)}
                  placeholder="Explain why this moderation decision should be reviewed..."
                />
              </label>
              <div className="mt-2 flex items-center gap-2">
                <Button
                  size="sm"
                  className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90"
                  onClick={() => void handleSubmitAppeal()}
                  disabled={isAppealing || appealReason.trim().length < 20}
                >
                  {isAppealing ? "Submitting..." : "Submit Appeal"}
                </Button>
                <Button size="sm" variant="outline" className="rounded-md" onClick={() => setAppealTargetId(null)}>
                  Cancel
                </Button>
              </div>
            </div>
          ) : null}
        </PortalCard>
      </div>
    </PageScaffold>
  );
}
