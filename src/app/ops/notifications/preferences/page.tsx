"use client";

import { useEffect, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { Button } from "@/components/ui/button";
import { LoadingState } from "@/components/pilgrim/ui/PageStates";
import {
  getChannelPreferencesConfig,
  getNotificationFallbackPolicies,
  saveChannelPreferenceConfig,
  toggleNotificationFallbackPolicy,
  type NotificationFallbackPolicy,
} from "@/lib/mock-services";
import type { ChannelPreference } from "@/types/notifications";

export default function NotificationPreferencesPage() {
  const [prefs, setPrefs] = useState<ChannelPreference[]>([]);
  const [policies, setPolicies] = useState<NotificationFallbackPolicy[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      const [prefRows, policyRows] = await Promise.all([
        getChannelPreferencesConfig(),
        getNotificationFallbackPolicies(),
      ]);
      setPrefs(prefRows);
      setPolicies(policyRows);
      setIsLoading(false);
    }
    void load();
  }, []);

  function togglePref(id: string, key: "email" | "sms" | "push" | "whatsapp") {
    setPrefs((prev) => prev.map((pref) => (pref.id === id ? { ...pref, [key]: !pref[key] } : pref)));
  }

  async function saveAll() {
    setIsSaving(true);
    setMessage(null);
    for (const pref of prefs) {
      await saveChannelPreferenceConfig(pref);
    }
    setIsSaving(false);
    setMessage("Channel preferences saved with fallback policy constraints.");
  }

  async function togglePolicy(id: string) {
    const updated = await toggleNotificationFallbackPolicy(id);
    if (updated) setPolicies((prev) => prev.map((policy) => (policy.id === id ? updated : policy)));
  }

  return (
    <PageScaffold
      title="Channel Preferences"
      description="Audience-level defaults for email, SMS, push, and WhatsApp notifications."
    >
      <RoleGuard allowed={["ops"]}>
        <RoleWorkspace
          role="ops"
          title="Channel Preferences"
          description="Control quiet hours and channel availability by audience."
        >
          {isLoading ? <LoadingState rows={2} /> : null}
          <div className="space-y-2">
            {prefs.map((pref) => (
              <article key={pref.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-medium capitalize text-gray-900">{pref.audience}</p>
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] text-gray-700">
                    Quiet hours: {pref.quietHours}
                  </span>
                </div>
                <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  <label className="inline-flex items-center gap-2 text-xs text-gray-700">
                    <input type="checkbox" checked={pref.email} onChange={() => togglePref(pref.id, "email")} /> Email
                  </label>
                  <label className="inline-flex items-center gap-2 text-xs text-gray-700">
                    <input type="checkbox" checked={pref.sms} onChange={() => togglePref(pref.id, "sms")} /> SMS
                  </label>
                  <label className="inline-flex items-center gap-2 text-xs text-gray-700">
                    <input type="checkbox" checked={pref.push} onChange={() => togglePref(pref.id, "push")} /> Push
                  </label>
                  <label className="inline-flex items-center gap-2 text-xs text-gray-700">
                    <input
                      type="checkbox"
                      checked={pref.whatsapp}
                      onChange={() => togglePref(pref.id, "whatsapp")}
                    />{" "}
                    WhatsApp
                  </label>
                </div>
              </article>
            ))}
          </div>
          <Button
            className="mt-3 rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90"
            onClick={() => void saveAll()}
            disabled={isSaving}
          >
            {isSaving ? "Saving..." : "Save Preferences"}
          </Button>
          {message ? <p className="mt-2 text-xs text-emerald-700">{message}</p> : null}

          <section className="mt-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900">Fallback Policies</h3>
            <div className="mt-2 space-y-2">
              {policies.map((policy) => (
                <article key={policy.id} className="rounded-lg border border-gray-200 p-3 text-xs">
                  <p className="font-medium text-gray-900">
                    {policy.event}: {policy.primary} → {policy.fallback}
                  </p>
                  <p className="text-gray-600">
                    Recovery window {policy.recoveryWindowMinutes} min • status {policy.status}
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="mt-2 h-7 rounded-md text-xs"
                    onClick={() => void togglePolicy(policy.id)}
                  >
                    {policy.status === "active" ? "Pause Policy" : "Activate Policy"}
                  </Button>
                </article>
              ))}
            </div>
          </section>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
