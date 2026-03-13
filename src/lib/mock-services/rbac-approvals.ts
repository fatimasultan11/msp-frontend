export type ApprovalWorkflowStatus =
  | "pending_second_approval"
  | "approved"
  | "rejected"
  | "expired";

export interface CriticalApprovalRequest {
  id: string;
  action: string;
  initiatorRole: string;
  secondApproverRole: string;
  requestedAt: string;
  status: ApprovalWorkflowStatus;
  reason: string;
}

export interface RolePermissionMatrixRow {
  role: string;
  canApproveHighRefunds: boolean;
  canChangeGovCredentials: boolean;
  canBanSupplier: boolean;
  requiresHardwareToken: boolean;
  requiresVpn: boolean;
}

let approvalStore: CriticalApprovalRequest[] = [
  {
    id: "APR-1001",
    action: "Refund over SAR 50,000",
    initiatorRole: "Finance Manager",
    secondApproverRole: "Finance Director",
    requestedAt: "2026-03-14 08:30",
    status: "pending_second_approval",
    reason: "Supplier cancellation for group of 42 pilgrims.",
  },
  {
    id: "APR-1002",
    action: "Government API credential change",
    initiatorRole: "Super Admin",
    secondApproverRole: "Compliance Officer",
    requestedAt: "2026-03-14 09:10",
    status: "pending_second_approval",
    reason: "Scheduled credential rotation window.",
  },
];

export const RBAC_PERMISSION_MATRIX: RolePermissionMatrixRow[] = [
  {
    role: "Super Admin",
    canApproveHighRefunds: false,
    canChangeGovCredentials: true,
    canBanSupplier: true,
    requiresHardwareToken: true,
    requiresVpn: false,
  },
  {
    role: "Operations Manager",
    canApproveHighRefunds: false,
    canChangeGovCredentials: false,
    canBanSupplier: true,
    requiresHardwareToken: false,
    requiresVpn: false,
  },
  {
    role: "Customer Support Agent",
    canApproveHighRefunds: false,
    canChangeGovCredentials: false,
    canBanSupplier: false,
    requiresHardwareToken: false,
    requiresVpn: false,
  },
  {
    role: "Trust & Safety Analyst",
    canApproveHighRefunds: false,
    canChangeGovCredentials: false,
    canBanSupplier: false,
    requiresHardwareToken: false,
    requiresVpn: true,
  },
  {
    role: "Finance Manager",
    canApproveHighRefunds: true,
    canChangeGovCredentials: false,
    canBanSupplier: false,
    requiresHardwareToken: true,
    requiresVpn: true,
  },
  {
    role: "B2B Partnerships Manager",
    canApproveHighRefunds: false,
    canChangeGovCredentials: false,
    canBanSupplier: false,
    requiresHardwareToken: false,
    requiresVpn: false,
  },
  {
    role: "Compliance & Regulatory Officer",
    canApproveHighRefunds: false,
    canChangeGovCredentials: true,
    canBanSupplier: false,
    requiresHardwareToken: true,
    requiresVpn: true,
  },
];

export async function getCriticalApprovalRequests(): Promise<CriticalApprovalRequest[]> {
  await new Promise((resolve) => setTimeout(resolve, 260));
  return approvalStore;
}

export async function resolveCriticalApproval(
  id: string,
  decision: "approved" | "rejected"
): Promise<CriticalApprovalRequest | null> {
  await new Promise((resolve) => setTimeout(resolve, 360));
  approvalStore = approvalStore.map((request) =>
    request.id === id ? { ...request, status: decision } : request
  );
  return approvalStore.find((request) => request.id === id) ?? null;
}

export async function expirePendingApprovals(): Promise<CriticalApprovalRequest[]> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  approvalStore = approvalStore.map((request) =>
    request.status === "pending_second_approval" ? { ...request, status: "expired" } : request
  );
  return approvalStore;
}
