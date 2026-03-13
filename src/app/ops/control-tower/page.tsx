"use client";

import { useEffect, useMemo, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { ErrorState, LoadingState } from "@/components/pilgrim/ui/PageStates";
import { opsApi } from "@/lib/api/ops-api";
import { govApi } from "@/lib/api/gov-api";
import type { IncidentRecord, GovIntegrationService } from "@/types/platformOps";

const OPS_STREAMS = [
  { id: "bookings", label: "Live Bookings Stream", count: "1,234" },
  { id: "permits", label: "Permit Queue", count: "312" },
  { id: "transport", label: "Transfer Dispatches", count: "146" },
  { id: "issues", label: "Critical Alerts", count: "2" },
  { id: "disputes", label: "Disputes Open", count: "23" },
  { id: "messaging", label: "Notifications in Flight", count: "9,840" },
] as const;

export default function ControlTowerPage() {
  const [incidents, setIncidents] = useState<IncidentRecord[]>([]);
  const [services, setServices] = useState<GovIntegrationService[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeProtocol, setActiveProtocol] = useState<"normal" | "hajj_emergency" | "api_degraded">("normal");
  const [busyIncidentId, setBusyIncidentId] = useState<string | null>(null);
  const [bannerMessage, setBannerMessage] = useState<string | null>(null);

  async function loadData() {
    setError(null);
    setIsLoading(true);
    try {
      const [incidentRows, govRows] = await Promise.all([opsApi.getIncidents(), govApi.getIntegrationHealth()]);
      setIncidents(incidentRows);
      setServices(govRows.services);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load control tower data");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void loadData();
  }, []);

  const criticalIncidents = useMemo(
    () => incidents.filter((incident) => incident.severity === "critical" || incident.severity === "high"),
    [incidents]
  );
  const degradedGov = useMemo(
    () => services.filter((service) => service.status !== "healthy"),
    [services]
  );

  async function updateIncident(incidentId: string, status: IncidentRecord["status"]) {
    setBusyIncidentId(incidentId);
    setError(null);
    try {
      const updated = await opsApi.updateIncidentStatus(incidentId, status);
      setIncidents((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      await opsApi.createAuditEvent({
        actorRole: "ops",
        action: "incident.status.updated",
        resource: incidentId,
        outcome: "success",
        detail: `Status changed to ${status} from control tower.`,
      });
      setBannerMessage(`Incident ${incidentId} moved to ${status}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update incident status");
    } finally {
      setBusyIncidentId(null);
    }
  }

  return (
    <PageScaffold
      title="Hajj Control Tower"
      description="Live operations streams with incident, queue, and emergency protocol visibility."
    >
      <RoleGuard allowed={["ops"]}>
        <RoleWorkspace
          role="ops"
          title="Control Tower Dashboard"
          description="Six operational views: bookings, permits, transport, alerts, disputes, and messaging."
        >
          {isLoading ? <LoadingState rows={3} /> : null}
          {error ? <ErrorState message={error} onRetry={() => void loadData()} /> : null}
          {!isLoading && !error ? (
            <>
              {bannerMessage ? (
                <div className="mb-3 rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-800">
                  {bannerMessage}
                </div>
              ) : null}
              <section className="mb-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                <h3 className="text-sm font-semibold text-gray-900">Protocol Mode</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {(["normal", "hajj_emergency", "api_degraded"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setActiveProtocol(mode)}
                      className={`rounded-md border px-3 py-1.5 text-xs font-medium ${
                        activeProtocol === mode
                          ? "border-[#1e5631] bg-[#1e5631] text-white"
                          : "border-gray-200 text-gray-700"
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-gray-600">
                  {activeProtocol === "normal"
                    ? "Standard SLA profile active."
                    : activeProtocol === "hajj_emergency"
                      ? "Emergency SLA active: critical incidents target 30-minute response."
                      : "API degraded protocol active: queue-first handling and ministry liaison escalation."}
                </p>
              </section>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {OPS_STREAMS.map((stream) => (
                  <article key={stream.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                    <p className="text-xs text-gray-500">{stream.label}</p>
                    <p className="text-2xl font-semibold text-gray-900">{stream.count}</p>
                  </article>
                ))}
              </div>

              <section className="mt-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                <h3 className="text-sm font-semibold text-gray-900">Critical Incident Drilldown</h3>
                <div className="mt-2 space-y-2">
                  {criticalIncidents.map((incident) => (
                    <article key={incident.id} className="rounded-lg border border-gray-200 p-3 text-sm">
                      <p className="font-medium text-gray-900">{incident.title}</p>
                      <p className="text-xs text-gray-500">
                        {incident.severity} • {incident.status} • {incident.affectedService}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <button
                          type="button"
                          className="rounded-md border border-gray-200 px-2 py-1 text-xs text-gray-700 hover:bg-gray-50"
                          disabled={busyIncidentId === incident.id}
                          onClick={() => void updateIncident(incident.id, "investigating")}
                        >
                          Investigating
                        </button>
                        <button
                          type="button"
                          className="rounded-md border border-gray-200 px-2 py-1 text-xs text-gray-700 hover:bg-gray-50"
                          disabled={busyIncidentId === incident.id}
                          onClick={() => void updateIncident(incident.id, "mitigated")}
                        >
                          Mitigated
                        </button>
                        <button
                          type="button"
                          className="rounded-md border border-gray-200 px-2 py-1 text-xs text-gray-700 hover:bg-gray-50"
                          disabled={busyIncidentId === incident.id}
                          onClick={() => void updateIncident(incident.id, "resolved")}
                        >
                          Resolved
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="mt-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                <h3 className="text-sm font-semibold text-gray-900">Government Dependency Watch</h3>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {degradedGov.map((service) => (
                    <article key={service.id} className="rounded-lg border border-gray-200 p-3 text-sm">
                      <p className="font-medium text-gray-900">{service.service}</p>
                      <p className="text-xs text-gray-500">
                        status: {service.status} • circuit: {service.circuitBreaker} • queue: {service.queueDepth}
                      </p>
                    </article>
                  ))}
                </div>
              </section>

              <section className="mt-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                <h3 className="text-sm font-semibold text-gray-900">Emergency Protocol Controls (Mock)</h3>
                <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  {["Mass re-route", "Broadcast advisory", "Suspend check-ins", "Escalate to ministry"].map((action) => (
                    <button
                      key={action}
                      type="button"
                      className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-700 hover:bg-gray-100"
                      onClick={() => setBannerMessage(`Protocol action executed: ${action}`)}
                    >
                      {action}
                    </button>
                  ))}
                </div>
              </section>
            </>
          ) : null}
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
