import { env } from "@/lib/config/env";
import { apiClient } from "@/lib/api/axios";
import { AUDIT_EVENTS, INCIDENTS } from "@/data/mock/platformOps";
import type { AuditEventRecord, IncidentRecord } from "@/types/platformOps";

let incidentStore: IncidentRecord[] = [...INCIDENTS];
let auditStore: AuditEventRecord[] = [...AUDIT_EVENTS];

export interface CreateAuditEventPayload {
  actorRole: "ops" | "compliance" | "system";
  action: string;
  resource: string;
  outcome: "success" | "warning" | "failed";
  detail: string;
}

export const opsApi = {
  getIncidents: async (): Promise<IncidentRecord[]> => {
    if (env.useMockData) {
      await new Promise((resolve) => setTimeout(resolve, 350));
      return incidentStore;
    }
    const { data } = await apiClient.get<IncidentRecord[]>("/ops/incidents");
    return data;
  },
  updateIncidentStatus: async (
    incidentId: string,
    status: IncidentRecord["status"]
  ): Promise<IncidentRecord> => {
    if (env.useMockData) {
      await new Promise((resolve) => setTimeout(resolve, 350));
      incidentStore = incidentStore.map((incident) =>
        incident.id === incidentId ? { ...incident, status } : incident
      );
      const updated = incidentStore.find((incident) => incident.id === incidentId);
      if (!updated) throw new Error("Incident not found");
      return updated;
    }
    const { data } = await apiClient.patch<IncidentRecord>(`/ops/incidents/${incidentId}`, { status });
    return data;
  },
  createAuditEvent: async (payload: CreateAuditEventPayload): Promise<AuditEventRecord> => {
    if (env.useMockData) {
      await new Promise((resolve) => setTimeout(resolve, 200));
      const event: AuditEventRecord = {
        id: `ae-${Date.now()}`,
        timestamp: new Date().toISOString(),
        ...payload,
      };
      auditStore = [event, ...auditStore];
      return event;
    }
    const { data } = await apiClient.post<AuditEventRecord>("/compliance/audit-events", payload);
    return data;
  },
  getAuditEvents: async (): Promise<AuditEventRecord[]> => {
    if (env.useMockData) {
      await new Promise((resolve) => setTimeout(resolve, 250));
      return auditStore;
    }
    const { data } = await apiClient.get<AuditEventRecord[]>("/compliance/audit-events");
    return data;
  },
};
