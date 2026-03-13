import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { SUPPLIER_SCORECARDS } from "@/data/mock/enterpriseOps";
import { cn } from "@/lib/utils";

function statusClass(status: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    status === "healthy" && "bg-emerald-100 text-emerald-700",
    status === "watchlist" && "bg-amber-100 text-amber-700",
    status === "critical" && "bg-red-100 text-red-700"
  );
}

export default function AnalyticsSuppliersPage() {
  return (
    <PageScaffold
      title="Supplier Analytics"
      description="Performance scorecards and operational risk markers by supplier."
    >
      <RoleGuard allowed={["ops"]}>
        <RoleWorkspace
          role="ops"
          title="Supplier Scorecards"
          description="Confirmation/cancellation quality and API reliability posture."
        >
          <div className="space-y-2">
            {SUPPLIER_SCORECARDS.map((row) => (
              <article key={row.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-900">{row.supplier}</p>
                    <p className="text-xs text-gray-500">
                      Confirm {row.confirmationRate} • Cancel {row.cancellationRate} • API {row.apiResponseMs}ms
                    </p>
                    <p className="text-xs text-gray-500">
                      Overbooking {row.overbookingRate} • Rating {row.rating.toFixed(1)}
                    </p>
                  </div>
                  <span className={statusClass(row.status)}>{row.status}</span>
                </div>
              </article>
            ))}
          </div>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
