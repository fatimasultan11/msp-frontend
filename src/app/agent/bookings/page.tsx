"use client";

import { useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { Button } from "@/components/ui/button";
import { AGENT_BOOKING_DESK } from "@/data/mock/agent";
import { cn } from "@/lib/utils";

function statusClass(status: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    status === "hold" && "bg-amber-100 text-amber-700",
    status === "awaiting_payment" && "bg-blue-100 text-blue-700",
    status === "ticketed" && "bg-emerald-100 text-emerald-700",
    status === "cancelled" && "bg-gray-100 text-gray-700"
  );
}

export default function AgentBookingsPage() {
  const [message, setMessage] = useState<string | null>(null);
  const [queueMode, setQueueMode] = useState<"normal" | "payment_recovery" | "manual_ticketing">("normal");

  return (
    <PageScaffold
      title="Agent Booking Desk"
      description="Monitor group booking progress from hold to payment and ticketing."
    >
      <RoleGuard allowed={["agent"]}>
        <RoleWorkspace
          role="agent"
          title="Booking Desk"
          description="Wholesale booking operations and status updates."
        >
          {message ? (
            <div className="mb-3 rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-800">
              {message}
            </div>
          ) : null}
          <section className="mb-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">Booking Desk Queue Mode</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {(["normal", "payment_recovery", "manual_ticketing"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setQueueMode(mode)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-medium ${
                    queueMode === mode
                      ? "border-[#1e5631] bg-[#1e5631] text-white"
                      : "border-gray-200 text-gray-700"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-gray-600">
              {queueMode === "normal"
                ? "Standard booking processing and SLA."
                : queueMode === "payment_recovery"
                  ? "Payment recovery mode: failed links auto-regenerated and reminders prioritized."
                  : "Manual ticketing mode: operations handles PNR/ticket issue manually."}
            </p>
          </section>

          <div className="space-y-2">
            {AGENT_BOOKING_DESK.map((booking) => (
              <article key={booking.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-900">{booking.reference}</p>
                    <p className="text-xs text-gray-500">{booking.leadAgency}</p>
                    <p className="text-xs text-gray-500">{booking.itinerary}</p>
                    <p className="text-xs text-gray-500">{booking.pax} pax</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">SAR {booking.value.toLocaleString()}</p>
                    <span className={statusClass(booking.status)}>{booking.status.replace("_", " ")}</span>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    className="rounded-md"
                    onClick={() => setMessage(`Status update queued for ${booking.reference} (mock).`)}
                  >
                    Update Status
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-md"
                    onClick={() => setMessage(`Payment link resent for ${booking.reference} (mock).`)}
                  >
                    Send Payment Link
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-md"
                    onClick={() => setMessage(`Fallback itinerary opened for ${booking.reference} (mock).`)}
                  >
                    View Itinerary
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
