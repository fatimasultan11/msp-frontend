"use client";

import { useEffect, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { ErrorState, LoadingState } from "@/components/pilgrim/ui/PageStates";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getSubmittedReviews, markReviewSla, moderateReview, resolveReviewAppeal } from "@/lib/mock-services";
import type { SubmittedReview } from "@/types/workflows";
import { cn } from "@/lib/utils";

function moderationClass(status: SubmittedReview["moderationStatus"]) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    status === "under_review" && "bg-blue-100 text-blue-700",
    status === "published" && "bg-emerald-100 text-emerald-700",
    status === "changes_requested" && "bg-amber-100 text-amber-700",
    status === "rejected" && "bg-red-100 text-red-700"
  );
}

function slaClass(state?: SubmittedReview["moderationSlaState"]) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    state === "within_sla" && "bg-emerald-100 text-emerald-700",
    state === "breached" && "bg-red-100 text-red-700",
    !state && "bg-gray-100 text-gray-700"
  );
}

export default function ReviewsModerationPage() {
  const [reviews, setReviews] = useState<SubmittedReview[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [moderationNote, setModerationNote] = useState("Complies with policy requirements.");

  useEffect(() => {
    async function loadReviews() {
      setError(null);
      setIsLoading(true);
      try {
        const data = await getSubmittedReviews();
        setReviews(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load moderation queue");
      } finally {
        setIsLoading(false);
      }
    }
    void loadReviews();
  }, []);

  async function handleModeration(
    reviewId: string,
    decision: "publish" | "request_changes" | "reject"
  ) {
    setError(null);
    setActiveId(reviewId);
    try {
      const updated = await moderateReview(reviewId, decision, moderationNote);
      if (updated) {
        setReviews((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit moderation decision");
    } finally {
      setActiveId(null);
    }
  }

  async function handleSla(reviewId: string, state: "within_sla" | "breached") {
    setError(null);
    setActiveId(reviewId);
    try {
      const updated = await markReviewSla(reviewId, state);
      if (updated) {
        setReviews((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update SLA state");
    } finally {
      setActiveId(null);
    }
  }

  async function handleAppeal(reviewId: string, decision: "accepted" | "rejected") {
    setError(null);
    setActiveId(reviewId);
    try {
      const updated = await resolveReviewAppeal(reviewId, decision);
      if (updated) {
        setReviews((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to resolve appeal");
    } finally {
      setActiveId(null);
    }
  }

  return (
    <PageScaffold
      title="Review Moderation Queue"
      description="Trust & Safety moderation actions with publish, request changes, and reject states."
    >
      <RoleGuard allowed={["ops", "compliance"]}>
        <RoleWorkspace
          role="ops"
          title="Moderation Console"
          description="Apply stage-2 moderation outcomes and policy notes."
        >
          {error ? <ErrorState message={error} onRetry={() => setError(null)} /> : null}
          {isLoading ? <LoadingState rows={3} /> : null}
          {!isLoading ? (
            <div className="space-y-3">
              <label className="space-y-1 text-sm">
                <span className="text-gray-600">Moderation note template</span>
                <Input value={moderationNote} onChange={(e) => setModerationNote(e.target.value)} />
              </label>

              {reviews.map((review) => (
                <article key={review.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-gray-900">{review.hotelName}</p>
                      <p className="text-xs text-gray-500">
                        {review.bookingReference} • Submitted {review.submittedAt}
                      </p>
                      {review.moderationNote ? (
                        <p className="text-xs text-gray-600">Last note: {review.moderationNote}</p>
                      ) : null}
                      <p className="text-xs text-gray-500">
                        Stage: {review.moderationQueueStage ?? "manual_review"} • Deadline:{" "}
                        {review.moderationDeadlineAt ?? "n/a"}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className={moderationClass(review.moderationStatus)}>
                        {review.moderationStatus.replace("_", " ")}
                      </span>
                      <span className={slaClass(review.moderationSlaState)}>
                        {review.moderationSlaState ?? "within_sla"}
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90"
                      onClick={() => void handleModeration(review.id, "publish")}
                      disabled={activeId === review.id}
                    >
                      Publish
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-md border-amber-300 text-amber-700 hover:bg-amber-50"
                      onClick={() => void handleModeration(review.id, "request_changes")}
                      disabled={activeId === review.id}
                    >
                      Request Changes
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-md border-red-200 text-red-700 hover:bg-red-50"
                      onClick={() => void handleModeration(review.id, "reject")}
                      disabled={activeId === review.id}
                    >
                      Reject
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-md"
                      onClick={() => void handleSla(review.id, "breached")}
                      disabled={activeId === review.id}
                    >
                      Mark SLA Breach
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-md"
                      onClick={() => void handleSla(review.id, "within_sla")}
                      disabled={activeId === review.id}
                    >
                      Mark SLA OK
                    </Button>
                    {review.appealStatus === "pending" ? (
                      <>
                        <Button
                          size="sm"
                          variant="outline"
                          className="rounded-md border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                          onClick={() => void handleAppeal(review.id, "accepted")}
                          disabled={activeId === review.id}
                        >
                          Accept Appeal
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="rounded-md border-red-200 text-red-700 hover:bg-red-50"
                          onClick={() => void handleAppeal(review.id, "rejected")}
                          disabled={activeId === review.id}
                        >
                          Reject Appeal
                        </Button>
                      </>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          ) : null}
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
