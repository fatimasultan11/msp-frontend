import Link from "next/link";
import { PublicPageScaffold } from "@/components/layout/PublicPageScaffold";
import { AGENT_PACKAGE_DRAFTS } from "@/data/mock/agent";

const packagePillars = [
  "Flight + hotel + transport + Ziyarah combined in one flow",
  "Pre-payment compliance checks for visa, permit, and health status",
  "Digital wallet delivery for confirmations, vouchers, and permits",
];

export default function UmrahPackagesPage() {
  return (
    <PublicPageScaffold
      eyebrow="Curated Packages"
      title="Umrah packages built around real pilgrimage workflows"
      description="Explore ready-made Umrah bundles inspired by the platform spec: compliant booking flow, bundled pricing, and connected transport, stay, and spiritual services."
    >
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-3xl border border-[#e5e7eb] bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-900">Featured package collection</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {AGENT_PACKAGE_DRAFTS.map((pkg) => (
              <article key={pkg.id} className="rounded-2xl border border-gray-200 bg-[#fafaf8] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1e5631]">
                  {pkg.targetSegment}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-gray-900">{pkg.name}</h3>
                <p className="mt-2 text-sm text-gray-600">{pkg.durationDays} days with bundled services</p>
                <ul className="mt-4 space-y-2 text-sm text-gray-700">
                  {pkg.inclusions.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
                <div className="mt-5 flex items-end justify-between">
                  <div>
                    <p className="text-xs text-gray-500">From</p>
                    <p className="text-2xl font-semibold text-gray-900">SAR {pkg.basePrice.toLocaleString()}</p>
                  </div>
                  <Link
                    href="/search?type=umrah"
                    className="rounded-xl bg-[#1e5631] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#1e5631]/90"
                  >
                    Explore
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-[#e5e7eb] bg-[#163f24] p-6 text-white shadow-sm">
          <h2 className="text-2xl font-semibold">What makes these packages different</h2>
          <div className="mt-5 space-y-4">
            {packagePillars.map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/85">
                {item}
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl bg-white/10 p-4">
            <p className="text-sm font-medium">Spec-aligned package flow</p>
            <p className="mt-2 text-sm text-white/75">
              Package bookings combine accommodation, flights, transport, and Ziyarah in a single transaction with bundled pricing and downstream permit handling.
            </p>
          </div>
        </section>
      </div>
    </PublicPageScaffold>
  );
}
