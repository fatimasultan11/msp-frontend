import {
  CHANNEL_PREFERENCES,
  NOTIFICATION_DELIVERY_LOGS,
  NOTIFICATION_TEMPLATES,
} from "@/data/mock/notifications";
import type { ChannelPreference, DeliveryLog, NotificationTemplate } from "@/types/notifications";

export interface NotificationFallbackPolicy {
  id: string;
  event: string;
  primary: "email" | "sms" | "push" | "whatsapp";
  fallback: "email" | "sms" | "push" | "whatsapp";
  recoveryWindowMinutes: number;
  status: "active" | "paused";
}

let templateStore: NotificationTemplate[] = [...NOTIFICATION_TEMPLATES];
let preferenceStore: ChannelPreference[] = [...CHANNEL_PREFERENCES];
let deliveryStore: DeliveryLog[] = [...NOTIFICATION_DELIVERY_LOGS];
let fallbackPolicyStore: NotificationFallbackPolicy[] = [
  {
    id: "fp-1",
    event: "payment.failed",
    primary: "sms",
    fallback: "whatsapp",
    recoveryWindowMinutes: 20,
    status: "active",
  },
  {
    id: "fp-2",
    event: "booking.confirmed",
    primary: "email",
    fallback: "push",
    recoveryWindowMinutes: 10,
    status: "active",
  },
];

export async function getNotificationTemplates(): Promise<NotificationTemplate[]> {
  await new Promise((resolve) => setTimeout(resolve, 220));
  return templateStore;
}

export async function getChannelPreferencesConfig(): Promise<ChannelPreference[]> {
  await new Promise((resolve) => setTimeout(resolve, 220));
  return preferenceStore;
}

export async function saveChannelPreferenceConfig(
  updated: ChannelPreference
): Promise<ChannelPreference | null> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  preferenceStore = preferenceStore.map((pref) => (pref.id === updated.id ? updated : pref));
  return preferenceStore.find((pref) => pref.id === updated.id) ?? null;
}

export async function getNotificationDeliveryLogs(): Promise<DeliveryLog[]> {
  await new Promise((resolve) => setTimeout(resolve, 220));
  return deliveryStore;
}

export async function retryNotificationDelivery(logId: string): Promise<DeliveryLog | null> {
  await new Promise((resolve) => setTimeout(resolve, 360));
  deliveryStore = deliveryStore.map((log) =>
    log.id === logId
      ? { ...log, result: "delivered", statusCode: 202, latencyMs: Math.min(log.latencyMs, 380) }
      : log
  );
  return deliveryStore.find((log) => log.id === logId) ?? null;
}

export async function markNotificationDeadLetter(logId: string): Promise<DeliveryLog | null> {
  await new Promise((resolve) => setTimeout(resolve, 280));
  deliveryStore = deliveryStore.map((log) =>
    log.id === logId ? { ...log, result: "failed", statusCode: 599 } : log
  );
  return deliveryStore.find((log) => log.id === logId) ?? null;
}

export async function getNotificationFallbackPolicies(): Promise<NotificationFallbackPolicy[]> {
  await new Promise((resolve) => setTimeout(resolve, 220));
  return fallbackPolicyStore;
}

export async function toggleNotificationFallbackPolicy(
  policyId: string
): Promise<NotificationFallbackPolicy | null> {
  await new Promise((resolve) => setTimeout(resolve, 260));
  fallbackPolicyStore = fallbackPolicyStore.map((policy) =>
    policy.id === policyId
      ? { ...policy, status: policy.status === "active" ? "paused" : "active" }
      : policy
  );
  return fallbackPolicyStore.find((policy) => policy.id === policyId) ?? null;
}
