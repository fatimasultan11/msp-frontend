"use client";

import { useEffect, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { ErrorState, LoadingState } from "@/components/pilgrim/ui/PageStates";
import { Button } from "@/components/ui/button";
import {
  getAccessUsers,
  updateAccessState,
  type AccessUserRecord,
  type AccessState,
} from "@/lib/mock-services";
import { cn } from "@/lib/utils";

function stateClass(state: AccessState) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    state === "active" && "bg-emerald-100 text-emerald-700",
    state === "pending_kyc" && "bg-amber-100 text-amber-700",
    state === "pending_2fa" && "bg-blue-100 text-blue-700",
    state === "suspended" && "bg-red-100 text-red-700",
    state === "locked" && "bg-gray-100 text-gray-700"
  );
}

export default function AccessUsersPage() {
  const [users, setUsers] = useState<AccessUserRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      setError(null);
      setIsLoading(true);
      try {
        setUsers(await getAccessUsers());
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load access users");
      } finally {
        setIsLoading(false);
      }
    }
    void load();
  }, []);

  async function onTransition(userId: string, next: AccessState) {
    setError(null);
    setActiveId(userId);
    try {
      const updated = await updateAccessState(userId, next);
      if (updated) {
        setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update access state");
    } finally {
      setActiveId(null);
    }
  }

  return (
    <PageScaffold
      title="Access & Identity Governance"
      description="User lifecycle queue for KYC, 2FA activation, account lock, and suspension controls."
    >
      <RoleGuard allowed={["ops", "compliance"]}>
        <RoleWorkspace
          role="ops"
          title="User Access Operations"
          description="Module 1 + 2 shell for onboarding and account lifecycle enforcement."
        >
          {error ? <ErrorState message={error} onRetry={() => setError(null)} /> : null}
          {isLoading ? <LoadingState rows={4} /> : null}
          {!isLoading ? (
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
              <table className="min-w-full text-left text-xs">
                <thead className="text-gray-500">
                  <tr>
                    <th className="px-2 py-2">User</th>
                    <th className="px-2 py-2">Role</th>
                    <th className="px-2 py-2">Registered</th>
                    <th className="px-2 py-2">Risk</th>
                    <th className="px-2 py-2">Access State</th>
                    <th className="px-2 py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-t border-gray-100">
                      <td className="px-2 py-2 text-gray-900">
                        <p className="font-medium">{user.fullName}</p>
                        <p className="text-[11px] text-gray-500">{user.email}</p>
                      </td>
                      <td className="px-2 py-2 text-gray-700">{user.role}</td>
                      <td className="px-2 py-2 text-gray-700">{user.registeredAt}</td>
                      <td className="px-2 py-2 text-gray-700">{user.riskScore}</td>
                      <td className="px-2 py-2">
                        <span className={stateClass(user.accessState)}>{user.accessState.replace("_", " ")}</span>
                      </td>
                      <td className="px-2 py-2">
                        <div className="flex flex-wrap gap-1">
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-7 rounded-md text-[11px]"
                            onClick={() => void onTransition(user.id, "active")}
                            disabled={activeId === user.id}
                          >
                            Activate
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-7 rounded-md text-[11px]"
                            onClick={() => void onTransition(user.id, "locked")}
                            disabled={activeId === user.id}
                          >
                            Lock
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-7 rounded-md border-red-200 text-[11px] text-red-700 hover:bg-red-50"
                            onClick={() => void onTransition(user.id, "suspended")}
                            disabled={activeId === user.id}
                          >
                            Suspend
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
