"use client";

import { ReactNode } from "react";
import { useMockRoleStore } from "@/lib/stores/mockRoleStore";
import { useAuthStore } from "@/lib/stores/authStore";
import { env } from "@/lib/config/env";
import { ROLE_LABELS } from "@/components/rbac/roleConfig";
import type { AppRole } from "@/types/rbac";

interface RoleGuardProps {
  allowed: AppRole[];
  children: ReactNode;
}

export function RoleGuard({ allowed, children }: RoleGuardProps) {
  const previewRole = useMockRoleStore((s) => s.role);
  const setRole = useMockRoleStore((s) => s.setRole);
  const authUser = useAuthStore((s) => s.user);
  const role = (authUser?.role ?? previewRole) as AppRole;

  if (!env.useMockData && !authUser) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm text-amber-800">
          This workspace requires an authenticated account with one of these roles:{" "}
          <strong>{allowed.map((r) => ROLE_LABELS[r]).join(", ")}</strong>.
        </p>
      </div>
    );
  }

  if (!allowed.includes(role)) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm text-amber-800">
          This workspace is restricted to:{" "}
          <strong>{allowed.map((r) => ROLE_LABELS[r]).join(", ")}</strong>.
        </p>
        {env.useMockData ? (
          <div className="mt-3">
            <button
              type="button"
              className="rounded-md bg-[#1e5631] px-3 py-1.5 text-xs font-medium text-white"
              onClick={() => setRole(allowed[0])}
            >
              Switch preview to {ROLE_LABELS[allowed[0]]}
            </button>
          </div>
        ) : null}
      </div>
    );
  }

  return <>{children}</>;
}
