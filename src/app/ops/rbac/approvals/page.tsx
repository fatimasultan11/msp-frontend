"use client";

import { useEffect, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { ErrorState, LoadingState } from "@/components/pilgrim/ui/PageStates";
import { Button } from "@/components/ui/button";
import {
  expirePendingApprovals,
  getCriticalApprovalRequests,
  RBAC_PERMISSION_MATRIX,
  resolveCriticalApproval,
  type CriticalApprovalRequest,
} from "@/lib/mock-services";
import { cn } from "@/lib/utils";

function approvalStatusClass(status: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    status === "pending_second_approval" && "bg-amber-100 text-amber-700",
    status === "approved" && "bg-emerald-100 text-emerald-700",
    status === "rejected" && "bg-red-100 text-red-700",
    status === "expired" && "bg-gray-100 text-gray-700"
  );
}

export default function RbacApprovalsPage() {
  const [requests, setRequests] = useState<CriticalApprovalRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [resolvingId, setResolvingId] = useState<string | null>(null);

  useEffect(() => {
    async function loadRequests() {
      setError(null);
      setIsLoading(true);
      try {
        const data = await getCriticalApprovalRequests();
        setRequests(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load approval queue");
      } finally {
        setIsLoading(false);
      }
    }
    void loadRequests();
  }, []);

  async function handleResolve(id: string, decision: "approved" | "rejected") {
    setError(null);
    setMessage(null);
    setResolvingId(id);
    try {
      const updated = await resolveCriticalApproval(id, decision);
      if (updated) {
        setRequests((prev) => prev.map((row) => (row.id === updated.id ? updated : row)));
      }
      setMessage(decision === "approved" ? `Approval ${id} approved.` : `Approval ${id} rejected.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to resolve approval");
    } finally {
      setResolvingId(null);
    }
  }

  async function handleExpirePending() {
    setError(null);
    setMessage(null);
    setResolvingId("bulk-expire");
    try {
      const updated = await expirePendingApprovals();
      setRequests(updated);
      setMessage("All pending approvals were marked as expired (mock timeout).");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to expire approvals");
    } finally {
      setResolvingId(null);
    }
  }

  return (
    <PageScaffold
      title="RBAC Approval Workflows"
      description="Two-person authorization controls and critical action permission matrix."
    >
      <RoleGuard allowed={["ops", "compliance"]}>
        <RoleWorkspace
          role="ops"
          title="Critical Approvals"
          description="Approve or reject second-factor governance actions."
        >
          {error ? <ErrorState message={error} onRetry={() => setError(null)} /> : null}
          {message ? (
            <div className="mb-3 rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-800">
              {message}
            </div>
          ) : null}

          {isLoading ? <LoadingState rows={2} /> : null}
          <div className="mb-3">
            <Button
              size="sm"
              variant="outline"
              className="rounded-md"
              onClick={() => void handleExpirePending()}
              disabled={resolvingId === "bulk-expire"}
            >
              {resolvingId === "bulk-expire" ? "Applying..." : "Simulate 24h Timeout"}
            </Button>
          </div>

          {!isLoading ? (
            <div className="space-y-2">
              {requests.map((request) => (
                <article key={request.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-gray-900">{request.action}</p>
                      <p className="text-xs text-gray-500">
                        {request.id} • Initiator: {request.initiatorRole} • Second approver: {request.secondApproverRole}
                      </p>
                      <p className="text-xs text-gray-500">
                        Requested {request.requestedAt} • Reason: {request.reason}
                      </p>
                    </div>
                    <span className={approvalStatusClass(request.status)}>{request.status.replace("_", " ")}</span>
                  </div>
                  {request.status === "pending_second_approval" ? (
                    <div className="mt-3 flex items-center gap-2">
                      <Button
                        size="sm"
                        className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90"
                        onClick={() => void handleResolve(request.id, "approved")}
                        disabled={resolvingId === request.id}
                      >
                        {resolvingId === request.id ? "Applying..." : "Approve"}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="rounded-md border-red-200 text-red-700 hover:bg-red-50"
                        onClick={() => void handleResolve(request.id, "rejected")}
                        disabled={resolvingId === request.id}
                      >
                        Reject
                      </Button>
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          ) : null}

          <section className="mt-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">Role Permission Matrix (Spec Roles)</h3>
            <div className="mt-2 overflow-x-auto">
              <table className="min-w-full text-left text-xs">
                <thead className="text-gray-500">
                  <tr>
                    <th className="px-2 py-2">Role</th>
                    <th className="px-2 py-2">High Refund</th>
                    <th className="px-2 py-2">Gov Credentials</th>
                    <th className="px-2 py-2">Supplier Ban</th>
                    <th className="px-2 py-2">Hardware Token</th>
                    <th className="px-2 py-2">VPN</th>
                  </tr>
                </thead>
                <tbody>
                  {RBAC_PERMISSION_MATRIX.map((row) => (
                    <tr key={row.role} className="border-t border-gray-100">
                      <td className="px-2 py-2 text-gray-900">{row.role}</td>
                      <td className="px-2 py-2 text-gray-700">{row.canApproveHighRefunds ? "Yes" : "No"}</td>
                      <td className="px-2 py-2 text-gray-700">{row.canChangeGovCredentials ? "Yes" : "No"}</td>
                      <td className="px-2 py-2 text-gray-700">{row.canBanSupplier ? "Yes" : "No"}</td>
                      <td className="px-2 py-2 text-gray-700">{row.requiresHardwareToken ? "Required" : "No"}</td>
                      <td className="px-2 py-2 text-gray-700">{row.requiresVpn ? "Required" : "No"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
