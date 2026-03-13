import { MOCK_PROFILE, NOTIFICATION_PREFERENCES } from "@/data/mock/pilgrimPortal";
import type { NotificationPreference, PilgrimProfile } from "@/types/profile";

let profileStore: PilgrimProfile = { ...MOCK_PROFILE };
let prefsStore: NotificationPreference[] = NOTIFICATION_PREFERENCES.map((item) => ({ ...item }));

export async function getProfile(): Promise<PilgrimProfile> {
  await new Promise((resolve) => setTimeout(resolve, 240));
  return { ...profileStore };
}

export async function getNotificationPreferences(): Promise<NotificationPreference[]> {
  await new Promise((resolve) => setTimeout(resolve, 240));
  return prefsStore.map((item) => ({ ...item }));
}

export async function saveProfile(input: {
  profile: PilgrimProfile;
  preferences: NotificationPreference[];
}): Promise<{ updatedAt: string }> {
  await new Promise((resolve) => setTimeout(resolve, 700));
  profileStore = { ...input.profile };
  prefsStore = input.preferences.map((item) => ({ ...item }));
  return { updatedAt: new Date().toISOString() };
}
