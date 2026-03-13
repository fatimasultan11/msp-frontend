"use client";

import { useEffect, useMemo, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { LoadingState } from "@/components/pilgrim/ui/PageStates";
import { Button } from "@/components/ui/button";
import {
  getNotificationDeliveryLogs,
  markNotificationDeadLetter,
  retryNotificationDelivery,
} from "@/lib/mock-services";
import type { DeliveryLog } from "@/types/notifications";
import { cn } from "@/lib/utils";

function resultClass(result: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    result === "delivered" && "bg-emerald-100 text-emerald-700",
    result === "retrying" && "bg-amber-100 text-amber-700",
    result === "failed" && "bg-red-100 text-red-700"
  );
}

export default function NotificationDeliveryPage() {
  const [logs, setLogs] = useState<DeliveryLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [actionId, setActionId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      setLogs(await getNotificationDeliveryLogs());
      setIsLoading(false);
    }
    void load();
  }, []);

  async function onRetry(id: string) {
    setActionId(id);
    setMessage(null);
    const updated = await retryNotificationDelivery(id);
    if (updated) setLogs((prev) => prev.map((log) => (log.id === id ? updated : log)));
    setActionId(null);
    setMessage(`Retry completed for ${id}.`);
  }

  async function onDeadLetter(id: string) {
    setActionId(id);
    setMessage(null);
    const updated = await markNotificationDeadLetter(id);
    if (updated) setLogs((prev) => prev.map((log) => (log.id === id ? updated : log)));
    setActionId(null);
    setMessage(`Moved ${id} to dead-letter queue.`);
  }

  const retryingCount = useMemo(() => logs.filter((log) => log.result === "retrying").length, [logs]);

  return (
    <PageScaffold
      title="Notification Delivery Logs"
      description="Delivery diagnostics for outbound notifications across all channels."
    >
      <RoleGuard allowed={["ops"]}>
        <RoleWorkspace
          role="ops"
          title="Delivery Logs"
          description="Track status codes, latencies, and retry behavior by event."
        >
          {message ? (
            <div className="mb-3 rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-800">
              {message}
            </div>
          ) : null}
          <div className="mb-3 rounded-lg border border-gray-200 bg-white p-2 text-xs text-gray-700">
            Recovery backlog: {retryingCount} events retrying.
          </div>
          {isLoading ? <LoadingState rows={3} /> : null}
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-xs">
              <thead className="text-gray-500">
                <tr>
                  <th className="px-2 py-2">Event</th>
                  <th className="px-2 py-2">Channel</th>
                  <th className="px-2 py-2">Recipient</th>
                  <th className="px-2 py-2">Code</th>
                  <th className="px-2 py-2">Latency</th>
                  <th className="px-2 py-2">Timestamp</th>
                  <th className="px-2 py-2">Result</th>
                  <th className="px-2 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr key={log.id} className="border-t border-gray-100">
                    <td className="px-2 py-2 text-gray-900">{log.event}</td>
                    <td className="px-2 py-2 text-gray-700">{log.channel}</td>
                    <td className="px-2 py-2 text-gray-700">{log.recipient}</td>
                    <td className="px-2 py-2 text-gray-700">{log.statusCode}</td>
                    <td className="px-2 py-2 text-gray-700">{log.latencyMs}ms</td>
                    <td className="px-2 py-2 text-gray-500">{log.timestamp}</td>
                    <td className="px-2 py-2">
                      <span className={resultClass(log.result)}>{log.result}</span>
                    </td>
                    <td className="px-2 py-2">
                      <div className="flex gap-1">
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 rounded-md text-[11px]"
                          onClick={() => void onRetry(log.id)}
                          disabled={actionId === log.id}
                        >
                          Retry
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 rounded-md text-[11px]"
                          onClick={() => void onDeadLetter(log.id)}
                          disabled={actionId === log.id}
                        >
                          Dead-letter
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
