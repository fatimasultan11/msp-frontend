import type {
  AgentPerformanceRow,
  ExecutiveKpi,
  InfraMetric,
  OpsFunnelStage,
  PrivacyRequest,
  RevenueChannelRow,
  SanctionsScreeningCase,
  ServiceHealthRow,
  SupplierScorecard,
  TwoPersonApprovalRequest,
} from "@/types/enterpriseOps";

export const EXECUTIVE_KPIS: ExecutiveKpi[] = [
  { id: "ek1", label: "Gross Booking Value", value: "SAR 1,234,500", delta: "+18%", trend: "up" },
  { id: "ek2", label: "New Bookings", value: "234", delta: "+12%", trend: "up" },
  { id: "ek3", label: "Active Pilgrims", value: "4,567", delta: "+4%", trend: "up" },
  { id: "ek4", label: "Platform Uptime", value: "99.97%", delta: "+0.02%", trend: "up" },
];

export const REVENUE_CHANNELS: RevenueChannelRow[] = [
  { id: "rc1", channel: "Direct (App/Web)", bookings: 980, gbv: 3200000, refunds: 98000, netRevenue: 642000 },
  { id: "rc2", channel: "B2B Agent", bookings: 520, gbv: 2100000, refunds: 76000, netRevenue: 412000 },
  { id: "rc3", channel: "API / White-Label", bookings: 180, gbv: 740000, refunds: 25000, netRevenue: 151000 },
];

export const OPS_FUNNEL: OpsFunnelStage[] = [
  { id: "of1", stage: "Search", count: 12500, conversion: "100%" },
  { id: "of2", stage: "Listing Viewed", count: 8620, conversion: "68.9%" },
  { id: "of3", stage: "Checkout Started", count: 3410, conversion: "27.3%" },
  { id: "of4", stage: "Payment Attempted", count: 2240, conversion: "17.9%" },
  { id: "of5", stage: "Booking Completed", count: 1860, conversion: "14.9%" },
];

export const SUPPLIER_SCORECARDS: SupplierScorecard[] = [
  {
    id: "ss1",
    supplier: "Madinah Hilton",
    confirmationRate: "98%",
    cancellationRate: "8%",
    apiResponseMs: 210,
    overbookingRate: "0.0%",
    rating: 4.7,
    status: "healthy",
  },
  {
    id: "ss2",
    supplier: "Noor Transport Group",
    confirmationRate: "92%",
    cancellationRate: "16%",
    apiResponseMs: 820,
    overbookingRate: "0.3%",
    rating: 4.1,
    status: "watchlist",
  },
  {
    id: "ss3",
    supplier: "Ajyad Suites Cluster",
    confirmationRate: "84%",
    cancellationRate: "27%",
    apiResponseMs: 1220,
    overbookingRate: "1.2%",
    rating: 3.3,
    status: "critical",
  },
];

export const AGENT_PERFORMANCE: AgentPerformanceRow[] = [
  { id: "ag1", agent: "Al Rahma Travel", activeClients: 84, bookings: 176, gbv: 960000, commission: 142000, apiCalls: 8200 },
  { id: "ag2", agent: "Barakah Holidays", activeClients: 52, bookings: 110, gbv: 620000, commission: 94000, apiCalls: 5100 },
  { id: "ag3", agent: "Noor Umrah Services", activeClients: 33, bookings: 66, gbv: 340000, commission: 51000, apiCalls: 2900 },
];

export const PRIVACY_REQUESTS: PrivacyRequest[] = [
  {
    id: "PR-2091",
    type: "access",
    requester: "Ahmed Ali",
    submittedAt: "2026-03-08",
    dueInDays: 25,
    status: "under_review",
  },
  {
    id: "PR-2092",
    type: "erasure",
    requester: "Fatima Khan",
    submittedAt: "2026-03-04",
    dueInDays: 21,
    status: "submitted",
  },
];

export const SANCTIONS_CASES: SanctionsScreeningCase[] = [
  {
    id: "SC-3301",
    entity: "Noor Global Travel LLC",
    entityType: "agent",
    source: "OFAC",
    confidence: "medium",
    status: "open",
    updatedAt: "2026-03-13 09:20",
  },
  {
    id: "SC-3302",
    entity: "Khaled M.",
    entityType: "director",
    source: "UN",
    confidence: "low",
    status: "false_positive",
    updatedAt: "2026-03-13 08:50",
  },
];

export const APPROVAL_REQUESTS: TwoPersonApprovalRequest[] = [
  {
    id: "AP-8701",
    action: "Refund over SAR 50,000",
    initiator: "Finance Manager",
    secondApprover: "Finance Director",
    requestedAt: "2026-03-13 08:44",
    status: "pending_second_approval",
  },
  {
    id: "AP-8702",
    action: "Bulk export over 10,000 records",
    initiator: "Operations Manager",
    secondApprover: "Compliance Officer",
    requestedAt: "2026-03-12 16:30",
    status: "approved",
  },
];

export const INFRA_METRICS: InfraMetric[] = [
  { id: "im1", metric: "CPU Utilization", value: "45%", threshold: "<70%", state: "green" },
  { id: "im2", metric: "Memory Usage", value: "62%", threshold: "<75%", state: "green" },
  { id: "im3", metric: "Disk Usage", value: "79%", threshold: "<70%", state: "warning" },
  { id: "im4", metric: "Pod Restart Count (1h)", value: "4", threshold: "<3", state: "critical" },
];

export const SERVICE_HEALTH: ServiceHealthRow[] = [
  { id: "sh1", service: "Booking Service", responseMs: 186, errorRate: "0.1%", status: "healthy" },
  { id: "sh2", service: "Payment Service", responseMs: 480, errorRate: "1.4%", status: "degraded" },
  { id: "sh3", service: "Search Service", responseMs: 2100, errorRate: "4.8%", status: "degraded" },
  { id: "sh4", service: "Permit Service", responseMs: 0, errorRate: "100%", status: "down" },
];
