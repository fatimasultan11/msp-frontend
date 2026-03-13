"use client";

import { useMemo, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  AGENT_KYC_PROFILE,
  AGENT_REVIEWER_STATUS,
  AGENT_VERIFICATION_DOCS,
  AGENT_VERIFICATION_STATE,
  AGENT_VERIFICATION_TIMELINE,
} from "@/data/mock/agentVerification";

function stateClass(state: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    state === "pending_submission" && "bg-gray-100 text-gray-700",
    state === "under_review" && "bg-blue-100 text-blue-700",
    state === "needs_changes" && "bg-amber-100 text-amber-700",
    state === "approved" && "bg-emerald-100 text-emerald-700"
  );
}

function docClass(status: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    status === "missing" && "bg-gray-100 text-gray-700",
    status === "uploaded" && "bg-blue-100 text-blue-700",
    status === "verified" && "bg-emerald-100 text-emerald-700",
    status === "rejected" && "bg-red-100 text-red-700"
  );
}

function reviewerClass(state: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    state === "assigned" && "bg-gray-100 text-gray-700",
    state === "in_progress" && "bg-blue-100 text-blue-700",
    state === "completed" && "bg-emerald-100 text-emerald-700"
  );
}

export default function AgentVerificationPage() {
  const [overallState, setOverallState] = useState(AGENT_VERIFICATION_STATE);
  const [adjudicationLane, setAdjudicationLane] = useState<
    "standard" | "enhanced_due_diligence" | "sanctions_review" | "manual_committee"
  >("standard");
  const [sanctionsState, setSanctionsState] = useState<"clear" | "possible_match" | "confirmed_match">("clear");
  const [slaState, setSlaState] = useState<"within_sla" | "breached">("within_sla");
  const [message, setMessage] = useState<string | null>(null);

  const adjudicationSummary = useMemo(() => {
    if (adjudicationLane === "manual_committee") {
      return "Manual committee adjudication required with two-person approval.";
    }
    if (adjudicationLane === "sanctions_review" || sanctionsState !== "clear") {
      return "Sanctions screening review active. Enhanced evidence checks are required.";
    }
    if (adjudicationLane === "enhanced_due_diligence") {
      return "EDD mode active with expanded ownership/source-of-funds checks.";
    }
    return "Standard compliance adjudication workflow.";
  }, [adjudicationLane, sanctionsState]);

  return (
    <PageScaffold
      title="Agent Verification"
      description="Complete KYC onboarding and track compliance verification progress."
    >
      <RoleGuard allowed={["agent"]}>
        <RoleWorkspace
          role="agent"
          title="B2B Verification"
          description="KYC form, document checklist, and compliance review timeline."
        >
          {message ? (
            <div className="mb-3 rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-800">
              {message}
            </div>
          ) : null}
          <div className="mb-3 inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm">
            <span className="text-gray-600">Overall Status</span>
            <span className={stateClass(overallState)}>
              {overallState.replace("_", " ")}
            </span>
          </div>

          <section className="mb-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">Adjudication Controls</h3>
            <div className="mt-2 grid gap-2 lg:grid-cols-3">
              <label className="space-y-1 text-xs text-gray-600">
                <span>Adjudication Lane</span>
                <select
                  value={adjudicationLane}
                  onChange={(e) => setAdjudicationLane(e.target.value as typeof adjudicationLane)}
                  className="h-9 w-full rounded-md border border-gray-200 px-2 text-sm"
                >
                  <option value="standard">Standard</option>
                  <option value="enhanced_due_diligence">Enhanced Due Diligence</option>
                  <option value="sanctions_review">Sanctions Review</option>
                  <option value="manual_committee">Manual Committee</option>
                </select>
              </label>
              <label className="space-y-1 text-xs text-gray-600">
                <span>Sanctions Screening</span>
                <select
                  value={sanctionsState}
                  onChange={(e) => setSanctionsState(e.target.value as typeof sanctionsState)}
                  className="h-9 w-full rounded-md border border-gray-200 px-2 text-sm"
                >
                  <option value="clear">Clear</option>
                  <option value="possible_match">Possible Match</option>
                  <option value="confirmed_match">Confirmed Match</option>
                </select>
              </label>
              <label className="space-y-1 text-xs text-gray-600">
                <span>SLA State</span>
                <select
                  value={slaState}
                  onChange={(e) => setSlaState(e.target.value as typeof slaState)}
                  className="h-9 w-full rounded-md border border-gray-200 px-2 text-sm"
                >
                  <option value="within_sla">Within SLA</option>
                  <option value="breached">Breached</option>
                </select>
              </label>
            </div>
            <p className="mt-2 text-xs text-gray-600">{adjudicationSummary}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button
                className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90"
                onClick={() => {
                  setOverallState("approved");
                  setMessage("Verification approved in mock adjudication workflow.");
                }}
              >
                Approve Verification
              </Button>
              <Button
                variant="outline"
                className="rounded-md"
                onClick={() => {
                  setOverallState("needs_changes");
                  setMessage("Changes requested with adjudication notes sent to agent (mock).");
                }}
              >
                Request Changes
              </Button>
              <Button
                variant="outline"
                className="rounded-md border-red-200 text-red-700 hover:bg-red-50"
                onClick={() => {
                  setOverallState("under_review");
                  setMessage("Escalated to compliance committee for final adjudication (mock).");
                }}
              >
                Escalate to Committee
              </Button>
            </div>
          </section>

          <div className="grid gap-3 lg:grid-cols-[1.2fr_1fr]">
            <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-900">KYC Onboarding Form</h3>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <input
                  className="h-10 rounded-md border border-gray-200 px-3 text-sm"
                  defaultValue={AGENT_KYC_PROFILE.legalEntityName}
                  aria-label="Legal entity name"
                />
                <input
                  className="h-10 rounded-md border border-gray-200 px-3 text-sm"
                  defaultValue={AGENT_KYC_PROFILE.registrationNumber}
                  aria-label="Registration number"
                />
                <input
                  className="h-10 rounded-md border border-gray-200 px-3 text-sm"
                  defaultValue={AGENT_KYC_PROFILE.countryOfIncorporation}
                  aria-label="Country of incorporation"
                />
                <input
                  className="h-10 rounded-md border border-gray-200 px-3 text-sm"
                  defaultValue={AGENT_KYC_PROFILE.taxNumber}
                  aria-label="Tax number"
                />
                <input
                  className="h-10 rounded-md border border-gray-200 px-3 text-sm"
                  defaultValue={AGENT_KYC_PROFILE.contactName}
                  aria-label="Primary contact name"
                />
                <input
                  className="h-10 rounded-md border border-gray-200 px-3 text-sm"
                  defaultValue={AGENT_KYC_PROFILE.contactEmail}
                  aria-label="Primary contact email"
                />
                <input
                  className="h-10 rounded-md border border-gray-200 px-3 text-sm sm:col-span-2"
                  defaultValue={AGENT_KYC_PROFILE.contactPhone}
                  aria-label="Primary contact phone"
                />
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90">
                  Save KYC
                </Button>
                <Button variant="outline" className="rounded-md">
                  Submit for Review
                </Button>
              </div>
            </section>

            <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-900">Reviewer Status</h3>
              <div className="mt-2 space-y-2">
                {AGENT_REVIEWER_STATUS.map((reviewer) => (
                  <article key={reviewer.id} className="rounded-lg border border-gray-200 bg-white p-3 text-xs shadow-sm">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-medium text-gray-900">{reviewer.reviewerName}</p>
                        <p className="text-gray-500">{reviewer.queue}</p>
                      </div>
                      <span className={reviewerClass(reviewer.state)}>
                        {reviewer.state.replace("_", " ")}
                      </span>
                    </div>
                    <p className="mt-1 text-gray-500">SLA: {reviewer.slaHours}h</p>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <div className="mt-3 grid gap-3 lg:grid-cols-[1.2fr_1fr]">
            <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-900">Document Checklist</h3>
              <div className="mt-2 space-y-2">
                {AGENT_VERIFICATION_DOCS.map((doc) => (
                  <article key={doc.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-medium text-gray-900">
                          {doc.title}
                          {doc.required ? (
                            <span className="ml-1 text-[11px] font-medium text-red-600">*</span>
                          ) : null}
                        </p>
                        {doc.note ? <p className="text-xs text-gray-500">{doc.note}</p> : null}
                      </div>
                      <span className={docClass(doc.status)}>{doc.status}</span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <Button variant="outline" className="rounded-md">
                        Upload / Replace
                      </Button>
                      <Button variant="outline" className="rounded-md">
                        Preview
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-900">Verification Timeline</h3>
              <ol className="mt-2 space-y-2">
                {AGENT_VERIFICATION_TIMELINE.map((event) => (
                  <li key={event.id} className="rounded-lg border border-gray-200 bg-white p-3 text-xs shadow-sm">
                    <p className="font-medium text-gray-900">{event.title}</p>
                    <p className="text-gray-500">{event.date}</p>
                    <p className="mt-1 text-gray-600">{event.detail}</p>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
