import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { REVENUE_CHANNELS } from "@/data/mock/enterpriseOps";

export default function AnalyticsRevenuePage() {
  return (
    <PageScaffold
      title="Revenue Analytics"
      description="Revenue, refunds, and net contribution split by channel."
    >
      <RoleGuard allowed={["ops"]}>
        <RoleWorkspace
          role="ops"
          title="Revenue Dashboard"
          description="Channel-level performance across direct, B2B, and white-label streams."
        >
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500">
                <tr>
                  <th className="px-3 py-2">Channel</th>
                  <th className="px-3 py-2">Bookings</th>
                  <th className="px-3 py-2">GBV</th>
                  <th className="px-3 py-2">Refunds</th>
                  <th className="px-3 py-2">Net Revenue</th>
                </tr>
              </thead>
              <tbody>
                {REVENUE_CHANNELS.map((row) => (
                  <tr key={row.id} className="border-t border-gray-100">
                    <td className="px-3 py-2 text-gray-900">{row.channel}</td>
                    <td className="px-3 py-2 text-gray-700">{row.bookings}</td>
                    <td className="px-3 py-2 text-gray-700">SAR {row.gbv.toLocaleString()}</td>
                    <td className="px-3 py-2 text-red-700">SAR {row.refunds.toLocaleString()}</td>
                    <td className="px-3 py-2 font-medium text-emerald-700">
                      SAR {row.netRevenue.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
