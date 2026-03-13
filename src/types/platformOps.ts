export interface GovIntegrationService {
  id: string;
  service: string;
  provider: string;
  uptime: string;
  status: "healthy" | "degraded" | "down";
  lastSync: string;
  avgResponseMs: number;
  successRate: string;
  queueDepth: number;
  circuitBreaker: "closed" | "open" | "half-open";
  endpoints: string[];
}

export interface GovRetryJob {
  id: string;
  serviceId: string;
  operation: string;
  nextRetryAt: string;
  attempts: number;
  maxAttempts: number;
  state: "queued" | "retrying" | "manual_escalation";
}

export interface BiMetric {
  id: string;
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down" | "flat";
}

export interface BiBreakdownRow {
  id: string;
  segment: string;
  bookings: number;
  revenue: number;
  conversionRate: string;
}

export interface IncidentRecord {
  id: string;
  title: string;
  severity: "critical" | "high" | "medium" | "low";
  status: "open" | "investigating" | "mitigated" | "resolved";
  affectedService: string;
  startedAt: string;
}

export interface AuditEventRecord {
  id: string;
  timestamp: string;
  actorRole: "ops" | "compliance" | "system";
  action: string;
  resource: string;
  outcome: "success" | "warning" | "failed";
  detail: string;
}
