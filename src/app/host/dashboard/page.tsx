import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";

export default function HostDashboardPage() {
  return (
    <PageScaffold
      title="Host Portal"
      description="Manage properties, bookings, calendar, and payouts from your host workspace."
    >
      <RoleGuard allowed={["host"]}>
        <RoleWorkspace
          role="host"
          title="Host Dashboard"
          description="Quick summary of occupancy, response rate, and monthly earnings."
        >
          <div className="grid gap-3 sm:grid-cols-3">
            <article className="rounded-lg border border-gray-200 p-3">
              <p className="text-xs text-gray-500">Active Listings</p>
              <p className="text-2xl font-semibold text-gray-900">4</p>
            </article>
            <article className="rounded-lg border border-gray-200 p-3">
              <p className="text-xs text-gray-500">Occupancy Rate</p>
              <p className="text-2xl font-semibold text-gray-900">82%</p>
            </article>
            <article className="rounded-lg border border-gray-200 p-3">
              <p className="text-xs text-gray-500">Monthly Earnings</p>
              <p className="text-2xl font-semibold text-gray-900">SAR 24,300</p>
            </article>
          </div>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
