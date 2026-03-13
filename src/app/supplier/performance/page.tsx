"use client";

import { useMemo, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";

const METRICS = [
  { label: "Confirmation Rate", value: "97%", note: "Target >95%" },
  { label: "Cancellation Rate", value: "6%", note: "Alert at >15%" },
  { label: "API Response", value: "420ms", note: "Target <500ms" },
  { label: "Average Rating", value: "4.6", note: "Target >4.5" },
] as const;

const TOP_PROPERTIES = [
  { name: "Madinah Hilton", score: 92 },
  { name: "Riyadh Intercontinental", score: 88 },
  { name: "Swissotel Makkah", score: 84 },
] as const;

export default function SupplierPerformancePage() {
  const [cancellationRate, setCancellationRate] = useState(6);

  const penaltyState = useMemo(() => {
    if (cancellationRate > 25) return "suspended";
    if (cancellationRate > 15) return "penalty";
    return "healthy";
  }, [cancellationRate]);

  return (
    <PageScaffold
      title="Supplier Performance"
      description="Monitor supplier KPI performance, quality thresholds, and ranking impacts."
    >
      <RoleGuard allowed={["supplier"]}>
        <RoleWorkspace
          role="supplier"
          title="Performance Scorecards"
          description="Track operational metrics and flagged performance risks."
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {METRICS.map((metric) => (
              <article key={metric.label} className="rounded-lg border border-gray-200 p-3">
                <p className="text-xs text-gray-500">{metric.label}</p>
                <p className="text-2xl font-semibold text-gray-900">{metric.value}</p>
                <p className="text-xs text-gray-600">{metric.note}</p>
              </article>
            ))}
          </div>

          <section className="mt-4 rounded-lg border border-gray-200 p-4">
            <h3 className="text-sm font-semibold text-gray-900">Top Performing Properties</h3>
            <div className="mt-3 space-y-2">
              {TOP_PROPERTIES.map((property) => (
                <article key={property.name} className="rounded-md border border-gray-200 p-3 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-medium text-gray-900">{property.name}</p>
                    <p className="font-semibold text-gray-900">{property.score}/100</p>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-[#1e5631]"
                      style={{ width: `${property.score}%` }}
                    />
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-4 rounded-lg border border-gray-200 p-4">
            <h3 className="text-sm font-semibold text-gray-900">Penalty Automation Simulator</h3>
            <label className="mt-3 block space-y-1 text-sm">
              <span className="text-gray-600">Supplier cancellation rate (%)</span>
              <input
                type="range"
                min={0}
                max={35}
                step={1}
                value={cancellationRate}
                onChange={(e) => setCancellationRate(Number(e.target.value))}
                className="w-full"
              />
            </label>
            <div className="mt-3 rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs text-gray-700">
              Current state:{" "}
              {penaltyState === "healthy"
                ? "Healthy (no penalty)."
                : penaltyState === "penalty"
                  ? "Penalty active: -20% ranking, warning badge shown, 30-day remediation window."
                  : "Suspended from search: existing bookings honored, new bookings blocked."}
            </div>
          </section>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
