export interface ExecutiveKpi {
  id: string;
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down" | "flat";
}

export interface RevenueChannelRow {
  id: string;
  channel: string;
  bookings: number;
  gbv: number;
  refunds: number;
  netRevenue: number;
}

export interface OpsFunnelStage {
  id: string;
  stage: string;
  count: number;
  conversion: string;
}

export interface SupplierScorecard {
  id: string;
  supplier: string;
  confirmationRate: string;
  cancellationRate: string;
  apiResponseMs: number;
  overbookingRate: string;
  rating: number;
  status: "healthy" | "watchlist" | "critical";
}

export interface AgentPerformanceRow {
  id: string;
  agent: string;
  activeClients: number;
  bookings: number;
  gbv: number;
  commission: number;
  apiCalls: number;
}

export interface PrivacyRequest {
  id: string;
  type: "access" | "erasure" | "portability" | "correction";
  requester: string;
  submittedAt: string;
  dueInDays: number;
  status: "submitted" | "under_review" | "fulfilled" | "rejected";
}

export interface SanctionsScreeningCase {
  id: string;
  entity: string;
  entityType: "agent" | "supplier" | "director";
  source: "OFAC" | "UN" | "LOCAL";
  confidence: "low" | "medium" | "high";
  status: "open" | "false_positive" | "confirmed";
  updatedAt: string;
}

export interface TwoPersonApprovalRequest {
  id: string;
  action: string;
  initiator: string;
  secondApprover: string;
  requestedAt: string;
  status: "pending_second_approval" | "approved" | "rejected" | "expired";
}

export interface InfraMetric {
  id: string;
  metric: string;
  value: string;
  threshold: string;
  state: "green" | "warning" | "critical";
}

export interface ServiceHealthRow {
  id: string;
  service: string;
  responseMs: number;
  errorRate: string;
  status: "healthy" | "degraded" | "down";
}
