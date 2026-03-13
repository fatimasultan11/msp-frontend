"use client";

import Link from "next/link";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { ROLE_LABELS } from "@/components/rbac/roleConfig";
import { useMockRoleStore } from "@/lib/stores/mockRoleStore";
import type { AppRole } from "@/types/rbac";

const ROLE_ROUTES: Record<AppRole, string> = {
  pilgrim: "/dashboard",
  host: "/host/dashboard",
  agent: "/agent/dashboard",
  supplier: "/supplier/dashboard",
  ops: "/ops/control-tower",
  compliance: "/compliance/audit",
};

export default function PortalPage() {
  const role = useMockRoleStore((s) => s.role);
  const setRole = useMockRoleStore((s) => s.setRole);

  return (
    <PageScaffold
      title="Role Portal"
      description="Mock role switcher and role-specific workspace launcher for RBAC preview."
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {Object.keys(ROLE_LABELS).map((r) => {
          const appRole = r as AppRole;
          const active = role === appRole;
          return (
            <article key={r} className="rounded-xl border border-gray-200 p-4">
              <p className="text-sm font-medium text-gray-900">{ROLE_LABELS[appRole]}</p>
              <p className="mt-1 text-xs text-gray-500">{ROLE_ROUTES[appRole]}</p>
              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRole(appRole)}
                  className={`rounded-md px-3 py-1.5 text-xs ${
                    active ? "bg-[#1e5631] text-white" : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {active ? "Active" : "Set Active"}
                </button>
                <Link
                  href={ROLE_ROUTES[appRole]}
                  className="rounded-md border border-gray-200 px-3 py-1.5 text-xs text-gray-700 hover:bg-gray-50"
                >
                  Open
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </PageScaffold>
  );
}
