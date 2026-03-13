"use client";

import { useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { Button } from "@/components/ui/button";

const CHECKLIST = [
  { item: "Commercial Registration (CR)", status: "verified" },
  { item: "Tourism Operating License", status: "pending_review" },
  { item: "Tax Registration", status: "verified" },
  { item: "Insurance Certificate", status: "missing" },
  { item: "Bank Settlement Details", status: "verified" },
] as const;

const STATUS_STYLE: Record<(typeof CHECKLIST)[number]["status"], string> = {
  verified: "bg-emerald-50 text-emerald-700",
  pending_review: "bg-amber-50 text-amber-700",
  missing: "bg-red-50 text-red-700",
};

export default function SupplierOnboardingPage() {
  const [motApiState, setMotApiState] = useState<"online" | "retrying" | "manual_review">("online");
  const [sanctionsState, setSanctionsState] = useState<"clear" | "possible_match" | "confirmed_match">("clear");
  return (
    <PageScaffold
      title="Supplier Onboarding"
      description="Track supplier verification requirements and submit outstanding compliance documents."
    >
      <RoleGuard allowed={["supplier"]}>
        <RoleWorkspace
          role="supplier"
          title="Onboarding Status"
          description="Document and compliance checklist before full supplier activation."
        >
          <div className="mb-3 rounded-lg border border-gray-200 bg-gray-50 p-2 text-xs text-gray-700">
            Verification target: 24h. If Ministry API is unavailable, system retries for 4h before manual review.
          </div>
          <div className="space-y-2">
            {CHECKLIST.map((entry) => (
              <article key={entry.item} className="flex items-center justify-between rounded-lg border border-gray-200 p-3 text-sm">
                <p className="text-gray-900">{entry.item}</p>
                <span className={`rounded-full px-2 py-1 text-xs font-medium ${STATUS_STYLE[entry.status]}`}>
                  {entry.status.replace("_", " ")}
                </span>
              </article>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90">
              Upload Missing Docs
            </Button>
            <Button variant="outline" className="rounded-md">
              Request Manual Review
            </Button>
          </div>

          <section className="mt-4 rounded-lg border border-gray-200 p-4">
            <h3 className="text-sm font-semibold text-gray-900">Compliance Automation Controls</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <label className="space-y-1 text-sm">
                <span className="text-gray-600">Ministry API State</span>
                <select
                  value={motApiState}
                  onChange={(e) => setMotApiState(e.target.value as typeof motApiState)}
                  className="h-9 w-full rounded-md border border-gray-200 px-2 text-sm"
                >
                  <option value="online">Online</option>
                  <option value="retrying">Retrying</option>
                  <option value="manual_review">Manual review fallback</option>
                </select>
              </label>
              <label className="space-y-1 text-sm">
                <span className="text-gray-600">Sanctions Screening</span>
                <select
                  value={sanctionsState}
                  onChange={(e) => setSanctionsState(e.target.value as typeof sanctionsState)}
                  className="h-9 w-full rounded-md border border-gray-200 px-2 text-sm"
                >
                  <option value="clear">Clear</option>
                  <option value="possible_match">Possible match</option>
                  <option value="confirmed_match">Confirmed match</option>
                </select>
              </label>
            </div>
          </section>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
