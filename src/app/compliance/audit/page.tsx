"use client";

import { useEffect, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { ErrorState, LoadingState } from "@/components/pilgrim/ui/PageStates";
import { opsApi } from "@/lib/api/ops-api";
import { cn } from "@/lib/utils";
import type { AuditEventRecord } from "@/types/platformOps";

function outcomeClass(outcome: AuditEventRecord["outcome"]) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    outcome === "success" && "bg-emerald-100 text-emerald-700",
    outcome === "warning" && "bg-amber-100 text-amber-700",
    outcome === "failed" && "bg-red-100 text-red-700"
  );
}

export default function ComplianceAuditPage() {
  const [auditEvents, setAuditEvents] = useState<AuditEventRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadEvents() {
    setError(null);
    setIsLoading(true);
    try {
      const events = await opsApi.getAuditEvents();
      setAuditEvents(events);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load audit events");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void loadEvents();
  }, []);

  return (
    <PageScaffold
      title="Compliance & Audit"
      description="Immutable audit and privacy workspace for governance teams."
    >
      <RoleGuard allowed={["compliance"]}>
        <RoleWorkspace
          role="compliance"
          title="Audit Console"
          description="Track policy compliance, privacy requests, and high-risk approvals."
        >
          {isLoading ? <LoadingState rows={3} /> : null}
          {error ? <ErrorState message={error} onRetry={() => void loadEvents()} /> : null}
          {!isLoading && !error ? (
            <>
          <div className="space-y-2">
            <article className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-medium text-gray-900">Pending Privacy Requests</p>
              <p className="text-xs text-gray-500">7 requests due within 5 business days</p>
            </article>
            <article className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-medium text-gray-900">Two-person approvals pending</p>
              <p className="text-xs text-gray-500">3 high-risk actions awaiting second approver</p>
            </article>
            <article className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-medium text-gray-900">Audit integrity check</p>
              <p className="text-xs text-emerald-700">Last verification successful</p>
            </article>
          </div>

          <section className="mt-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">Recent Audit Events</h3>
            <div className="mt-2 space-y-2">
              {auditEvents.slice(0, 8).map((event) => (
                <article key={event.id} className="rounded-lg border border-gray-200 bg-white p-3 text-sm">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-gray-900">{event.action}</p>
                      <p className="text-xs text-gray-500">
                        {event.resource} • {event.timestamp}
                      </p>
                      <p className="text-xs text-gray-600">{event.detail}</p>
                    </div>
                    <span className={outcomeClass(event.outcome)}>{event.outcome}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
            </>
          ) : null}
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
