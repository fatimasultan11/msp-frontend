"use client";

import { useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import Link from "next/link";
import { AGENT_BOOKING_DESK, AGENT_COMMISSIONS, AGENT_LEADS } from "@/data/mock/agent";

export default function AgentDashboardPage() {
  const openLeads = AGENT_LEADS.filter((lead) => lead.stage !== "closed").length;
  const activeDesk = AGENT_BOOKING_DESK.filter((booking) => booking.status !== "cancelled").length;
  const latestCommission = AGENT_COMMISSIONS[0]?.commissionEarned ?? 0;
  const [opsMode, setOpsMode] = useState<"normal" | "supplier_delay" | "manual_override">("normal");
  const [message, setMessage] = useState<string | null>(null);

  return (
    <PageScaffold
      title="Agent Portal"
      description="B2B agent workspace with group bookings, commissions, and client support tools."
    >
      <RoleGuard allowed={["agent"]}>
        <RoleWorkspace
          role="agent"
          title="Agent Dashboard"
          description="Lead intake, package building, booking operations, and commission visibility."
        >
          {message ? (
            <div className="mb-3 rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-800">
              {message}
            </div>
          ) : null}
          <section className="mb-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">Operations Fallback Mode</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {(["normal", "supplier_delay", "manual_override"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setOpsMode(mode)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-medium ${
                    opsMode === mode
                      ? "border-[#1e5631] bg-[#1e5631] text-white"
                      : "border-gray-200 text-gray-700"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-gray-600">
              {opsMode === "normal"
                ? "Standard booking orchestration for agency desk."
                : opsMode === "supplier_delay"
                  ? "Supplier delay fallback: holds extended and payment windows adjusted."
                  : "Manual override mode: operations team can force queue priorities."}
            </p>
          </section>

          <div className="grid gap-4 sm:grid-cols-3">
            <article className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-xs text-gray-500">Open Leads</p>
              <p className="text-2xl font-semibold text-gray-900">{openLeads}</p>
            </article>
            <article className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-xs text-gray-500">Booking Desk Queue</p>
              <p className="text-2xl font-semibold text-gray-900">{activeDesk}</p>
            </article>
            <article className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-xs text-gray-500">Latest Commission</p>
              <p className="text-2xl font-semibold text-gray-900">
                SAR {latestCommission.toLocaleString()}
              </p>
            </article>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link href="/agent/leads" className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm transition-all hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-md">
              <p className="font-medium text-gray-900">Lead Intake</p>
              <p className="text-xs text-gray-500">Capture, qualify, and progress agency leads.</p>
            </Link>
            <Link href="/agent/packages" className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm transition-all hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-md">
              <p className="font-medium text-gray-900">Package Builder</p>
              <p className="text-xs text-gray-500">Assemble pilgrim packages with margins.</p>
            </Link>
            <Link href="/agent/bookings" className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm transition-all hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-md">
              <p className="font-medium text-gray-900">Booking Desk</p>
              <p className="text-xs text-gray-500">Track holds, payments, and ticketing status.</p>
            </Link>
            <Link href="/agent/commissions" className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm transition-all hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-md">
              <p className="font-medium text-gray-900">Commission Summary</p>
              <p className="text-xs text-gray-500">Monthly earnings and payout status.</p>
            </Link>
          </div>
          <section className="mt-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">Disruption Queue</h3>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              <article className="rounded-lg border border-gray-200 p-3 text-sm">
                <p className="font-medium text-gray-900">Group hold nearing expiry</p>
                <p className="text-xs text-gray-500">Agency: Al Noor Travels • Ref: AGT-3491</p>
                <button
                  type="button"
                  className="mt-2 rounded-md border border-gray-200 px-2 py-1 text-xs text-gray-700"
                  onClick={() => setMessage("Hold extension requested in mock mode for AGT-3491.")}
                >
                  Extend Hold
                </button>
              </article>
              <article className="rounded-lg border border-gray-200 p-3 text-sm">
                <p className="font-medium text-gray-900">Supplier confirmation delayed</p>
                <p className="text-xs text-gray-500">Agency: Tawaaf Partners • Ref: AGT-3517</p>
                <button
                  type="button"
                  className="mt-2 rounded-md border border-gray-200 px-2 py-1 text-xs text-gray-700"
                  onClick={() => setMessage("Manual escalation routed to supplier operations for AGT-3517.")}
                >
                  Escalate
                </button>
              </article>
            </div>
          </section>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
