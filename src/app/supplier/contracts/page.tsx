"use client";

import { useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { Button } from "@/components/ui/button";

const CONTRACTS = [
  {
    id: "CTR-2026-001",
    type: "Hotel Supply Agreement",
    commission: "15%",
    validUntil: "2027-12-31",
    status: "active",
  },
  {
    id: "CTR-2026-002",
    type: "Seasonal Hajj Addendum",
    commission: "12%",
    validUntil: "2026-08-01",
    status: "pending_signature",
  },
] as const;

const STATUS_STYLE: Record<(typeof CONTRACTS)[number]["status"], string> = {
  active: "bg-emerald-50 text-emerald-700",
  pending_signature: "bg-amber-50 text-amber-700",
};

export default function SupplierContractsPage() {
  const [dualApprovalState, setDualApprovalState] = useState<"not_required" | "pending_second_approval" | "approved">(
    "not_required"
  );
  return (
    <PageScaffold
      title="Supplier Contracts"
      description="Review contract terms, commissions, and signature status for supplier agreements."
    >
      <RoleGuard allowed={["supplier"]}>
        <RoleWorkspace
          role="supplier"
          title="Contract Management"
          description="Active agreements and pending signature workflows."
        >
          <div className="space-y-2">
            {CONTRACTS.map((contract) => (
              <article key={contract.id} className="rounded-lg border border-gray-200 p-3 text-sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-900">{contract.type}</p>
                    <p className="text-xs text-gray-500">{contract.id}</p>
                  </div>
                  <span className={`rounded-full px-2 py-1 text-xs font-medium ${STATUS_STYLE[contract.status]}`}>
                    {contract.status.replace("_", " ")}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-600">
                  <p>Commission: {contract.commission}</p>
                  <p>Valid until: {contract.validUntil}</p>
                </div>
                <div className="mt-3 flex gap-2">
                  <Button variant="outline" className="rounded-md">View Terms</Button>
                  <Button className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90">
                    {contract.status === "active" ? "Download PDF" : "Sign Contract"}
                  </Button>
                </div>
              </article>
            ))}
          </div>

          <section className="mt-4 rounded-lg border border-gray-200 p-4">
            <h3 className="text-sm font-semibold text-gray-900">High-Risk Contract Action Governance</h3>
            <p className="mt-1 text-xs text-gray-600">
              Commission or pricing changes above threshold require two-person approval.
            </p>
            <div className="mt-3">
              <select
                value={dualApprovalState}
                onChange={(e) => setDualApprovalState(e.target.value as typeof dualApprovalState)}
                className="h-9 rounded-md border border-gray-200 px-2 text-sm"
              >
                <option value="not_required">Not required</option>
                <option value="pending_second_approval">Pending second approval</option>
                <option value="approved">Approved</option>
              </select>
            </div>
          </section>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
