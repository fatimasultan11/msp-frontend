"use client";

import { useMemo, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { Button } from "@/components/ui/button";
import { INFRA_METRICS, SERVICE_HEALTH } from "@/data/mock/enterpriseOps";
import { cn } from "@/lib/utils";

function infraStateClass(state: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    state === "green" && "bg-emerald-100 text-emerald-700",
    state === "warning" && "bg-amber-100 text-amber-700",
    state === "critical" && "bg-red-100 text-red-700"
  );
}

function serviceStateClass(state: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    state === "healthy" && "bg-emerald-100 text-emerald-700",
    state === "degraded" && "bg-amber-100 text-amber-700",
    state === "down" && "bg-red-100 text-red-700"
  );
}

export default function MonitoringSystemPage() {
  const [autoRemediation, setAutoRemediation] = useState(false);
  const [syntheticCheckState, setSyntheticCheckState] = useState<"idle" | "running" | "passed" | "failed">("idle");
  const [observabilityMode, setObservabilityMode] = useState<"standard" | "high_cardinality" | "incident_forensics">(
    "standard"
  );
  const [message, setMessage] = useState<string | null>(null);

  async function runSyntheticChecks() {
    setSyntheticCheckState("running");
    await new Promise((resolve) => setTimeout(resolve, 650));
    setSyntheticCheckState(autoRemediation ? "passed" : "failed");
  }

  const degradedCount = useMemo(
    () => SERVICE_HEALTH.filter((service) => service.status !== "healthy").length,
    []
  );

  return (
    <PageScaffold
      title="System Monitoring"
      description="Infrastructure and service-level health snapshots with threshold states."
    >
      <RoleGuard allowed={["ops"]}>
        <RoleWorkspace
          role="ops"
          title="Infrastructure Health"
          description="Track resource thresholds and microservice reliability posture."
        >
          {message ? (
            <div className="mb-3 rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-800">
              {message}
            </div>
          ) : null}
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Button
              className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90"
              onClick={() => void runSyntheticChecks()}
              disabled={syntheticCheckState === "running"}
            >
              {syntheticCheckState === "running" ? "Running checks..." : "Run Synthetic Checks"}
            </Button>
            <Button
              variant="outline"
              className="rounded-md"
              onClick={() => setAutoRemediation((prev) => !prev)}
            >
              {autoRemediation ? "Disable Auto Remediation" : "Enable Auto Remediation"}
            </Button>
            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] text-gray-700">
              Degraded services: {degradedCount}
            </span>
            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] text-gray-700">
              Synthetic state: {syntheticCheckState}
            </span>
          </div>
          <section className="mb-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">Observability Control Plane</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {(["standard", "high_cardinality", "incident_forensics"] as const).map((mode) => (
                <Button
                  key={mode}
                  size="sm"
                  variant={observabilityMode === mode ? "default" : "outline"}
                  className={cn("rounded-md", observabilityMode === mode && "bg-[#1e5631] text-white hover:bg-[#1e5631]/90")}
                  onClick={() => setObservabilityMode(mode)}
                >
                  {mode}
                </Button>
              ))}
              <Button
                size="sm"
                variant="outline"
                className="rounded-md"
                onClick={() => setMessage("Trace sample package exported for last 30m (mock).")}
              >
                Export Trace Sample
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="rounded-md"
                onClick={() => setMessage("SLO burn-rate snapshot generated (mock).")}
              >
                Generate SLO Snapshot
              </Button>
            </div>
            <p className="mt-2 text-xs text-gray-600">
              {observabilityMode === "standard"
                ? "Standard telemetry sampling and storage profile."
                : observabilityMode === "high_cardinality"
                  ? "High-cardinality mode captures expanded label sets for hotspot analysis."
                  : "Incident-forensics mode prioritizes detailed traces and extended retention windows."}
            </p>
          </section>

          <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {INFRA_METRICS.map((row) => (
              <article key={row.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                <p className="text-xs text-gray-500">{row.metric}</p>
                <p className="text-xl font-semibold text-gray-900">{row.value}</p>
                <p className="text-xs text-gray-500">Threshold {row.threshold}</p>
                <span className={infraStateClass(row.state)}>{row.state}</span>
              </article>
            ))}
          </section>

          <section className="mt-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">Service Health</h3>
            <div className="mt-2 space-y-2">
              {SERVICE_HEALTH.map((row) => (
                <article key={row.id} className="rounded-lg border border-gray-200 p-3 text-sm">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-gray-900">{row.service}</p>
                      <p className="text-xs text-gray-500">
                        Response {row.responseMs}ms • Error rate {row.errorRate}
                      </p>
                    </div>
                    <span className={serviceStateClass(row.status)}>{row.status}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">SLO & Error Budget (Mock)</h3>
            <div className="mt-2 overflow-x-auto">
              <table className="min-w-full text-left text-xs">
                <thead className="text-gray-500">
                  <tr>
                    <th className="px-2 py-2">Service</th>
                    <th className="px-2 py-2">SLO</th>
                    <th className="px-2 py-2">Current</th>
                    <th className="px-2 py-2">Burn Rate</th>
                    <th className="px-2 py-2">Budget Left</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { service: "Booking Service", slo: "99.9%", current: "99.94%", burn: "0.6x", budget: "82%" },
                    { service: "Payment Service", slo: "99.9%", current: "99.72%", burn: "1.4x", budget: "41%" },
                    { service: "Search Service", slo: "99.5%", current: "99.11%", burn: "2.1x", budget: "18%" },
                    { service: "Permit Service", slo: "99.0%", current: "97.80%", burn: "3.8x", budget: "5%" },
                  ].map((row) => (
                    <tr key={row.service} className="border-t border-gray-100">
                      <td className="px-2 py-2 text-gray-900">{row.service}</td>
                      <td className="px-2 py-2 text-gray-700">{row.slo}</td>
                      <td className="px-2 py-2 text-gray-700">{row.current}</td>
                      <td className="px-2 py-2 text-gray-700">{row.burn}</td>
                      <td className="px-2 py-2 text-gray-700">{row.budget}</td>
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
