import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";

export default function SupplierDashboardPage() {
  return (
    <PageScaffold
      title="Supplier Portal"
      description="Supplier-side visibility for inventory, service quality, and compliance."
    >
      <RoleGuard allowed={["supplier"]}>
        <RoleWorkspace
          role="supplier"
          title="Supplier Dashboard"
          description="Operational summary for confirmations, cancellations, and API health."
        >
          <div className="grid gap-3 sm:grid-cols-3">
            <article className="rounded-lg border border-gray-200 p-3">
              <p className="text-xs text-gray-500">Confirmation Rate</p>
              <p className="text-2xl font-semibold text-gray-900">97%</p>
            </article>
            <article className="rounded-lg border border-gray-200 p-3">
              <p className="text-xs text-gray-500">Cancellation Rate</p>
              <p className="text-2xl font-semibold text-gray-900">6%</p>
            </article>
            <article className="rounded-lg border border-gray-200 p-3">
              <p className="text-xs text-gray-500">Avg Rating</p>
              <p className="text-2xl font-semibold text-gray-900">4.6</p>
            </article>
          </div>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
