"use client";

import { useEffect, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { Button } from "@/components/ui/button";
import { SANCTIONS_CASES, APPROVAL_REQUESTS } from "@/data/mock/enterpriseOps";
import {
  getCriticalApprovalRequests,
  resolveCriticalApproval,
  type CriticalApprovalRequest,
} from "@/lib/mock-services";
import { cn } from "@/lib/utils";

function caseStatusClass(status: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    status === "open" && "bg-amber-100 text-amber-700",
    status === "false_positive" && "bg-blue-100 text-blue-700",
    status === "confirmed" && "bg-red-100 text-red-700"
  );
}

function approvalStatusClass(status: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    status === "pending_second_approval" && "bg-amber-100 text-amber-700",
    status === "approved" && "bg-emerald-100 text-emerald-700",
    status === "rejected" && "bg-red-100 text-red-700",
    status === "expired" && "bg-gray-100 text-gray-700"
  );
}

export default function ComplianceSanctionsPage() {
  const [liveApprovals, setLiveApprovals] = useState<CriticalApprovalRequest[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [caseMode, setCaseMode] = useState<"normal" | "possible_match_burst" | "manual_committee">("normal");
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    async function loadApprovals() {
      setLiveApprovals(await getCriticalApprovalRequests());
    }
    void loadApprovals();
  }, []);

  async function onResolve(id: string, decision: "approved" | "rejected") {
    setActiveId(id);
    const updated = await resolveCriticalApproval(id, decision);
    if (updated) {
      setLiveApprovals((prev) => prev.map((item) => (item.id === id ? updated : item)));
      setMessage(`Approval ${id} marked ${decision}.`);
    }
    setActiveId(null);
  }

  return (
    <PageScaffold
      title="Sanctions & Dual Approvals"
      description="Review sanctions screening outcomes and two-person authorization requests."
    >
      <RoleGuard allowed={["compliance"]}>
        <RoleWorkspace
          role="compliance"
          title="Compliance Gatekeeping"
          description="Protect high-risk actions with sanctions checks and second approver controls."
        >
          {message ? (
            <div className="mb-3 rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-800">
              {message}
            </div>
          ) : null}
          <section className="mb-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">Sanctions Decision Mode</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {(["normal", "possible_match_burst", "manual_committee"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setCaseMode(mode)}
                  className={`rounded-md border px-2 py-1 text-xs ${
                    caseMode === mode
                      ? "border-[#1e5631] bg-[#1e5631] text-white"
                      : "border-gray-200 text-gray-700"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-gray-600">
              {caseMode === "normal"
                ? "Standard sanctions triage."
                : caseMode === "possible_match_burst"
                  ? "Possible-match burst mode routes medium-confidence cases to accelerated review."
                  : "Manual committee mode requires second-level adjudication before disposition."}
            </p>
          </section>
          <section className="space-y-2">
            <h3 className="text-sm font-semibold text-gray-900">Sanctions Screening Cases</h3>
            {SANCTIONS_CASES.map((row) => (
              <article key={row.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-900">{row.entity}</p>
                    <p className="text-xs text-gray-500">
                      {row.id} • {row.entityType} • {row.source} • confidence {row.confidence}
                    </p>
                    <p className="text-xs text-gray-500">Updated {row.updatedAt}</p>
                  </div>
                  <span className={caseStatusClass(row.status)}>{row.status.replace("_", " ")}</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 rounded-md text-xs"
                    onClick={() => setMessage(`Case ${row.id} marked as false positive (mock).`)}
                  >
                    Mark False Positive
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 rounded-md text-xs"
                    onClick={() => setMessage(`Case ${row.id} escalated to committee (mock).`)}
                  >
                    Escalate Committee
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 rounded-md border-red-200 text-red-700 hover:bg-red-50 text-xs"
                    onClick={() => setMessage(`Case ${row.id} confirmed and blocked (mock).`)}
                  >
                    Confirm Match
                  </Button>
                </div>
              </article>
            ))}
          </section>

          <section className="mt-4 space-y-2">
            <h3 className="text-sm font-semibold text-gray-900">Two-Person Approval Queue</h3>
            {APPROVAL_REQUESTS.map((row) => (
              <article key={row.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-900">{row.action}</p>
                    <p className="text-xs text-gray-500">
                      {row.id} • Initiator: {row.initiator} • Second approver: {row.secondApprover}
                    </p>
                    <p className="text-xs text-gray-500">Requested {row.requestedAt}</p>
                  </div>
                  <span className={approvalStatusClass(row.status)}>{row.status.replace("_", " ")}</span>
                </div>
              </article>
            ))}
            {liveApprovals.map((row) => (
              <article key={row.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-900">{row.action}</p>
                    <p className="text-xs text-gray-500">
                      {row.id} • Initiator: {row.initiatorRole} • Second approver: {row.secondApproverRole}
                    </p>
                    <p className="text-xs text-gray-500">Requested {row.requestedAt}</p>
                  </div>
                  <span className={approvalStatusClass(row.status)}>{row.status.replace("_", " ")}</span>
                </div>
                {row.status === "pending_second_approval" ? (
                  <div className="mt-2 flex gap-2">
                    <Button
                      size="sm"
                      className="h-7 rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90 text-xs"
                      onClick={() => void onResolve(row.id, "approved")}
                      disabled={activeId === row.id}
                    >
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 rounded-md border-red-200 text-red-700 hover:bg-red-50 text-xs"
                      onClick={() => void onResolve(row.id, "rejected")}
                      disabled={activeId === row.id}
                    >
                      Reject
                    </Button>
                  </div>
                ) : null}
              </article>
            ))}
          </section>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
