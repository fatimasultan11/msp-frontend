"use client";

import { useEffect, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import {
  MOCK_PROFILE,
  NOTIFICATION_PREFERENCES,
} from "@/data/mock/pilgrimPortal";
import type { PilgrimProfile } from "@/types/profile";
import { PortalCard } from "@/components/pilgrim/ui/PortalCard";
import { ErrorState, LoadingState } from "@/components/pilgrim/ui/PageStates";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  getNotificationPreferences,
  getProfile,
  saveProfile as saveProfileMock,
} from "@/lib/mock-services";

export default function ProfilePage() {
  const [profile, setProfile] = useState<PilgrimProfile>(MOCK_PROFILE);
  const [prefs, setPrefs] = useState(NOTIFICATION_PREFERENCES);
  const [ocrState, setOcrState] = useState<"idle" | "extracting" | "done" | "failed">("idle");
  const [passportCaptureName, setPassportCaptureName] = useState("");
  const [emergencyContactName, setEmergencyContactName] = useState("");
  const [emergencyContactPhone, setEmergencyContactPhone] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saveMessage, setSaveMessage] = useState("");

  useEffect(() => {
    async function loadProfileData() {
      setError(null);
      setIsLoading(true);
      try {
        const [profileData, preferencesData] = await Promise.all([
          getProfile(),
          getNotificationPreferences(),
        ]);
        setProfile(profileData);
        setPrefs(preferencesData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load profile");
      } finally {
        setIsLoading(false);
      }
    }
    void loadProfileData();
  }, []);

  function onChange<K extends keyof PilgrimProfile>(key: K, value: PilgrimProfile[K]) {
    setProfile((prev) => ({ ...prev, [key]: value }));
  }

  function onTogglePref(id: string) {
    setPrefs((prev) =>
      prev.map((pref) => (pref.id === id ? { ...pref, enabled: !pref.enabled } : pref))
    );
  }

  async function onSave() {
    setError(null);
    setIsSaving(true);
    setSaveMessage("");
    try {
      const result = await saveProfileMock({ profile, preferences: prefs });
      const savedAt = new Date(result.updatedAt).toLocaleTimeString();
      setSaveMessage(`Changes saved successfully (mock) at ${savedAt}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save profile");
    } finally {
      setIsSaving(false);
    }
  }

  async function onSimulatePassportOcr() {
    setOcrState("extracting");
    setSaveMessage("");
    await new Promise((resolve) => setTimeout(resolve, 700));
    if (!passportCaptureName) {
      setOcrState("failed");
      setError("OCR failed in simulation: upload a passport image name first.");
      return;
    }
    setProfile((prev) => ({
      ...prev,
      fullName: "Ahmed Ali",
      passportNumber: "A12345678",
      nationality: "Egypt",
      dateOfBirth: "1990-02-14",
      passportExpiry: "2031-01-05",
    }));
    setOcrState("done");
    setError(null);
  }

  return (
    <PageScaffold
      title="Pilgrim Profile"
      description="Manage passport data, travel profile, and notification preferences."
    >
      {isLoading ? <LoadingState rows={3} /> : null}
      {error ? <ErrorState message={error} onRetry={() => setError(null)} /> : null}
      {!isLoading ? (
      <div className="grid gap-4 lg:grid-cols-2">
        <PortalCard title="Personal Details">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="space-y-1 text-sm text-gray-700">
              <span>Full Name</span>
              <Input value={profile.fullName} onChange={(e) => onChange("fullName", e.target.value)} />
            </label>
            <label className="space-y-1 text-sm text-gray-700">
              <span>Email</span>
              <Input value={profile.email} onChange={(e) => onChange("email", e.target.value)} />
            </label>
            <label className="space-y-1 text-sm text-gray-700">
              <span>Phone</span>
              <Input value={profile.phone} onChange={(e) => onChange("phone", e.target.value)} />
            </label>
            <label className="space-y-1 text-sm text-gray-700">
              <span>Nationality</span>
              <Input
                value={profile.nationality}
                onChange={(e) => onChange("nationality", e.target.value)}
              />
            </label>
            <label className="space-y-1 text-sm text-gray-700 sm:col-span-2">
              <span>Country of Residence</span>
              <Input
                value={profile.countryOfResidence}
                onChange={(e) => onChange("countryOfResidence", e.target.value)}
              />
            </label>
          </div>
        </PortalCard>

        <PortalCard title="Passport & Pilgrimage Preferences">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 sm:col-span-2">
              <p className="text-sm font-medium text-gray-900">Passport OCR Onboarding (Mock)</p>
              <p className="text-xs text-gray-600">
                Simulates OCR extraction flow from Module 4 (capture → extract → manual override).
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <Input
                  value={passportCaptureName}
                  onChange={(e) => setPassportCaptureName(e.target.value)}
                  placeholder="passport_bio_page.jpg"
                />
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-md"
                  onClick={() => void onSimulatePassportOcr()}
                  disabled={ocrState === "extracting"}
                >
                  {ocrState === "extracting" ? "Extracting..." : "Run OCR Extraction"}
                </Button>
                <span className="text-xs text-gray-500">State: {ocrState}</span>
              </div>
            </div>

            <label className="space-y-1 text-sm text-gray-700">
              <span>Passport Number</span>
              <Input
                value={profile.passportNumber}
                onChange={(e) => onChange("passportNumber", e.target.value)}
              />
            </label>
            <label className="space-y-1 text-sm text-gray-700">
              <span>Passport Expiry</span>
              <Input
                type="date"
                value={profile.passportExpiry}
                onChange={(e) => onChange("passportExpiry", e.target.value)}
              />
            </label>
            <label className="space-y-1 text-sm text-gray-700">
              <span>Date of Birth</span>
              <Input
                type="date"
                value={profile.dateOfBirth}
                onChange={(e) => onChange("dateOfBirth", e.target.value)}
              />
            </label>
            <label className="space-y-1 text-sm text-gray-700">
              <span>Pilgrim Type</span>
              <select
                value={profile.pilgrimType}
                onChange={(e) => onChange("pilgrimType", e.target.value as PilgrimProfile["pilgrimType"])}
                className="h-10 w-full rounded-md border border-gray-200 px-3 text-sm"
              >
                <option value="umrah">Umrah</option>
                <option value="hajj">Hajj</option>
                <option value="both">Both</option>
              </select>
            </label>
            <label className="space-y-1 text-sm text-gray-700">
              <span>Preferred Language</span>
              <select
                value={profile.preferredLanguage}
                onChange={(e) =>
                  onChange("preferredLanguage", e.target.value as PilgrimProfile["preferredLanguage"])
                }
                className="h-10 w-full rounded-md border border-gray-200 px-3 text-sm"
              >
                <option value="en">English</option>
                <option value="ar">Arabic</option>
              </select>
            </label>
            <label className="space-y-1 text-sm text-gray-700">
              <span>Emergency Contact Name</span>
              <Input value={emergencyContactName} onChange={(e) => setEmergencyContactName(e.target.value)} />
            </label>
            <label className="space-y-1 text-sm text-gray-700">
              <span>Emergency Contact Phone</span>
              <Input value={emergencyContactPhone} onChange={(e) => setEmergencyContactPhone(e.target.value)} />
            </label>
          </div>
        </PortalCard>

        <PortalCard title="Notification Preferences" className="lg:col-span-2">
          <ul className="space-y-2">
            {prefs.map((pref) => (
              <li
                key={pref.id}
                className="flex items-center justify-between rounded-lg border border-gray-200 p-3"
              >
                <div>
                  <p className="text-sm font-medium text-gray-900">{pref.label}</p>
                  <p className="text-xs text-gray-600">{pref.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onTogglePref(pref.id)}
                  aria-pressed={pref.enabled}
                  className={`h-6 w-11 rounded-full p-1 transition ${
                    pref.enabled ? "bg-[#1e5631]" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`block size-4 rounded-full bg-white transition ${
                      pref.enabled ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-center gap-3">
            <Button
              className="rounded-lg bg-[#1e5631] text-white hover:bg-[#1e5631]/90"
              onClick={() => void onSave()}
              disabled={isSaving}
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
            {saveMessage ? (
              <p className="text-xs text-emerald-700">{saveMessage}</p>
            ) : null}
          </div>
        </PortalCard>
      </div>
      ) : null}
    </PageScaffold>
  );
}
