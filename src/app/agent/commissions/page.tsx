import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { AGENT_COMMISSIONS } from "@/data/mock/agent";
import { cn } from "@/lib/utils";

function payoutClass(status: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    status === "paid" && "bg-emerald-100 text-emerald-700",
    status === "processing" && "bg-blue-100 text-blue-700",
    status === "scheduled" && "bg-amber-100 text-amber-700"
  );
}

export default function AgentCommissionsPage() {
  const totalEarned = AGENT_COMMISSIONS.reduce((sum, item) => sum + item.commissionEarned, 0);
  const totalGbv = AGENT_COMMISSIONS.reduce((sum, item) => sum + item.grossBookingValue, 0);

  return (
    <PageScaffold
      title="Agent Commission Summary"
      description="Track earnings by month, payout status, and gross booking value trends."
    >
      <RoleGuard allowed={["agent"]}>
        <RoleWorkspace
          role="agent"
          title="Commission Summary"
          description="Monthly payout visibility and commission health."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-xs text-gray-500">Total Gross Booking Value</p>
              <p className="text-2xl font-semibold text-gray-900">SAR {totalGbv.toLocaleString()}</p>
            </article>
            <article className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-xs text-gray-500">Total Commissions Earned</p>
              <p className="text-2xl font-semibold text-gray-900">SAR {totalEarned.toLocaleString()}</p>
            </article>
          </div>

          <div className="mt-4 space-y-2">
            {AGENT_COMMISSIONS.map((entry) => (
              <article key={entry.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-900">{entry.month}</p>
                    <p className="text-xs text-gray-500">
                      GBV SAR {entry.grossBookingValue.toLocaleString()} • Rate {entry.commissionRate}%
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">
                      SAR {entry.commissionEarned.toLocaleString()}
                    </p>
                    <span className={payoutClass(entry.payoutStatus)}>{entry.payoutStatus}</span>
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
