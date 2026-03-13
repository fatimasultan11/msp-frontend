"use client";

import { useEffect, useMemo, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { Button } from "@/components/ui/button";
import { ErrorState, LoadingState } from "@/components/pilgrim/ui/PageStates";
import { govApi } from "@/lib/api/gov-api";
import { cn } from "@/lib/utils";
import type { GovIntegrationService, GovRetryJob } from "@/types/platformOps";

function serviceStatusClass(status: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    status === "healthy" && "bg-emerald-100 text-emerald-700",
    status === "degraded" && "bg-amber-100 text-amber-700",
    status === "down" && "bg-red-100 text-red-700"
  );
}

function breakerClass(state: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    state === "closed" && "bg-emerald-100 text-emerald-700",
    state === "half-open" && "bg-amber-100 text-amber-700",
    state === "open" && "bg-red-100 text-red-700"
  );
}

function retryStateClass(state: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    state === "queued" && "bg-blue-100 text-blue-700",
    state === "retrying" && "bg-amber-100 text-amber-700",
    state === "manual_escalation" && "bg-red-100 text-red-700"
  );
}

export default function GovernmentIntegrationsPage() {
  const [services, setServices] = useState<GovIntegrationService[]>([]);
  const [retryQueue, setRetryQueue] = useState<GovRetryJob[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isActionRunning, setIsActionRunning] = useState(false);
  const [degradedPermitMode, setDegradedPermitMode] = useState(false);
  const [workflowMessage, setWorkflowMessage] = useState<string | null>(null);

  async function loadData() {
    setError(null);
    setIsLoading(true);
    try {
      const response = await govApi.getIntegrationHealth();
      setServices(response.services);
      setRetryQueue(response.retryQueue);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load government integrations");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void loadData();
  }, []);

  async function runAction(action: "health" | "retry") {
    setWorkflowMessage(null);
    setIsActionRunning(true);
    try {
      if (action === "health") {
        await govApi.runHealthCheck();
      } else {
        await govApi.retryFailedSync();
      }
      await loadData();
      setWorkflowMessage(
        action === "health"
          ? "Health check dispatched. Workflow states refreshed."
          : "Failed sync replay started. Recovery queue is draining."
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to execute operation");
    } finally {
      setIsActionRunning(false);
    }
  }

  const healthyCount = useMemo(
    () => services.filter((service) => service.status === "healthy").length,
    [services]
  );
  const degradedCount = useMemo(
    () => services.filter((service) => service.status === "degraded").length,
    [services]
  );
  const downCount = useMemo(
    () => services.filter((service) => service.status === "down").length,
    [services]
  );
  const totalQueue = useMemo(
    () => services.reduce((sum, service) => sum + service.queueDepth, 0),
    [services]
  );

  return (
    <PageScaffold
      title="Government Integrations"
      description="Operational shell for Nusuk, Maqam, Tawakkalna, Absher, and Muqeem connectivity with resilience and retry visibility."
    >
      <RoleGuard allowed={["ops"]}>
        <RoleWorkspace
          role="ops"
          title="Integration Health & Resilience"
          description="Monitor live status, circuit breakers, retry queues, and API endpoint coverage."
        >
          {isLoading ? <LoadingState rows={3} /> : null}
          {error ? <ErrorState message={error} onRetry={() => void loadData()} /> : null}
          {!isLoading && !error ? (
            <>
              {degradedPermitMode ? (
                <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                  Degraded permit mode active: requests are queued with delayed issuance and fallback notifications.
                </div>
              ) : null}
              {workflowMessage ? (
                <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
                  {workflowMessage}
                </div>
              ) : null}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <article className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-xs text-gray-500">Healthy Services</p>
              <p className="text-2xl font-semibold text-gray-900">{healthyCount}</p>
            </article>
            <article className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-xs text-gray-500">Degraded Services</p>
              <p className="text-2xl font-semibold text-amber-700">{degradedCount}</p>
            </article>
            <article className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-xs text-gray-500">Down Services</p>
              <p className="text-2xl font-semibold text-red-700">{downCount}</p>
            </article>
            <article className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-xs text-gray-500">Queued Retries</p>
              <p className="text-2xl font-semibold text-gray-900">{totalQueue}</p>
            </article>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <Button
              className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90"
              onClick={() => void runAction("health")}
              disabled={isActionRunning}
            >
              Run Health Check
            </Button>
            <Button
              variant="outline"
              className="rounded-md"
              onClick={() => void runAction("retry")}
              disabled={isActionRunning}
            >
              Retry Failed Sync
            </Button>
            <Button variant="outline" className="rounded-md">
              Trigger Circuit Probe
            </Button>
            <Button
              variant="outline"
              className="rounded-md"
              onClick={() => setDegradedPermitMode((prev) => !prev)}
            >
              {degradedPermitMode ? "Disable Degraded Permit Mode" : "Enable Degraded Permit Mode"}
            </Button>
          </div>

          <div className="mt-4 space-y-2">
            {services.map((service) => (
              <article key={service.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-900">{service.service}</p>
                    <p className="text-xs text-gray-500">
                      Provider: {service.provider} • Uptime: {service.uptime}
                    </p>
                    <p className="text-xs text-gray-500">Last sync: {service.lastSync}</p>
                    <p className="text-xs text-gray-500">
                      Avg response:{" "}
                      {service.avgResponseMs > 0 ? `${service.avgResponseMs}ms` : "N/A"} • Success:{" "}
                      {service.successRate} • Queue: {service.queueDepth}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {service.endpoints.map((endpoint) => (
                        <code
                          key={endpoint}
                          className="rounded bg-gray-100 px-1.5 py-0.5 text-[11px] text-gray-700"
                        >
                          {endpoint}
                        </code>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className={serviceStatusClass(service.status)}>{service.status}</span>
                    <span className={breakerClass(service.circuitBreaker)}>
                      circuit {service.circuitBreaker}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <section className="mt-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">Retry Queue & Escalation</h3>
            <div className="mt-2 overflow-x-auto">
              <table className="min-w-full text-left text-xs">
                <thead className="text-gray-500">
                  <tr>
                    <th className="px-2 py-2">Service</th>
                    <th className="px-2 py-2">Operation</th>
                    <th className="px-2 py-2">Attempts</th>
                    <th className="px-2 py-2">Next Retry</th>
                    <th className="px-2 py-2">State</th>
                  </tr>
                </thead>
                <tbody>
                  {retryQueue.map((job) => {
                    const service = services.find((item) => item.id === job.serviceId);
                    return (
                      <tr key={job.id} className="border-t border-gray-100">
                        <td className="px-2 py-2 text-gray-900">{service?.service ?? job.serviceId}</td>
                        <td className="px-2 py-2 text-gray-700">{job.operation}</td>
                        <td className="px-2 py-2 text-gray-700">
                          {job.attempts}/{job.maxAttempts}
                        </td>
                        <td className="px-2 py-2 text-gray-500">{job.nextRetryAt}</td>
                        <td className="px-2 py-2">
                          <span className={retryStateClass(job.state)}>
                            {job.state.replace("_", " ")}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">Workflow Orchestration States</h3>
            <div className="mt-2 overflow-x-auto">
              <table className="min-w-full text-left text-xs">
                <thead className="text-gray-500">
                  <tr>
                    <th className="px-2 py-2">Flow</th>
                    <th className="px-2 py-2">Primary Path</th>
                    <th className="px-2 py-2">Fallback</th>
                    <th className="px-2 py-2">Recovery Trigger</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-gray-100">
                    <td className="px-2 py-2 text-gray-900">Permit issuance</td>
                    <td className="px-2 py-2 text-gray-700">Nusuk real-time issue</td>
                    <td className="px-2 py-2 text-gray-700">Queue + delayed confirmation</td>
                    <td className="px-2 py-2 text-gray-700">Circuit half-open probe success</td>
                  </tr>
                  <tr className="border-t border-gray-100">
                    <td className="px-2 py-2 text-gray-900">Visa sync</td>
                    <td className="px-2 py-2 text-gray-700">Maqam status pull</td>
                    <td className="px-2 py-2 text-gray-700">Cached status + warning badge</td>
                    <td className="px-2 py-2 text-gray-700">Retry queue drains below threshold</td>
                  </tr>
                  <tr className="border-t border-gray-100">
                    <td className="px-2 py-2 text-gray-900">Health verification</td>
                    <td className="px-2 py-2 text-gray-700">Tawakkalna check</td>
                    <td className="px-2 py-2 text-gray-700">Manual compliance review queue</td>
                    <td className="px-2 py-2 text-gray-700">Ops manual override + audit event</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
            </>
          ) : null}
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
