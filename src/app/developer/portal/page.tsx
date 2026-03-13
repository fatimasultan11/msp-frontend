"use client";

import { useState } from "react";
import Link from "next/link";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { DEVELOPER_DOCS } from "@/data/mock/integrations";
import { cn } from "@/lib/utils";

function methodClass(method: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium",
    method === "GET" && "bg-blue-100 text-blue-700",
    method === "POST" && "bg-emerald-100 text-emerald-700",
    method === "PUT" && "bg-amber-100 text-amber-700",
    method === "DELETE" && "bg-red-100 text-red-700"
  );
}

export default function DeveloperPortalPage() {
  const [apiMode, setApiMode] = useState<"normal" | "degraded" | "maintenance">("normal");
  const [message, setMessage] = useState<string | null>(null);

  return (
    <PageScaffold
      title="Developer Portal"
      description="API documentation shell for partner integrations, webhooks, and white-label setup."
    >
      <RoleGuard allowed={["agent"]}>
        <RoleWorkspace
          role="agent"
          title="API Reference"
          description="Start with core endpoints and integration quick links."
        >
          {message ? (
            <div className="mb-3 rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-xs text-emerald-800">
              {message}
            </div>
          ) : null}
          <section className="mb-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">API Contract Fallback Mode</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {(["normal", "degraded", "maintenance"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setApiMode(mode)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-medium ${
                    apiMode === mode
                      ? "border-[#1e5631] bg-[#1e5631] text-white"
                      : "border-gray-200 text-gray-700"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-gray-600">
              {apiMode === "normal"
                ? "All contracts available with standard latency profile."
                : apiMode === "degraded"
                  ? "Fallback contract mode active with queue-first writes and delayed callbacks."
                  : "Maintenance mode active with read-only access and scheduled retry guidance."}
            </p>
          </section>

          <div className="grid gap-4 sm:grid-cols-3">
            <Link href="/developer/keys" className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm transition-all hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-md">
              <p className="font-medium text-gray-900">API Keys</p>
              <p className="text-xs text-gray-500">Generate and rotate credentials.</p>
            </Link>
            <Link href="/developer/webhooks" className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm transition-all hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-md">
              <p className="font-medium text-gray-900">Webhook Events</p>
              <p className="text-xs text-gray-500">Monitor deliveries and retries.</p>
            </Link>
            <Link href="/whitelabel/branding" className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm transition-all hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-md">
              <p className="font-medium text-gray-900">White-Label Branding</p>
              <p className="text-xs text-gray-500">Theme and domain configuration.</p>
            </Link>
          </div>

          <section className="mt-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">Core Endpoints</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                className="rounded-md border border-gray-200 px-2 py-1 text-xs text-gray-700"
                onClick={() => setMessage("Contract test suite queued in mock mode.")}
              >
                Run Contract Tests
              </button>
              <button
                type="button"
                className="rounded-md border border-gray-200 px-2 py-1 text-xs text-gray-700"
                onClick={() => setMessage("Webhook retry diagnostics exported (mock).")}
              >
                Export Retry Diagnostics
              </button>
            </div>
            <div className="mt-2 space-y-2">
              {DEVELOPER_DOCS.map((doc) => (
                <article key={doc.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-gray-900">{doc.title}</p>
                      <p className="text-xs text-gray-600">{doc.summary}</p>
                    </div>
                    <span className={methodClass(doc.method)}>{doc.method}</span>
                  </div>
                  <code className="mt-2 block rounded bg-gray-50 px-2 py-1 text-xs text-gray-800">{doc.path}</code>
                </article>
              ))}
            </div>
          </section>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
