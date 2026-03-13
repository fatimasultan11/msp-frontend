"use client";

import { useEffect, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { Button } from "@/components/ui/button";
import { LoadingState } from "@/components/pilgrim/ui/PageStates";
import { getNotificationTemplates, type NotificationFallbackPolicy } from "@/lib/mock-services";
import { cn } from "@/lib/utils";
import type { NotificationTemplate } from "@/types/notifications";

function templateStatusClass(status: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    status === "active" && "bg-emerald-100 text-emerald-700",
    status === "draft" && "bg-amber-100 text-amber-700",
    status === "archived" && "bg-gray-100 text-gray-700"
  );
}

export default function NotificationTemplatesPage() {
  const [templates, setTemplates] = useState<NotificationTemplate[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [fallbackPreview, setFallbackPreview] = useState<NotificationFallbackPolicy | null>(null);

  useEffect(() => {
    async function loadTemplates() {
      setIsLoading(true);
      setTemplates(await getNotificationTemplates());
      setIsLoading(false);
    }
    void loadTemplates();
  }, []);

  return (
    <PageScaffold
      title="Notification Templates"
      description="Template library for transactional and campaign message workflows."
    >
      <RoleGuard allowed={["ops"]}>
        <RoleWorkspace
          role="ops"
          title="Template Manager"
          description="Manage content by event, language, and channel."
        >
          <div className="mb-3 flex flex-wrap gap-2">
            <Button className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90">
              New Template
            </Button>
            <Button variant="outline" className="rounded-md">
              Import JSON
            </Button>
          </div>

          {isLoading ? <LoadingState rows={2} /> : null}
          <div className="space-y-2">
            {templates.map((template) => (
              <article key={template.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-900">{template.name}</p>
                    <p className="text-xs text-gray-500">
                      Event: {template.event} • Channel: {template.channel} • Lang: {template.language}
                    </p>
                  </div>
                  <span className={templateStatusClass(template.status)}>{template.status}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button variant="outline" className="rounded-md">
                    Edit
                  </Button>
                  <Button variant="outline" className="rounded-md">
                    Duplicate
                  </Button>
                  <Button variant="outline" className="rounded-md">
                    Preview
                  </Button>
                  <Button
                    variant="outline"
                    className="rounded-md"
                    onClick={() =>
                      setFallbackPreview({
                        id: `preview-${template.id}`,
                        event: template.event,
                        primary: template.channel,
                        fallback: template.channel === "email" ? "push" : "email",
                        recoveryWindowMinutes: 15,
                        status: "active",
                      })
                    }
                  >
                    Simulate Fallback
                  </Button>
                </div>
              </article>
            ))}
          </div>

          {fallbackPreview ? (
            <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
              Fallback preview: `{fallbackPreview.event}` primary `{fallbackPreview.primary}` fails, system routes to
              `{fallbackPreview.fallback}` and retries for {fallbackPreview.recoveryWindowMinutes} min.
            </div>
          ) : null}
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
