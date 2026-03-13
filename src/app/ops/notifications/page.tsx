import Link from "next/link";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { NOTIFICATION_CENTER_ITEMS } from "@/data/mock/notifications";
import { cn } from "@/lib/utils";

function statusClass(status: string) {
  return cn(
    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
    status === "sent" && "bg-emerald-100 text-emerald-700",
    status === "queued" && "bg-blue-100 text-blue-700",
    status === "failed" && "bg-red-100 text-red-700"
  );
}

export default function OpsNotificationsPage() {
  return (
    <PageScaffold
      title="Notification Center"
      description="Central operations workspace for campaign events, outbound messages, and status tracking."
    >
      <RoleGuard allowed={["ops"]}>
        <RoleWorkspace
          role="ops"
          title="Automated Messaging"
          description="Review outbound activity and manage templates and channels."
        >
          <div className="grid gap-4 sm:grid-cols-3">
            <Link
              href="/ops/notifications/templates"
              className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm transition-all hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-md"
            >
              <p className="font-medium text-gray-900">Templates</p>
              <p className="text-xs text-gray-500">Manage localized message templates.</p>
            </Link>
            <Link
              href="/ops/notifications/preferences"
              className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm transition-all hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-md"
            >
              <p className="font-medium text-gray-900">Channel Preferences</p>
              <p className="text-xs text-gray-500">Set audience-level channel defaults.</p>
            </Link>
            <Link
              href="/ops/notifications/delivery"
              className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm transition-all hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-md"
            >
              <p className="font-medium text-gray-900">Delivery Logs</p>
              <p className="text-xs text-gray-500">Trace failures, retries, and latencies.</p>
            </Link>
          </div>

          <section className="mt-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">Recent Notifications</h3>
            <div className="mt-2 space-y-2">
              {NOTIFICATION_CENTER_ITEMS.map((item) => (
                <article key={item.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-gray-900">{item.title}</p>
                      <p className="text-xs text-gray-500">{item.message}</p>
                      <p className="text-xs text-gray-500">
                        {item.audience} • {item.channel} • {item.sentAt}
                      </p>
                    </div>
                    <span className={statusClass(item.status)}>{item.status}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
