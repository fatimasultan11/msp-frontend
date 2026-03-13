"use client";

import { useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { PortalCard } from "@/components/pilgrim/ui/PortalCard";
import { Button } from "@/components/ui/button";

interface SessionRecord {
  id: string;
  device: string;
  location: string;
  lastActive: string;
  current: boolean;
}

const INITIAL_SESSIONS: SessionRecord[] = [
  { id: "s1", device: "iPhone 15 Pro • iOS", location: "Madinah, SA", lastActive: "Now", current: true },
  { id: "s2", device: "Chrome • MacBook", location: "Riyadh, SA", lastActive: "12 min ago", current: false },
  { id: "s3", device: "Safari • iPad", location: "Jeddah, SA", lastActive: "2 days ago", current: false },
];

export default function ProfileSecurityPage() {
  const [sessionTimeout, setSessionTimeout] = useState<"30_days" | "60_min">("30_days");
  const [sessions, setSessions] = useState<SessionRecord[]>(INITIAL_SESSIONS);
  const [message, setMessage] = useState<string | null>(null);

  function revokeSession(id: string) {
    setSessions((prev) => prev.filter((session) => session.id !== id));
    setMessage(`Session ${id} revoked.`);
  }

  return (
    <PageScaffold
      title="Security & Sessions"
      description="Manage session timeout, active devices, and account hardening controls."
    >
      <div className="space-y-4">
        {message ? (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-800">
            {message}
          </div>
        ) : null}
        <PortalCard title="Session Policy" description="Role-aware timeout profile (mock-only).">
          <div className="grid gap-2 sm:grid-cols-2">
            <button
              type="button"
              className={`rounded-lg border p-3 text-left text-sm ${
                sessionTimeout === "30_days" ? "border-[#1e5631] bg-[#1e5631]/10" : "border-gray-200"
              }`}
              onClick={() => setSessionTimeout("30_days")}
            >
              Pilgrim session (30 days)
            </button>
            <button
              type="button"
              className={`rounded-lg border p-3 text-left text-sm ${
                sessionTimeout === "60_min" ? "border-[#1e5631] bg-[#1e5631]/10" : "border-gray-200"
              }`}
              onClick={() => setSessionTimeout("60_min")}
            >
              Admin-like session (60 min inactivity)
            </button>
          </div>
        </PortalCard>

        <PortalCard title="Active Sessions" description="Review and revoke suspicious devices.">
          <div className="space-y-2">
            {sessions.map((session) => (
              <article key={session.id} className="rounded-lg border border-gray-200 p-3 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-900">
                      {session.device} {session.current ? "(Current)" : ""}
                    </p>
                    <p className="text-xs text-gray-500">
                      {session.location} • Last active {session.lastActive}
                    </p>
                  </div>
                  {!session.current ? (
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-md border-red-200 text-red-700 hover:bg-red-50"
                      onClick={() => revokeSession(session.id)}
                    >
                      Revoke
                    </Button>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </PortalCard>
      </div>
    </PageScaffold>
  );
}
