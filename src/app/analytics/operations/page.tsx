import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { OPS_FUNNEL } from "@/data/mock/enterpriseOps";

export default function AnalyticsOperationsPage() {
  return (
    <PageScaffold
      title="Operations Analytics"
      description="Booking funnel and operational conversion visibility."
    >
      <RoleGuard allowed={["ops"]}>
        <RoleWorkspace
          role="ops"
          title="Operations Funnel"
          description="Track user progression from search to completed booking."
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {OPS_FUNNEL.map((stage) => (
              <article key={stage.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                <p className="text-xs text-gray-500">{stage.stage}</p>
                <p className="text-xl font-semibold text-gray-900">{stage.count.toLocaleString()}</p>
                <p className="text-xs font-medium text-[#1e5631]">{stage.conversion}</p>
              </article>
            ))}
          </div>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
