import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { Button } from "@/components/ui/button";

const HOST_CLAIMS = [
  {
    id: "RC-3201",
    bookingRef: "MS-784592",
    guest: "Omar Farooq",
    issue: "Minor furniture damage",
    amount: 350,
    status: "awaiting_guest",
    submittedAt: "2026-01-18",
  },
  {
    id: "RC-3202",
    bookingRef: "MS-784587",
    guest: "Fatima Khan",
    issue: "Late checkout fee dispute",
    amount: 120,
    status: "under_review",
    submittedAt: "2026-01-16",
  },
  {
    id: "RC-3199",
    bookingRef: "MS-784571",
    guest: "Ahmed Ali",
    issue: "Broken lamp reimbursement",
    amount: 80,
    status: "resolved",
    submittedAt: "2026-01-12",
  },
] as const;

const STATUS_STYLE: Record<(typeof HOST_CLAIMS)[number]["status"], string> = {
  awaiting_guest: "bg-amber-50 text-amber-700",
  under_review: "bg-blue-50 text-blue-700",
  resolved: "bg-emerald-50 text-emerald-700",
};

export default function HostResolutionCenterPage() {
  const highRiskClaims = HOST_CLAIMS.filter((claim) => claim.status !== "resolved").length;
  return (
    <PageScaffold
      title="Host Resolution Center"
      description="Submit claims, track guest disputes, and manage compensation outcomes."
    >
      <RoleGuard allowed={["host"]}>
        <RoleWorkspace
          role="host"
          title="Resolution Claims"
          description="Damage claims and booking dispute statuses for host operations."
        >
          <div className="mb-3 rounded-lg border border-amber-200 bg-amber-50 p-2 text-xs text-amber-800">
            Open claims requiring action: {highRiskClaims}. Target resolution SLA during peak windows: 2 hours.
          </div>
          <div className="mb-3 flex flex-wrap gap-2">
            <Button className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90">
              File New Claim
            </Button>
            <Button variant="outline" className="rounded-md">
              Download Claims Report
            </Button>
          </div>

          <div className="space-y-2">
            {HOST_CLAIMS.map((claim) => (
              <article key={claim.id} className="rounded-lg border border-gray-200 p-3 text-sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-900">{claim.issue}</p>
                    <p className="text-xs text-gray-500">
                      {claim.id} • {claim.bookingRef} • {claim.guest}
                    </p>
                  </div>
                  <span className={`rounded-full px-2 py-1 text-xs font-medium ${STATUS_STYLE[claim.status]}`}>
                    {claim.status.replace("_", " ")}
                  </span>
                </div>

                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-gray-600">Submitted: {claim.submittedAt}</p>
                  <p className="font-medium text-gray-900">Claim: SAR {claim.amount}</p>
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  Escalation path: Host Support → Trust & Safety → Operations Manager
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  <Button variant="outline" className="rounded-md">
                    View Evidence
                  </Button>
                  <Button variant="outline" className="rounded-md">
                    Message Guest
                  </Button>
                  <Button variant="outline" className="rounded-md border-red-200 text-red-700 hover:bg-red-50">
                    Escalate
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
