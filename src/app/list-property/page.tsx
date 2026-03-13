import Link from "next/link";
import { PublicPageScaffold } from "@/components/layout/PublicPageScaffold";

const onboardingSteps = [
  "Create a host account with email verification and mandatory MFA",
  "Complete identity verification with ID upload and selfie match",
  "Upload property ownership or management proof",
  "Add listing details, amenities, photos, pricing, and availability",
  "Pass policy screening and moderation before going live",
];

const listingRequirements = [
  "Property type, address, bedrooms, bathrooms, and guest capacity",
  "Amenities such as WiFi, prayer room, elevator, and accessibility support",
  "At least 5 high-quality photos that accurately represent the property",
  "Pricing rules, minimum stay, and cancellation policy selection",
];

export default function ListPropertyPage() {
  return (
    <PublicPageScaffold
      eyebrow="Host With Us"
      title="List your property on Madinah Spaces"
      description="This page is based on the Individual Host Portal module in the spec, including host onboarding, identity verification, property proof, listing creation, and moderation before go-live."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-900">Host onboarding flow</h2>
          <div className="mt-5 space-y-3">
            {onboardingSteps.map((step, index) => (
              <article key={step} className="rounded-2xl border border-gray-200 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1e5631]">Step {index + 1}</p>
                <p className="mt-2 text-sm leading-6 text-gray-700">{step}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="rounded-3xl border border-gray-200 bg-[#f7f2e8] p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-gray-900">What you need for a strong listing</h2>
            <ul className="mt-5 space-y-3 text-sm text-gray-700">
              {listingRequirements.map((item) => (
                <li key={item} className="rounded-2xl border border-[#e6dfd0] bg-white p-4">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-[#163f24] p-6 text-white shadow-sm">
            <h2 className="text-2xl font-semibold">Ready to start?</h2>
            <p className="mt-3 text-sm leading-6 text-white/80">
              Move directly into the host onboarding workspace to preview the current onboarding, compliance, and listing-management screens.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/host/onboarding"
                className="rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-[#163f24] transition hover:bg-white/90"
              >
                Open Host Onboarding
              </Link>
              <Link
                href="/host/listings/new"
                className="rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/15"
              >
                Preview Listing Creator
              </Link>
            </div>
          </div>
        </section>
      </div>
    </PublicPageScaffold>
  );
}
