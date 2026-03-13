import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { EXECUTIVE_KPIS } from "@/data/mock/enterpriseOps";
import { cn } from "@/lib/utils";

function trendClass(trend: string) {
  return cn(
    "text-xs font-medium",
    trend === "up" && "text-emerald-700",
    trend === "down" && "text-red-700",
    trend === "flat" && "text-gray-600"
  );
}

export default function AnalyticsExecutivePage() {
  return (
    <PageScaffold
      title="Executive Analytics"
      description="Leadership KPI view for daily platform health and growth indicators."
    >
      <RoleGuard allowed={["ops"]}>
        <RoleWorkspace
          role="ops"
          title="Executive Dashboard"
          description="Daily strategic KPIs and top-level trend movement."
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EXECUTIVE_KPIS.map((kpi) => (
              <article key={kpi.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                <p className="text-xs text-gray-500">{kpi.label}</p>
                <p className="text-2xl font-semibold text-gray-900">{kpi.value}</p>
                <p className={trendClass(kpi.trend)}>{kpi.delta}</p>
              </article>
            ))}
          </div>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
