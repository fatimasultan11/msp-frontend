"use client";

import Link from "next/link";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { PortalCard } from "@/components/pilgrim/ui/PortalCard";
import { DISPUTE_CASES } from "@/data/mock/workflows";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const severityStyles = {
  low: "bg-gray-100 text-gray-700",
  medium: "bg-amber-50 text-amber-700",
  high: "bg-orange-50 text-orange-700",
  critical: "bg-red-50 text-red-700",
} as const;

export default function DisputesPage() {
  const [queueMode, setQueueMode] = useState<"standard" | "supplier_backlog" | "urgent_triage">("standard");

  return (
    <PageScaffold
      title="Dispute Resolution Centre"
      description="Track disputes, review statuses, and open case details."
    >
      <PortalCard
        title="My Disputes"
        description="Structured case queue with severity and status."
        action={
          <Button className="rounded-lg bg-[#1e5631] text-white hover:bg-[#1e5631]/90">
            Open New Dispute
          </Button>
        }
      >
        <div className="mb-3 rounded-lg border border-gray-200 bg-white p-3 text-xs">
          <p className="font-medium text-gray-900">Escalation Queue Mode</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {(["standard", "supplier_backlog", "urgent_triage"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setQueueMode(mode)}
                className={`rounded-md border px-2 py-1 ${
                  queueMode === mode
                    ? "border-[#1e5631] bg-[#1e5631] text-white"
                    : "border-gray-200 text-gray-700"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
          <p className="mt-2 text-gray-600">
            {queueMode === "standard"
              ? "Standard escalation matrix and response SLA."
              : queueMode === "supplier_backlog"
                ? "Supplier backlog mode: supplier-response SLA extended, temporary credit offers prioritized."
                : "Urgent triage mode: critical payment/safety disputes routed to priority responders."}
          </p>
        </div>

        <div className="space-y-2">
          {DISPUTE_CASES.map((dispute) => (
            <article key={dispute.id} className="rounded-lg border border-gray-200 p-3 text-sm">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-medium text-gray-900">{dispute.title}</p>
                  <p className="text-xs text-gray-500">{dispute.id} • {dispute.bookingReference}</p>
                </div>
                <span className={`rounded-full px-2 py-1 text-xs font-medium ${severityStyles[dispute.severity]}`}>
                  {dispute.severity}
                </span>
              </div>
              <p className="mt-2 text-gray-600">
                {dispute.type.replace("_", " ")} • {dispute.status.replace("_", " ")}
              </p>
              <div className="mt-2">
                <Button asChild variant="outline" className="rounded-md">
                  <Link href={`/support/disputes/${dispute.id}`}>View Case</Link>
                </Button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-4 overflow-x-auto rounded-lg border border-gray-200">
          <table className="min-w-full text-left text-xs">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="px-2 py-2">Severity</th>
                <th className="px-2 py-2">Primary Lane</th>
                <th className="px-2 py-2">Escalation</th>
                <th className="px-2 py-2">Target SLA</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-gray-100">
                <td className="px-2 py-2 text-gray-900">Low</td>
                <td className="px-2 py-2 text-gray-700">Support Queue</td>
                <td className="px-2 py-2 text-gray-700">Ops Supervisor</td>
                <td className="px-2 py-2 text-gray-700">48h</td>
              </tr>
              <tr className="border-t border-gray-100">
                <td className="px-2 py-2 text-gray-900">Medium</td>
                <td className="px-2 py-2 text-gray-700">Dispute Specialist</td>
                <td className="px-2 py-2 text-gray-700">Supplier Manager</td>
                <td className="px-2 py-2 text-gray-700">24h</td>
              </tr>
              <tr className="border-t border-gray-100">
                <td className="px-2 py-2 text-gray-900">High</td>
                <td className="px-2 py-2 text-gray-700">Ops + Compliance</td>
                <td className="px-2 py-2 text-gray-700">Control Tower</td>
                <td className="px-2 py-2 text-gray-700">8h</td>
              </tr>
              <tr className="border-t border-gray-100">
                <td className="px-2 py-2 text-gray-900">Critical</td>
                <td className="px-2 py-2 text-gray-700">Emergency Desk</td>
                <td className="px-2 py-2 text-gray-700">Ministry Liaison</td>
                <td className="px-2 py-2 text-gray-700">2h</td>
              </tr>
            </tbody>
          </table>
        </div>
      </PortalCard>
    </PageScaffold>
  );
}
