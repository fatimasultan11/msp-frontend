"use client";

import { useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { Button } from "@/components/ui/button";
import { WEBHOOK_DELIVERIES, WEBHOOK_ENDPOINTS } from "@/data/mock/integrations";
import { cn } from "@/lib/utils";

function endpointStateClass(status: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    status === "active" && "bg-emerald-100 text-emerald-700",
    status === "paused" && "bg-amber-100 text-amber-700"
  );
}

function deliveryClass(status: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    status === "success" && "bg-emerald-100 text-emerald-700",
    status === "retrying" && "bg-amber-100 text-amber-700",
    status === "failed" && "bg-red-100 text-red-700"
  );
}

export default function DeveloperWebhooksPage() {
  const [deliveryMode, setDeliveryMode] = useState<"normal" | "retry_burst" | "dead_letter_recovery">("normal");
  const [message, setMessage] = useState<string | null>(null);

  return (
    <PageScaffold
      title="Webhook Events"
      description="Configure event subscriptions and inspect webhook delivery health."
    >
      <RoleGuard allowed={["agent"]}>
        <RoleWorkspace
          role="agent"
          title="Webhooks"
          description="Event subscriptions and delivery diagnostics."
        >
          {message ? (
            <div className="mb-3 rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-800">
              {message}
            </div>
          ) : null}
          <section className="mb-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">Delivery Recovery Mode</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {(["normal", "retry_burst", "dead_letter_recovery"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setDeliveryMode(mode)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-medium ${
                    deliveryMode === mode
                      ? "border-[#1e5631] bg-[#1e5631] text-white"
                      : "border-gray-200 text-gray-700"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-gray-600">
              {deliveryMode === "normal"
                ? "Standard webhook delivery cadence."
                : deliveryMode === "retry_burst"
                  ? "Retry burst mode enabled for transient failures."
                  : "Dead-letter recovery mode active with replay windows."}
            </p>
          </section>

          <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-gray-900">Subscribed Endpoints</h3>
              <Button className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90">
                Add Endpoint
              </Button>
            </div>
            <div className="space-y-2">
              {WEBHOOK_ENDPOINTS.map((endpoint) => (
                <article key={endpoint.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-gray-900">{endpoint.event}</p>
                      <p className="text-xs text-gray-500">{endpoint.targetUrl}</p>
                      <p className="text-xs text-gray-500">Secret: {endpoint.secretHint}</p>
                    </div>
                    <span className={endpointStateClass(endpoint.status)}>{endpoint.status}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-7 rounded-md text-xs"
                      onClick={() => setMessage(`Secret rotated for ${endpoint.event} endpoint (mock).`)}
                    >
                      Rotate Secret
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-7 rounded-md text-xs"
                      onClick={() => setMessage(`Replay queued for ${endpoint.event} endpoint (mock).`)}
                    >
                      Replay Failed
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">Recent Deliveries</h3>
            <div className="mt-2 overflow-x-auto">
              <table className="min-w-full text-left text-xs">
                <thead className="text-gray-500">
                  <tr>
                    <th className="px-2 py-2">Event</th>
                    <th className="px-2 py-2">Endpoint</th>
                    <th className="px-2 py-2">Response</th>
                    <th className="px-2 py-2">Latency</th>
                    <th className="px-2 py-2">Delivered</th>
                    <th className="px-2 py-2">Status</th>
                    <th className="px-2 py-2">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {WEBHOOK_DELIVERIES.map((log) => (
                    <tr key={log.id} className="border-t border-gray-100">
                      <td className="px-2 py-2 text-gray-900">{log.event}</td>
                      <td className="px-2 py-2 text-gray-700">{log.endpoint}</td>
                      <td className="px-2 py-2 text-gray-700">{log.responseCode}</td>
                      <td className="px-2 py-2 text-gray-700">{log.latencyMs}ms</td>
                      <td className="px-2 py-2 text-gray-500">{log.deliveredAt}</td>
                      <td className="px-2 py-2">
                        <span className={deliveryClass(log.status)}>{log.status}</span>
                      </td>
                      <td className="px-2 py-2">
                        <button
                          type="button"
                          className="rounded-md border border-gray-200 px-2 py-1 text-[11px] text-gray-700"
                          onClick={() => setMessage(`Delivery ${log.id} replay scheduled (mock).`)}
                        >
                          Replay
                        </button>
                      </td>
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
