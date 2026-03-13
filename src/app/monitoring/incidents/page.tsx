"use client";

import { useEffect, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { Button } from "@/components/ui/button";
import { ErrorState, LoadingState } from "@/components/pilgrim/ui/PageStates";
import { opsApi } from "@/lib/api/ops-api";
import { cn } from "@/lib/utils";
import type { IncidentRecord } from "@/types/platformOps";

function severityClass(severity: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    severity === "critical" && "bg-red-200 text-red-800",
    severity === "high" && "bg-red-100 text-red-700",
    severity === "medium" && "bg-amber-100 text-amber-700",
    severity === "low" && "bg-blue-100 text-blue-700"
  );
}

function incidentStatusClass(status: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    status === "open" && "bg-gray-100 text-gray-700",
    status === "investigating" && "bg-amber-100 text-amber-700",
    status === "mitigated" && "bg-blue-100 text-blue-700",
    status === "resolved" && "bg-emerald-100 text-emerald-700"
  );
}

export default function MonitoringIncidentsPage() {
  const [incidents, setIncidents] = useState<IncidentRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [onCallMode, setOnCallMode] = useState<"primary" | "secondary" | "war_room">("primary");
  const [timelineMessage, setTimelineMessage] = useState<string | null>(null);

  async function loadIncidents() {
    setError(null);
    setIsLoading(true);
    try {
      const data = await opsApi.getIncidents();
      setIncidents(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load incidents");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void loadIncidents();
  }, []);

  async function handleStatusUpdate(incident: IncidentRecord, status: IncidentRecord["status"]) {
    setUpdatingId(incident.id);
    setError(null);
    try {
      const updated = await opsApi.updateIncidentStatus(incident.id, status);
      setIncidents((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      await opsApi.createAuditEvent({
        actorRole: "ops",
        action: "incident.status.updated",
        resource: `incident:${incident.id}`,
        outcome: "success",
        detail: `Status changed from ${incident.status} to ${status}`,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update incident");
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <PageScaffold
      title="Performance Monitoring"
      description="Incident center for service health, severity triage, and resolution actions."
    >
      <RoleGuard allowed={["ops"]}>
        <RoleWorkspace
          role="ops"
          title="Incident Center"
          description="Track live incidents, status transitions, and mitigation updates."
        >
          {timelineMessage ? (
            <div className="mb-3 rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-800">
              {timelineMessage}
            </div>
          ) : null}
          <div className="mb-3 flex flex-wrap gap-2">
            <Button className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90">
              Create Incident
            </Button>
            <Button variant="outline" className="rounded-md">
              Publish Status Update
            </Button>
            {(["primary", "secondary", "war_room"] as const).map((mode) => (
              <Button
                key={mode}
                variant={onCallMode === mode ? "default" : "outline"}
                className={`rounded-md ${onCallMode === mode ? "bg-[#1e5631] text-white hover:bg-[#1e5631]/90" : ""}`}
                onClick={() => setOnCallMode(mode)}
              >
                On-call: {mode}
              </Button>
            ))}
          </div>

          {isLoading ? <LoadingState rows={3} /> : null}
          {error ? <ErrorState message={error} onRetry={() => void loadIncidents()} /> : null}

          {!isLoading ? (
            <div className="space-y-2">
            {incidents.map((incident) => (
              <article key={incident.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-900">{incident.title}</p>
                    <p className="text-xs text-gray-500">
                      Affected: {incident.affectedService} • Started: {incident.startedAt}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className={severityClass(incident.severity)}>{incident.severity}</span>
                    <span className={incidentStatusClass(incident.status)}>{incident.status}</span>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    className="rounded-md"
                    onClick={() => void handleStatusUpdate(incident, "investigating")}
                    disabled={updatingId === incident.id}
                  >
                    Investigate
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-md"
                    onClick={() => void handleStatusUpdate(incident, "mitigated")}
                    disabled={updatingId === incident.id}
                  >
                    Mitigate
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-md"
                    onClick={() => void handleStatusUpdate(incident, "resolved")}
                    disabled={updatingId === incident.id}
                  >
                    Resolve
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-md"
                    onClick={() =>
                      setTimelineMessage(
                        `Timeline event logged: ${incident.id} paged ${onCallMode} on-call responder (mock).`
                      )
                    }
                  >
                    Page On-call
                  </Button>
                </div>
                <div className="mt-3 rounded-lg border border-gray-200 bg-gray-50 p-3">
                  <p className="text-xs font-medium text-gray-900">Alert Timeline (Mock)</p>
                  <ul className="mt-1 space-y-1 text-xs text-gray-600">
                    <li>{incident.startedAt} - Alert opened</li>
                    <li>{incident.startedAt} - Auto-triage set severity {incident.severity}</li>
                    <li>Current mode: {onCallMode} on-call routing active</li>
                  </ul>
                </div>
              </article>
            ))}
            </div>
          ) : null}
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
