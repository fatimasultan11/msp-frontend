"use client";

import { useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { RoleGuard } from "@/components/rbac/RoleGuard";
import { RoleWorkspace } from "@/components/rbac/RoleWorkspace";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const STEPS = [
  "Basic Details",
  "Amenities",
  "Photos",
  "Pricing & Availability",
];

const AMENITIES = [
  "WiFi",
  "Air Conditioning",
  "Parking",
  "Elevator",
  "Prayer Room",
  "Wheelchair Accessible",
] as const;

export default function HostNewListingPage() {
  const [step, setStep] = useState(0);
  const [title, setTitle] = useState("Madinah Garden View Apartment");
  const [city, setCity] = useState("Madinah");
  const [maxGuests, setMaxGuests] = useState(4);
  const [nightlyRate, setNightlyRate] = useState(520);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([
    "WiFi",
    "Air Conditioning",
  ]);

  function toggleAmenity(value: string) {
    setSelectedAmenities((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  }

  return (
    <PageScaffold
      title="Create New Listing"
      description="Multi-step wizard for host property creation with mock moderation-ready fields."
    >
      <RoleGuard allowed={["host"]}>
        <RoleWorkspace
          role="host"
          title="Listing Creation Wizard"
          description="Complete each step and publish your property listing."
        >
          <ol className="mb-4 grid gap-2 sm:grid-cols-4">
            {STEPS.map((label, index) => (
              <li
                key={label}
                className={cn(
                  "rounded-md border px-3 py-2 text-xs",
                  index === step
                    ? "border-[#1e5631] bg-[#1e5631]/10 text-[#1e5631]"
                    : index < step
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border-gray-200 bg-white text-gray-500"
                )}
              >
                {index + 1}. {label}
              </li>
            ))}
          </ol>

          {step === 0 ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-1 text-sm">
                <span className="text-gray-600">Property title</span>
                <Input value={title} onChange={(e) => setTitle(e.target.value)} />
              </label>
              <label className="space-y-1 text-sm">
                <span className="text-gray-600">City</span>
                <Input value={city} onChange={(e) => setCity(e.target.value)} />
              </label>
              <label className="space-y-1 text-sm">
                <span className="text-gray-600">Maximum guests</span>
                <Input
                  type="number"
                  min={1}
                  value={maxGuests}
                  onChange={(e) => setMaxGuests(Number(e.target.value))}
                />
              </label>
            </div>
          ) : null}

          {step === 1 ? (
            <div className="grid gap-2 sm:grid-cols-2">
              {AMENITIES.map((amenity) => {
                const selected = selectedAmenities.includes(amenity);
                return (
                  <label
                    key={amenity}
                    className={cn(
                      "flex cursor-pointer items-center justify-between rounded-md border px-3 py-2 text-sm",
                      selected ? "border-[#1e5631] bg-[#1e5631]/10" : "border-gray-200"
                    )}
                  >
                    {amenity}
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => toggleAmenity(amenity)}
                      aria-label={`Toggle ${amenity}`}
                    />
                  </label>
                );
              })}
            </div>
          ) : null}

          {step === 2 ? (
            <div className="space-y-3">
              <input
                type="file"
                multiple
                className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
              />
              <p className="text-xs text-gray-500">
                Upload minimum 5 photos: exterior, bedroom, bathroom, living area, and view.
              </p>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-1 text-sm">
                <span className="text-gray-600">Nightly rate (SAR)</span>
                <Input
                  type="number"
                  min={100}
                  value={nightlyRate}
                  onChange={(e) => setNightlyRate(Number(e.target.value))}
                />
              </label>
              <label className="space-y-1 text-sm">
                <span className="text-gray-600">Min stay (nights)</span>
                <Input type="number" min={1} defaultValue={1} />
              </label>
              <label className="space-y-1 text-sm sm:col-span-2">
                <span className="text-gray-600">Cancellation policy</span>
                <select className="h-10 w-full rounded-md border border-gray-200 px-3 text-sm">
                  <option>Flexible</option>
                  <option>Moderate</option>
                  <option>Strict</option>
                </select>
              </label>
            </div>
          ) : null}

          <div className="mt-4 flex items-center justify-between">
            <Button
              variant="outline"
              className="rounded-md"
              disabled={step === 0}
              onClick={() => setStep((prev) => Math.max(0, prev - 1))}
            >
              Back
            </Button>
            {step < STEPS.length - 1 ? (
              <Button
                className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90"
                onClick={() => setStep((prev) => Math.min(STEPS.length - 1, prev + 1))}
              >
                Next
              </Button>
            ) : (
              <Button className="rounded-md bg-[#1e5631] text-white hover:bg-[#1e5631]/90">
                Submit Listing
              </Button>
            )}
          </div>
        </RoleWorkspace>
      </RoleGuard>
    </PageScaffold>
  );
}
