"use client";

import { useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { Button } from "@/components/ui/button";
import { API_KEYS } from "@/data/mock/integrations";
import { cn } from "@/lib/utils";

function keyStatusClass(status: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    status === "active" && "bg-emerald-100 text-emerald-700",
    status === "rotating" && "bg-amber-100 text-amber-700",
    status === "revoked" && "bg-red-100 text-red-700"
  );
}

export default function DeveloperKeysPage() {
  const [quotaTier, setQuotaTier] = useState<"starter" | "growth" | "enterprise">("growth");
  const [policyMode, setPolicyMode] = useState<"manual_rotation" | "auto_30d" | "strict_7d">("auto_30d");
  const [message, setMessage] = useState<string | null>(null);

  return (
    <PageScaffold
      title="API Keys"
      description="Create, rotate, and revoke API credentials for partner applications."
    >
      <RoleGuard allowed={["agent"]}>
        <RoleWorkspace
          role="agent"
          title="Credential Management"
          description="Securely manage access for production and staging integrations."
        >
          {message ? (
            <div className="mb-3 rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-800">
              {message}
            </div>
          ) : null}
          <section className="mb-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">Quota Tier & Key Policy</h3>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              <label className="space-y-1 text-xs text-gray-600">
                <span>Quota tier</span>
                <select
                  value={quotaTier}
                  onChange={(e) => setQuotaTier(e.target.value as typeof quotaTier)}
                  className="h-9 w-full rounded-md border border-gray-200 px-2 text-sm"
                >
                  <option value="starter">Starter</option>
                  <option value="growth">Growth</option>
                  <option value="enterprise">Enterprise</option>
                </select>
              </label>
              <label className="space-y-1 text-xs text-gray-600">
                <span>Rotation policy</span>
                <select
                  value={policyMode}
                  onChange={(e) => setPolicyMode(e.target.value as typeof policyMode)}
                  className="h-9 w-full rounded-md border border-gray-200 px-2 text-sm"
                >
                  <option value="manual_rotation">Manual Rotation</option>
                  <option value="auto_30d">Auto 30 Days</option>
                  <option value="strict_7d">Strict 7 Days</option>
                </select>
              </label>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="outline"
                className="rounded-md"
                onClick={() =>
                  setMessage(`Quota policy applied: ${quotaTier} tier with ${policyMode.replaceAll("_", " ")}.`)
                }
              >
                Apply Policy
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="rounded-md"
                onClick={() => setMessage("Usage threshold alert rule created (mock).")}
              >
                Add Usage Alert
              </Button>
            </div>
          </section>
          <div className="mb-3 flex flex-wrap gap-2">
            <Button className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90">Generate Key</Button>
            <Button variant="outline" className="rounded-md">
              Rotate Selected
            </Button>
          </div>

          <div className="space-y-2">
            {API_KEYS.map((key) => (
              <article key={key.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-900">{key.name}</p>
                    <p className="text-xs text-gray-500">
                      Prefix: {key.prefix} • Scope: {key.scope}
                    </p>
                    <p className="text-xs text-gray-500">
                      Created {key.createdAt} • Last used {key.lastUsed}
                    </p>
                  </div>
                  <span className={keyStatusClass(key.status)}>{key.status}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    className="rounded-md"
                    onClick={() => setMessage(`Key ${key.name} copied (mock).`)}
                  >
                    Copy
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-md"
                    onClick={() => setMessage(`Rotation started for ${key.name} (mock).`)}
                  >
                    Rotate
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-md border-red-200 text-red-700 hover:bg-red-50"
                    onClick={() => setMessage(`Key ${key.name} revoked (mock).`)}
                  >
                    Revoke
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
