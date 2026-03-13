"use client";

import { useMemo, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { Button } from "@/components/ui/button";
import { GOV_INTEGRATION_SERVICES } from "@/data/mock/platformOps";
import { cn } from "@/lib/utils";

function apiStatusClass(status: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    status === "healthy" && "bg-emerald-100 text-emerald-700",
    status === "degraded" && "bg-amber-100 text-amber-700",
    status === "down" && "bg-red-100 text-red-700"
  );
}

export default function MonitoringApisPage() {
  const [recoveryMode, setRecoveryMode] = useState<"normal" | "fallback_routing" | "queue_only">("normal");
  const [probeState, setProbeState] = useState<"idle" | "probing" | "ready">("idle");

  async function runCircuitProbe() {
    setProbeState("probing");
    await new Promise((resolve) => setTimeout(resolve, 520));
    setProbeState("ready");
  }

  const downServices = useMemo(
    () => GOV_INTEGRATION_SERVICES.filter((service) => service.status === "down").length,
    []
  );

  return (
    <PageScaffold
      title="API Monitoring"
      description="Dedicated uptime and latency board for integrated government APIs."
    >
      <RoleGuard allowed={["ops"]}>
        <RoleWorkspace
          role="ops"
          title="External API Status Board"
          description="Track availability, success rates, queue depth, and circuit breaker status."
        >
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Button
              className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90"
              onClick={() => void runCircuitProbe()}
              disabled={probeState === "probing"}
            >
              {probeState === "probing" ? "Probing..." : "Run Circuit Probe"}
            </Button>
            <select
              value={recoveryMode}
              onChange={(e) => setRecoveryMode(e.target.value as typeof recoveryMode)}
              className="h-9 rounded-md border border-gray-200 px-2 text-sm"
            >
              <option value="normal">Normal mode</option>
              <option value="fallback_routing">Fallback routing</option>
              <option value="queue_only">Queue-only mode</option>
            </select>
            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] text-gray-700">
              Down services: {downServices}
            </span>
            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] text-gray-700">
              Probe: {probeState}
            </span>
          </div>

          <div className="space-y-2">
            {GOV_INTEGRATION_SERVICES.map((service) => (
              <article key={service.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-900">{service.service}</p>
                    <p className="text-xs text-gray-500">
                      Avg {service.avgResponseMs}ms • Success {service.successRate} • Queue {service.queueDepth}
                    </p>
                    <p className="text-xs text-gray-500">
                      Circuit: {service.circuitBreaker} • Last sync: {service.lastSync}
                    </p>
                  </div>
                  <span className={apiStatusClass(service.status)}>{service.status}</span>
                </div>
              </article>
            ))}
          </div>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
