"use client";

import { useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const INITIAL_COHOSTS = [
  {
    id: "ch-1",
    name: "Rania Ahmed",
    email: "rania@example.com",
    role: "Property Manager",
    permissions: ["View bookings", "Message guests", "Manage calendar"],
    status: "active",
  },
  {
    id: "ch-2",
    name: "Tariq Hassan",
    email: "tariq@example.com",
    role: "Operations Assistant",
    permissions: ["View bookings", "Message guests"],
    status: "invited",
  },
] as const;

const AVAILABLE_PERMISSIONS = [
  "View bookings",
  "Message guests",
  "Accept/decline requests",
  "Manage calendar",
] as const;

export default function HostCoHostsPage() {
  const [cohosts] = useState(INITIAL_COHOSTS);
  const [email, setEmail] = useState("");
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([
    "View bookings",
    "Message guests",
  ]);

  function togglePermission(permission: string) {
    setSelectedPermissions((prev) =>
      prev.includes(permission)
        ? prev.filter((item) => item !== permission)
        : [...prev, permission]
    );
  }

  return (
    <PageScaffold
      title="Co-host Management"
      description="Invite collaborators and assign permission-based co-host access."
    >
      <RoleGuard allowed={["host"]}>
        <RoleWorkspace
          role="host"
          title="Co-host Access Control"
          description="Grant operational access without exposing payout and financial controls."
        >
          <section className="rounded-lg border border-gray-200 p-4">
            <h3 className="text-sm font-semibold text-gray-900">Invite Co-host</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <label className="space-y-1 text-sm sm:col-span-2">
                <span className="text-gray-600">Email address</span>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="cohost@example.com"
                />
              </label>
              <div className="space-y-2 sm:col-span-2">
                <p className="text-xs font-medium text-gray-600">Permissions</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {AVAILABLE_PERMISSIONS.map((permission) => {
                    const selected = selectedPermissions.includes(permission);
                    return (
                      <label
                        key={permission}
                        className={`flex cursor-pointer items-center justify-between rounded-md border px-3 py-2 text-sm ${
                          selected
                            ? "border-[#1e5631] bg-[#1e5631]/10"
                            : "border-gray-200"
                        }`}
                      >
                        <span>{permission}</span>
                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={() => togglePermission(permission)}
                          aria-label={`Toggle ${permission}`}
                        />
                      </label>
                    );
                  })}
                </div>
              </div>
              <Button className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90 sm:col-span-2">
                Send Invitation
              </Button>
            </div>
          </section>

          <section className="mt-4 rounded-lg border border-gray-200 p-4">
            <h3 className="text-sm font-semibold text-gray-900">Current Co-hosts</h3>
            <div className="mt-3 space-y-2">
              {cohosts.map((cohost) => (
                <article key={cohost.id} className="rounded-md border border-gray-200 p-3 text-sm">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-gray-900">{cohost.name}</p>
                      <p className="text-xs text-gray-500">{cohost.email}</p>
                    </div>
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-medium ${
                        cohost.status === "active"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {cohost.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-gray-600">{cohost.role}</p>
                  <p className="mt-2 text-xs text-gray-500">
                    {cohost.permissions.join(" • ")}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
