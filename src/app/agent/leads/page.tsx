import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { Button } from "@/components/ui/button";
import { AGENT_LEADS } from "@/data/mock/agent";
import { cn } from "@/lib/utils";

function stageClass(stage: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    stage === "new" && "bg-blue-100 text-blue-700",
    stage === "qualified" && "bg-emerald-100 text-emerald-700",
    stage === "proposal_sent" && "bg-amber-100 text-amber-700",
    stage === "negotiation" && "bg-purple-100 text-purple-700",
    stage === "closed" && "bg-gray-100 text-gray-700"
  );
}

export default function AgentLeadsPage() {
  return (
    <PageScaffold
      title="Agent Lead Intake"
      description="Capture inbound partner leads and move them through qualification stages."
    >
      <RoleGuard allowed={["agent"]}>
        <RoleWorkspace role="agent" title="Lead Intake" description="Pipeline for partner agency opportunities.">
          <section className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">Quick Lead Form (Mock)</h3>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <input className="h-10 rounded-md border border-gray-200 px-3 text-sm" placeholder="Agency name" />
              <input className="h-10 rounded-md border border-gray-200 px-3 text-sm" placeholder="Contact person" />
              <input className="h-10 rounded-md border border-gray-200 px-3 text-sm" placeholder="Country" />
              <input className="h-10 rounded-md border border-gray-200 px-3 text-sm" placeholder="Expected travelers" />
            </div>
            <Button className="mt-3 rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90">Add Lead</Button>
          </section>

          <div className="mt-4 space-y-2">
            {AGENT_LEADS.map((lead) => (
              <article key={lead.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-900">{lead.agencyName}</p>
                    <p className="text-xs text-gray-500">
                      {lead.contactPerson} • {lead.country}
                    </p>
                    <p className="text-xs text-gray-500">
                      {lead.travelers} travelers • {lead.expectedTravelMonth}
                    </p>
                  </div>
                  <span className={stageClass(lead.stage)}>{lead.stage.replace("_", " ")}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button variant="outline" className="rounded-md">Qualify</Button>
                  <Button variant="outline" className="rounded-md">Send Proposal</Button>
                  <Button variant="outline" className="rounded-md">Add Note</Button>
                </div>
              </article>
            ))}
          </div>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
