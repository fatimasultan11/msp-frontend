"use client";

import { useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function HostOnboardingPage() {
  const [company, setCompany] = useState("Al Rahma Properties");
  const [license, setLicense] = useState("LIC-2026-0019");
  const [ownerDoc, setOwnerDoc] = useState("");
  const [identityState, setIdentityState] = useState<"automated_pass" | "manual_review" | "failed">(
    "automated_pass"
  );
  const [propertyProofState, setPropertyProofState] = useState<"verified" | "under_review" | "rejected">(
    "under_review"
  );
  const [policyScreenState, setPolicyScreenState] = useState<"clean" | "flagged" | "blocked">("clean");
  const [message, setMessage] = useState<string | null>(null);

  return (
    <PageScaffold
      title="Host Onboarding"
      description="Complete identity verification and property proof before listing goes live."
    >
      <RoleGuard allowed={["host"]}>
        <RoleWorkspace
          role="host"
          title="Onboarding Checklist"
          description="Step-by-step host onboarding with document readiness."
        >
          {message ? (
            <div className="mb-3 rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-800">
              {message}
            </div>
          ) : null}
          <div className="grid gap-4 lg:grid-cols-2">
            <section className="space-y-3 rounded-lg border border-gray-200 p-3">
              <h3 className="font-medium text-gray-900">Business Details</h3>
              <label className="space-y-1 text-sm">
                <span className="text-gray-600">Company Name</span>
                <Input value={company} onChange={(e) => setCompany(e.target.value)} />
              </label>
              <label className="space-y-1 text-sm">
                <span className="text-gray-600">License Number</span>
                <Input value={license} onChange={(e) => setLicense(e.target.value)} />
              </label>
            </section>

            <section className="space-y-3 rounded-lg border border-gray-200 p-3">
              <h3 className="font-medium text-gray-900">Ownership Proof</h3>
              <input
                type="file"
                className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
                onChange={(e) => setOwnerDoc(e.target.files?.[0]?.name ?? "")}
              />
              {ownerDoc ? <p className="text-xs text-gray-600">Selected: {ownerDoc}</p> : null}
              <Button
                className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90"
                onClick={() =>
                  setMessage("Verification submitted. Manual moderation SLA: 24h for flagged onboarding.")
                }
              >
                Submit Verification
              </Button>
            </section>
          </div>

          <section className="mt-4 rounded-lg border border-gray-200 p-4">
            <h3 className="text-sm font-semibold text-gray-900">Compliance Automation States</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <article className="rounded-lg border border-gray-200 p-3 text-sm">
                <p className="font-medium text-gray-900">Identity Verification</p>
                <p className="mt-1 text-xs text-gray-500">OCR + face match + liveness check</p>
                <select
                  value={identityState}
                  onChange={(e) => setIdentityState(e.target.value as typeof identityState)}
                  className="mt-2 h-9 w-full rounded-md border border-gray-200 px-2 text-xs"
                >
                  <option value="automated_pass">Automated pass</option>
                  <option value="manual_review">Manual review</option>
                  <option value="failed">Failed</option>
                </select>
              </article>
              <article className="rounded-lg border border-gray-200 p-3 text-sm">
                <p className="font-medium text-gray-900">Property Ownership Proof</p>
                <p className="mt-1 text-xs text-gray-500">Title deed / lease / management agreement</p>
                <select
                  value={propertyProofState}
                  onChange={(e) => setPropertyProofState(e.target.value as typeof propertyProofState)}
                  className="mt-2 h-9 w-full rounded-md border border-gray-200 px-2 text-xs"
                >
                  <option value="verified">Verified</option>
                  <option value="under_review">Under review</option>
                  <option value="rejected">Rejected</option>
                </select>
              </article>
              <article className="rounded-lg border border-gray-200 p-3 text-sm">
                <p className="font-medium text-gray-900">Policy Screening</p>
                <p className="mt-1 text-xs text-gray-500">Prohibited content, pricing anomaly, compliance flags</p>
                <select
                  value={policyScreenState}
                  onChange={(e) => setPolicyScreenState(e.target.value as typeof policyScreenState)}
                  className="mt-2 h-9 w-full rounded-md border border-gray-200 px-2 text-xs"
                >
                  <option value="clean">Clean</option>
                  <option value="flagged">Flagged</option>
                  <option value="blocked">Blocked</option>
                </select>
              </article>
            </div>
          </section>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
