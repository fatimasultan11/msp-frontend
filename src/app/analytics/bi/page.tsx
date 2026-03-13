"use client";

import { useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { BI_BREAKDOWN, BI_METRICS } from "@/data/mock/platformOps";
import { cn } from "@/lib/utils";

function trendClass(trend: string) {
  return cn(
    "text-xs font-medium",
    trend === "up" && "text-emerald-700",
    trend === "down" && "text-red-700",
    trend === "flat" && "text-gray-600"
  );
}

export default function AnalyticsBiPage() {
  const [drilldown, setDrilldown] = useState<"channel" | "market" | "role">("channel");
  const [exportClass, setExportClass] = useState<"internal" | "restricted" | "high_risk">("restricted");
  const [governanceState, setGovernanceState] = useState<
    "ready" | "pending_second_approval" | "export_blocked"
  >("ready");
  const [message, setMessage] = useState<string | null>(null);
  const [reportCadence, setReportCadence] = useState<"daily" | "weekly" | "monthly">("weekly");
  const [reportApproval, setReportApproval] = useState<"not_required" | "required" | "approved">("required");

  return (
    <PageScaffold
      title="Analytics & BI"
      description="Business intelligence dashboards for revenue, conversion, and segment-level performance."
    >
      <RoleGuard allowed={["ops"]}>
        <RoleWorkspace
          role="ops"
          title="BI Dashboard"
          description="Executive metrics and operational performance trends."
        >
          {message ? (
            <div className="mb-3 rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-800">
              {message}
            </div>
          ) : null}
          <section className="mb-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">Drilldown & Export Governance</h3>
            <div className="mt-2 grid gap-3 sm:grid-cols-3">
              <label className="space-y-1 text-xs text-gray-600">
                <span>Drilldown dimension</span>
                <select
                  value={drilldown}
                  onChange={(e) => setDrilldown(e.target.value as typeof drilldown)}
                  className="h-9 w-full rounded-md border border-gray-200 px-2 text-sm"
                >
                  <option value="channel">Channel</option>
                  <option value="market">Market</option>
                  <option value="role">Role</option>
                </select>
              </label>
              <label className="space-y-1 text-xs text-gray-600">
                <span>Export data class</span>
                <select
                  value={exportClass}
                  onChange={(e) => setExportClass(e.target.value as typeof exportClass)}
                  className="h-9 w-full rounded-md border border-gray-200 px-2 text-sm"
                >
                  <option value="internal">Internal</option>
                  <option value="restricted">Restricted</option>
                  <option value="high_risk">High Risk</option>
                </select>
              </label>
              <label className="space-y-1 text-xs text-gray-600">
                <span>Governance state</span>
                <select
                  value={governanceState}
                  onChange={(e) => setGovernanceState(e.target.value as typeof governanceState)}
                  className="h-9 w-full rounded-md border border-gray-200 px-2 text-sm"
                >
                  <option value="ready">Ready</option>
                  <option value="pending_second_approval">Pending 2nd Approval</option>
                  <option value="export_blocked">Export Blocked</option>
                </select>
              </label>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                className="rounded-md border border-gray-200 px-2 py-1 text-xs text-gray-700"
                onClick={() => setMessage(`Drilldown refreshed by ${drilldown} dimension (mock).`)}
              >
                Refresh Drilldown
              </button>
              <button
                type="button"
                className="rounded-md border border-gray-200 px-2 py-1 text-xs text-gray-700"
                onClick={() =>
                  setMessage(
                    governanceState === "export_blocked"
                      ? "Export blocked by governance policy."
                      : governanceState === "pending_second_approval"
                        ? "Export queued awaiting second approval."
                        : `Export package generated (${exportClass}) in mock mode.`
                  )
                }
              >
                Export Snapshot
              </button>
            </div>
          </section>
          <section className="mb-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">Scheduled Report Governance</h3>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              <label className="space-y-1 text-xs text-gray-600">
                <span>Cadence</span>
                <select
                  value={reportCadence}
                  onChange={(e) => setReportCadence(e.target.value as typeof reportCadence)}
                  className="h-9 w-full rounded-md border border-gray-200 px-2 text-sm"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </label>
              <label className="space-y-1 text-xs text-gray-600">
                <span>Approval state</span>
                <select
                  value={reportApproval}
                  onChange={(e) => setReportApproval(e.target.value as typeof reportApproval)}
                  className="h-9 w-full rounded-md border border-gray-200 px-2 text-sm"
                >
                  <option value="not_required">Not required</option>
                  <option value="required">Required</option>
                  <option value="approved">Approved</option>
                </select>
              </label>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                className="rounded-md border border-gray-200 px-2 py-1 text-xs text-gray-700"
                onClick={() =>
                  setMessage(
                    reportApproval === "required"
                      ? "Scheduled report queued, awaiting second approval."
                      : `Scheduled ${reportCadence} report created (mock).`
                  )
                }
              >
                Create Scheduled Report
              </button>
              <button
                type="button"
                className="rounded-md border border-gray-200 px-2 py-1 text-xs text-gray-700"
                onClick={() => setMessage("Lineage/provenance trace generated for selected BI package (mock).")}
              >
                Show Data Lineage
              </button>
            </div>
          </section>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BI_METRICS.map((metric) => (
              <article key={metric.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                <p className="text-xs text-gray-500">{metric.label}</p>
                <p className="text-xl font-semibold text-gray-900">{metric.value}</p>
                <p className={trendClass(metric.trend)}>{metric.delta}</p>
              </article>
            ))}
          </div>

          <section className="mt-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">Segment Breakdown</h3>
            <p className="mt-1 text-xs text-gray-500">Current drilldown dimension: {drilldown}</p>
            <div className="mt-2 overflow-x-auto">
              <table className="min-w-full text-left text-xs">
                <thead className="text-gray-500">
                  <tr>
                    <th className="px-2 py-2">Segment</th>
                    <th className="px-2 py-2">Bookings</th>
                    <th className="px-2 py-2">Revenue</th>
                    <th className="px-2 py-2">Conversion</th>
                  </tr>
                </thead>
                <tbody>
                  {BI_BREAKDOWN.map((row) => (
                    <tr key={row.id} className="border-t border-gray-100">
                      <td className="px-2 py-2 text-gray-900">{row.segment}</td>
                      <td className="px-2 py-2 text-gray-700">{row.bookings}</td>
                      <td className="px-2 py-2 text-gray-700">SAR {row.revenue.toLocaleString()}</td>
                      <td className="px-2 py-2 text-gray-700">{row.conversionRate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section className="mt-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">Provenance Panel (Mock)</h3>
            <div className="mt-2 overflow-x-auto">
              <table className="min-w-full text-left text-xs">
                <thead className="text-gray-500">
                  <tr>
                    <th className="px-2 py-2">Dataset</th>
                    <th className="px-2 py-2">Source</th>
                    <th className="px-2 py-2">Freshness</th>
                    <th className="px-2 py-2">Policy Tag</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { dataset: "booking_facts", source: "warehouse.v_bookings", freshness: "5m", policy: "restricted" },
                    { dataset: "payment_events", source: "warehouse.v_payments", freshness: "2m", policy: "high_risk" },
                    { dataset: "supplier_kpis", source: "mart.supplier_daily", freshness: "30m", policy: "internal" },
                  ].map((row) => (
                    <tr key={row.dataset} className="border-t border-gray-100">
                      <td className="px-2 py-2 text-gray-900">{row.dataset}</td>
                      <td className="px-2 py-2 text-gray-700">{row.source}</td>
                      <td className="px-2 py-2 text-gray-700">{row.freshness}</td>
                      <td className="px-2 py-2 text-gray-700">{row.policy}</td>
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
