"use client";

import { useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";

const PROTOCOLS = [
  {
    id: "p1",
    title: "Crowd Congestion Protocol",
    trigger: "Mina route density over threshold for 10 minutes",
    steps: ["Broadcast route diversion", "Pause new transfers", "Escalate transport reserve fleet"],
  },
  {
    id: "p2",
    title: "Government API Outage",
    trigger: "Nusuk permit issuance unavailable",
    steps: ["Switch to queued mode", "Enable retry backoff", "Escalate to ministry liaison"],
  },
  {
    id: "p3",
    title: "Mass Cancellation Event",
    trigger: "Supplier-side cancellation over 20 bookings",
    steps: ["Open bulk remediation queue", "Issue fallback offers", "Start compensation matrix review"],
  },
] as const;

export default function ControlTowerProtocolsPage() {
  const [activeProtocolId, setActiveProtocolId] = useState<string>(PROTOCOLS[0].id);
  const [drillState, setDrillState] = useState<"idle" | "running" | "completed">("idle");

  return (
    <PageScaffold
      title="Control Tower Protocols"
      description="Operational runbooks for emergency and high-impact scenarios."
    >
      <RoleGuard allowed={["ops"]}>
        <RoleWorkspace
          role="ops"
          title="Emergency Protocol Library"
          description="Mock playbooks for operations command center drills."
        >
          <div className="mb-3 rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs text-gray-700">
            Incident playbook drill status: {drillState}. Use protocol actions to simulate command-center response flow.
          </div>
          <div className="space-y-3">
            {PROTOCOLS.map((protocol) => (
              <article key={protocol.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm">
                <p className="font-medium text-gray-900">{protocol.title}</p>
                <p className="text-xs text-gray-500">Trigger: {protocol.trigger}</p>
                <ol className="mt-2 list-decimal space-y-1 pl-4 text-xs text-gray-700">
                  {protocol.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveProtocolId(protocol.id);
                      setDrillState("running");
                    }}
                    className={`rounded-md border px-2 py-1 text-xs ${
                      activeProtocolId === protocol.id
                        ? "border-[#1e5631] bg-[#1e5631] text-white"
                        : "border-gray-200 text-gray-700"
                    }`}
                  >
                    Activate Protocol
                  </button>
                  <button
                    type="button"
                    onClick={() => setDrillState("completed")}
                    className="rounded-md border border-gray-200 px-2 py-1 text-xs text-gray-700"
                  >
                    Mark Drill Completed
                  </button>
                </div>
              </article>
            ))}
          </div>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
