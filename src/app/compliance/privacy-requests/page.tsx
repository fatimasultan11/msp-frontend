"use client";

import { useEffect, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { ErrorState, LoadingState } from "@/components/pilgrim/ui/PageStates";
import { Button } from "@/components/ui/button";
import { getPrivacyRequests, updatePrivacyRequestStatus } from "@/lib/mock-services";
import { cn } from "@/lib/utils";
import type { PrivacyRequest } from "@/types/enterpriseOps";

function requestStatusClass(status: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    status === "submitted" && "bg-gray-100 text-gray-700",
    status === "under_review" && "bg-blue-100 text-blue-700",
    status === "fulfilled" && "bg-emerald-100 text-emerald-700",
    status === "rejected" && "bg-red-100 text-red-700"
  );
}

export default function CompliancePrivacyRequestsPage() {
  const [requests, setRequests] = useState<PrivacyRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [decisionMode, setDecisionMode] = useState<"standard" | "legal_hold_review" | "expedite_due_soon">(
    "standard"
  );
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      setError(null);
      setIsLoading(true);
      try {
        setRequests(await getPrivacyRequests());
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load privacy requests");
      } finally {
        setIsLoading(false);
      }
    }
    void load();
  }, []);

  async function onStatusChange(requestId: string, status: PrivacyRequest["status"]) {
    setError(null);
    setActiveId(requestId);
    try {
      const updated = await updatePrivacyRequestStatus(requestId, status);
      if (updated) setRequests((prev) => prev.map((item) => (item.id === requestId ? updated : item)));
      setMessage(`Request ${requestId} moved to ${status.replace("_", " ")}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to update request");
    } finally {
      setActiveId(null);
    }
  }

  return (
    <PageScaffold
      title="Privacy Requests"
      description="Track GDPR/PDPL access, erasure, portability, and correction requests."
    >
      <RoleGuard allowed={["compliance"]}>
        <RoleWorkspace
          role="compliance"
          title="Data Subject Requests"
          description="Monitor SLA windows and fulfill privacy obligations."
        >
          {message ? (
            <div className="mb-3 rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-800">
              {message}
            </div>
          ) : null}
          <section className="mb-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">Decision Workflow Mode</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {(["standard", "legal_hold_review", "expedite_due_soon"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setDecisionMode(mode)}
                  className={`rounded-md border px-3 py-1 text-xs ${
                    decisionMode === mode
                      ? "border-[#1e5631] bg-[#1e5631] text-white"
                      : "border-gray-200 text-gray-700"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-gray-600">
              {decisionMode === "standard"
                ? "Standard privacy request adjudication."
                : decisionMode === "legal_hold_review"
                  ? "Legal-hold review mode requires compliance sign-off before fulfillment."
                  : "Expedite mode prioritizes requests due within 7 days."}
            </p>
          </section>
          {isLoading ? <LoadingState rows={2} /> : null}
          {error ? <ErrorState message={error} onRetry={() => setError(null)} /> : null}
          <div className="space-y-2">
            {requests.map((row) => (
              <article key={row.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-900">{row.id}</p>
                    <p className="text-xs text-gray-500">
                      {row.requester} • {row.type} • Submitted {row.submittedAt}
                    </p>
                    <p className="text-xs text-gray-500">SLA due in {row.dueInDays} days</p>
                  </div>
                  <span className={requestStatusClass(row.status)}>{row.status.replace("_", " ")}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 rounded-md text-xs"
                    onClick={() => void onStatusChange(row.id, "under_review")}
                    disabled={activeId === row.id}
                  >
                    Move to Review
                  </Button>
                  <Button
                    size="sm"
                    className="h-7 rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90 text-xs"
                    onClick={() => void onStatusChange(row.id, "fulfilled")}
                    disabled={activeId === row.id}
                  >
                    Fulfill
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 rounded-md border-red-200 text-red-700 hover:bg-red-50 text-xs"
                    onClick={() => void onStatusChange(row.id, "rejected")}
                    disabled={activeId === row.id}
                  >
                    Reject
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
