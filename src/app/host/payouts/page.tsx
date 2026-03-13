import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";

const HOST_PAYOUTS = [
  { id: "p1", bookingRef: "MS-784512", payout: 1245, status: "Paid", date: "2026-01-12" },
  { id: "p2", bookingRef: "MS-784517", payout: 980, status: "Processing", date: "2026-01-16" },
  { id: "p3", bookingRef: "MS-784522", payout: 1630, status: "Pending", date: "2026-01-18" },
];

export default function HostPayoutsPage() {
  return (
    <PageScaffold
      title="Host Payouts"
      description="View payout history, processing status, and settlement summaries."
    >
      <RoleGuard allowed={["host"]}>
        <RoleWorkspace
          role="host"
          title="Payout History"
          description="24-hour post-check-in payout model with transaction status."
        >
          <div className="space-y-2">
            {HOST_PAYOUTS.map((item) => (
              <article key={item.id} className="rounded-lg border border-gray-200 p-3 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-900">{item.bookingRef}</p>
                    <p className="text-xs text-gray-500">{item.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">SAR {item.payout.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">{item.status}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
