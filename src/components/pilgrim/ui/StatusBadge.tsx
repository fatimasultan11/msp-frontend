import { cn } from "@/lib/utils";
import type { BookingStatus } from "@/types/booking";
import type { WalletDocumentStatus } from "@/types/wallet";

type SupportedStatus = BookingStatus | WalletDocumentStatus;

const STATUS_LABELS: Record<SupportedStatus, string> = {
  pending_payment: "Pending Payment",
  pending_permit: "Pending Permit",
  pending_approval: "Pending Approval",
  confirmed: "Confirmed",
  in_progress: "In Progress",
  completed: "Completed",
  cancelled: "Cancelled",
  refunded: "Refunded",
  expired: "Expired",
  failed: "Failed",
  ready: "Ready",
  processing: "Processing",
  missing: "Missing",
};

const STATUS_STYLES: Record<SupportedStatus, string> = {
  pending_payment: "bg-amber-50 text-amber-700",
  pending_permit: "bg-blue-50 text-blue-700",
  pending_approval: "bg-orange-50 text-orange-700",
  confirmed: "bg-emerald-50 text-emerald-700",
  in_progress: "bg-indigo-50 text-indigo-700",
  completed: "bg-gray-100 text-gray-700",
  cancelled: "bg-red-50 text-red-700",
  refunded: "bg-teal-50 text-teal-700",
  expired: "bg-gray-100 text-gray-700",
  failed: "bg-red-100 text-red-800",
  ready: "bg-emerald-50 text-emerald-700",
  processing: "bg-blue-50 text-blue-700",
  missing: "bg-red-50 text-red-700",
};

interface StatusBadgeProps {
  status: SupportedStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-1 text-xs font-medium",
        STATUS_STYLES[status]
      )}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
