"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { PortalCard } from "@/components/pilgrim/ui/PortalCard";
import { DISPUTE_CASES } from "@/data/mock/workflows";
import { Button } from "@/components/ui/button";
import type { DisputeCase } from "@/types/workflows";

export default function DisputeDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const dispute = DISPUTE_CASES.find((item) => item.id === id);
  const [status, setStatus] = useState<DisputeCase["status"]>(dispute?.status ?? "open");
  const [escalationPath, setEscalationPath] = useState<
    "none" | "ops_supervisor" | "compliance" | "ministry_liaison"
  >("none");
  const [message, setMessage] = useState<string | null>(null);
  const slaTarget = useMemo(() => {
    if (!dispute) return "N/A";
    if (dispute.severity === "critical") return "2h";
    if (dispute.severity === "high") return "8h";
    if (dispute.severity === "medium") return "24h";
    return "48h";
  }, [dispute]);

  return (
    <PageScaffold
      title={`Dispute Case - ${id}`}
      description="View case timeline, evidence status, and suggested resolution."
    >
      {!dispute ? (
        <PortalCard title="Case not found">
          <p className="text-sm text-gray-600">This dispute case does not exist in mock data.</p>
        </PortalCard>
      ) : (
        <div className="space-y-4">
          {message ? (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-800">
              {message}
            </div>
          ) : null}
          <PortalCard title={dispute.title} description={`${dispute.bookingReference} • ${dispute.createdAt}`}>
            <dl className="grid gap-2 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-gray-500">Type</dt>
                <dd className="font-medium text-gray-900">{dispute.type.replace("_", " ")}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Severity</dt>
                <dd className="font-medium text-gray-900">{dispute.severity}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Status</dt>
                <dd className="font-medium text-gray-900">{status.replace("_", " ")}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Assigned Team</dt>
                <dd className="font-medium text-gray-900">Customer Support</dd>
              </div>
              <div>
                <dt className="text-gray-500">Escalation Path</dt>
                <dd className="font-medium text-gray-900">{escalationPath.replace("_", " ")}</dd>
              </div>
              <div>
                <dt className="text-gray-500">SLA Target</dt>
                <dd className="font-medium text-gray-900">{slaTarget}</dd>
              </div>
            </dl>
          </PortalCard>

          <PortalCard title="Resolution Actions" description="Mock actions for case closure workflow.">
            <div className="flex flex-wrap gap-2">
              <Button
                className="rounded-lg bg-[#1e5631] text-white hover:bg-[#1e5631]/90"
                onClick={() => {
                  setStatus("resolved");
                  setMessage("Partial refund proposal accepted and case marked resolved (mock).");
                }}
              >
                Propose Partial Refund
              </Button>
              <Button
                variant="outline"
                className="rounded-lg"
                onClick={() => {
                  setStatus("awaiting_supplier");
                  setMessage("Supplier response requested. Case moved to awaiting supplier (mock).");
                }}
              >
                Request Supplier Response
              </Button>
              <Button
                variant="outline"
                className="rounded-lg border-red-200 text-red-700 hover:bg-red-50"
                onClick={() => {
                  setStatus("escalated");
                  setEscalationPath("ops_supervisor");
                  setMessage("Case escalated to operations supervisor (mock).");
                }}
              >
                Escalate Case
              </Button>
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              <Button
                variant="outline"
                className="rounded-md"
                onClick={() => {
                  setEscalationPath("ops_supervisor");
                  setMessage("Escalation path set to Ops Supervisor (mock).");
                }}
              >
                Route to Ops
              </Button>
              <Button
                variant="outline"
                className="rounded-md"
                onClick={() => {
                  setEscalationPath("compliance");
                  setMessage("Escalation path set to Compliance (mock).");
                }}
              >
                Route to Compliance
              </Button>
              <Button
                variant="outline"
                className="rounded-md"
                onClick={() => {
                  setEscalationPath("ministry_liaison");
                  setMessage("Escalation path set to Ministry Liaison (mock).");
                }}
              >
                Route to Ministry
              </Button>
            </div>
          </PortalCard>
        </div>
      )}

      <div className="mt-4">
        <Button asChild variant="ghost" className="rounded-md px-0 text-[#1e5631]">
          <Link href="/support/disputes">Back to disputes</Link>
        </Button>
      </div>
    </PageScaffold>
  );
}
