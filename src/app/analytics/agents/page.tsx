import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { AGENT_PERFORMANCE } from "@/data/mock/enterpriseOps";

export default function AnalyticsAgentsPage() {
  return (
    <PageScaffold
      title="Agent Analytics"
      description="B2B agent portfolio performance and commission generation trends."
    >
      <RoleGuard allowed={["ops"]}>
        <RoleWorkspace
          role="ops"
          title="Agent Performance"
          description="Monitor booking throughput, GBV, and API usage by agent."
        >
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500">
                <tr>
                  <th className="px-3 py-2">Agent</th>
                  <th className="px-3 py-2">Active Clients</th>
                  <th className="px-3 py-2">Bookings</th>
                  <th className="px-3 py-2">GBV</th>
                  <th className="px-3 py-2">Commission</th>
                  <th className="px-3 py-2">API Calls</th>
                </tr>
              </thead>
              <tbody>
                {AGENT_PERFORMANCE.map((row) => (
                  <tr key={row.id} className="border-t border-gray-100">
                    <td className="px-3 py-2 text-gray-900">{row.agent}</td>
                    <td className="px-3 py-2 text-gray-700">{row.activeClients}</td>
                    <td className="px-3 py-2 text-gray-700">{row.bookings}</td>
                    <td className="px-3 py-2 text-gray-700">SAR {row.gbv.toLocaleString()}</td>
                    <td className="px-3 py-2 text-gray-700">SAR {row.commission.toLocaleString()}</td>
                    <td className="px-3 py-2 text-gray-700">{row.apiCalls.toLocaleString()}</td>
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
