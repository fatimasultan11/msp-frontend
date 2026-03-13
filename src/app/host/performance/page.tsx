"use client";

import { useMemo, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";

const MONTHLY_EARNINGS = [
  { month: "Aug", value: 18200 },
  { month: "Sep", value: 19600 },
  { month: "Oct", value: 21000 },
  { month: "Nov", value: 23800 },
  { month: "Dec", value: 26500 },
  { month: "Jan", value: 24300 },
] as const;

const MAX_EARNING = Math.max(...MONTHLY_EARNINGS.map((item) => item.value));

export default function HostPerformancePage() {
  const [hostCancellationRate, setHostCancellationRate] = useState(1.8);
  const [responseRate, setResponseRate] = useState(94);

  const compliancePenalty = useMemo(() => {
    if (hostCancellationRate > 5) return "warning";
    if (responseRate < 90) return "response_risk";
    return "healthy";
  }, [hostCancellationRate, responseRate]);

  return (
    <PageScaffold
      title="Host Performance"
      description="Track occupancy, earnings trends, response quality, and listing performance."
    >
      <RoleGuard allowed={["host"]}>
        <RoleWorkspace
          role="host"
          title="Performance Dashboard"
          description="Operational and financial metrics for host success."
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <article className="rounded-lg border border-gray-200 p-3">
              <p className="text-xs text-gray-500">Occupancy Rate</p>
              <p className="text-2xl font-semibold text-gray-900">82%</p>
              <p className="text-xs text-emerald-700">+4.2% vs last month</p>
            </article>
            <article className="rounded-lg border border-gray-200 p-3">
              <p className="text-xs text-gray-500">Average Nightly Rate</p>
              <p className="text-2xl font-semibold text-gray-900">SAR 520</p>
              <p className="text-xs text-emerald-700">+2.1% vs last month</p>
            </article>
            <article className="rounded-lg border border-gray-200 p-3">
              <p className="text-xs text-gray-500">Response Rate</p>
              <p className="text-2xl font-semibold text-gray-900">{responseRate}%</p>
              <p className="text-xs text-emerald-700">Within 24 hours</p>
            </article>
            <article className="rounded-lg border border-gray-200 p-3">
              <p className="text-xs text-gray-500">Cancellation Rate</p>
              <p className="text-2xl font-semibold text-gray-900">{hostCancellationRate}%</p>
              <p className="text-xs text-gray-500">Host initiated</p>
            </article>
          </div>

          <section className="mt-4 rounded-lg border border-gray-200 p-4">
            <h3 className="text-sm font-semibold text-gray-900">Host Policy Automation</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <label className="space-y-1 text-sm">
                <span className="text-gray-600">Host cancellation rate (%)</span>
                <input
                  type="range"
                  min={0}
                  max={12}
                  step={0.1}
                  value={hostCancellationRate}
                  onChange={(e) => setHostCancellationRate(Number(e.target.value))}
                  className="w-full"
                />
              </label>
              <label className="space-y-1 text-sm">
                <span className="text-gray-600">Response rate (%)</span>
                <input
                  type="range"
                  min={60}
                  max={100}
                  step={1}
                  value={responseRate}
                  onChange={(e) => setResponseRate(Number(e.target.value))}
                  className="w-full"
                />
              </label>
            </div>
            <div className="mt-3 rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs text-gray-700">
              Automation state:{" "}
              {compliancePenalty === "healthy"
                ? "Healthy"
                : compliancePenalty === "warning"
                  ? "Warning issued to host for elevated cancellations."
                  : "Response risk warning: host may lose ranking boost if not improved."}
            </div>
          </section>

          <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_320px]">
            <section className="rounded-lg border border-gray-200 p-4">
              <h3 className="text-sm font-semibold text-gray-900">Monthly Earnings Trend</h3>
              <div className="mt-3 flex items-end gap-2">
                {MONTHLY_EARNINGS.map((item) => (
                  <div key={item.month} className="flex flex-1 flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t bg-[#1e5631]/80"
                      style={{
                        height: `${Math.max(16, Math.round((item.value / MAX_EARNING) * 140))}px`,
                      }}
                      aria-hidden="true"
                    />
                    <p className="text-[10px] text-gray-500">{item.month}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-lg border border-gray-200 p-4">
              <h3 className="text-sm font-semibold text-gray-900">Quality Score</h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li className="flex justify-between">
                  <span className="text-gray-600">Cleanliness</span>
                  <span className="font-medium text-gray-900">4.8</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-600">Location</span>
                  <span className="font-medium text-gray-900">4.7</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-600">Service</span>
                  <span className="font-medium text-gray-900">4.9</span>
                </li>
                <li className="flex justify-between border-t border-gray-200 pt-2">
                  <span className="text-gray-600">Overall</span>
                  <span className="font-semibold text-gray-900">4.8</span>
                </li>
              </ul>
            </section>
          </div>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
