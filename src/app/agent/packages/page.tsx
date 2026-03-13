import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { Button } from "@/components/ui/button";
import { AGENT_PACKAGE_DRAFTS } from "@/data/mock/agent";

export default function AgentPackagesPage() {
  return (
    <PageScaffold
      title="Agent Package Builder"
      description="Create and price travel packages with inclusions, margins, and target audience."
    >
      <RoleGuard allowed={["agent"]}>
        <RoleWorkspace
          role="agent"
          title="Package Builder"
          description="Draft package bundles and preview margin outcomes."
        >
          <div className="space-y-2">
            {AGENT_PACKAGE_DRAFTS.map((pkg) => {
              const sellPrice = Math.round(pkg.basePrice * (1 + pkg.marginPercent / 100));
              return (
                <article key={pkg.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-gray-900">{pkg.name}</p>
                      <p className="text-xs text-gray-500">
                        {pkg.targetSegment} • {pkg.durationDays} days
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Sell Price / Traveler</p>
                      <p className="font-semibold text-gray-900">SAR {sellPrice.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {pkg.inclusions.map((item) => (
                      <span key={item} className="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] text-gray-700">
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90">
                      Publish Draft
                    </Button>
                    <Button variant="outline" className="rounded-md">
                      Duplicate
                    </Button>
                    <Button variant="outline" className="rounded-md">
                      Export PDF
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
