import Link from "next/link";
import { PublicPageScaffold } from "@/components/layout/PublicPageScaffold";

const buildSteps = [
  {
    title: "Choose your journey shape",
    body: "Mix accommodation, flights, inter-city transport, and Ziyarah based on your travel dates, budget, and group size.",
  },
  {
    title: "Apply compliance checks before payment",
    body: "Visa, permit quota, and health checks are validated before checkout so pilgrims understand blockers early.",
  },
  {
    title: "Confirm and receive documents",
    body: "Booking confirmations, invoices, tickets, and permit documents are delivered into the digital wallet after confirmation.",
  },
];

const customOptions = [
  "Elderly-friendly transport and mobility support",
  "Family room sharing and per-person pricing options",
  "Guided Ziyarah add-ons and schedule matching",
  "Flexible transport, meals, and room-upgrade selections",
];

export default function CustomPackagesPage() {
  return (
    <PublicPageScaffold
      eyebrow="Build Your Own"
      title="Custom packages for families, groups, and special travel needs"
      description="Configure your own pilgrimage journey with the same modules used in the product spec: flights, stays, transport, permits, and post-booking support."
    >
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-900">How custom package creation works</h2>
          <div className="mt-6 space-y-4">
            {buildSteps.map((step, index) => (
              <article key={step.title} className="rounded-2xl border border-gray-200 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1e5631]">
                  Step {index + 1}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-gray-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{step.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="rounded-3xl border border-gray-200 bg-[#f7f2e8] p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-gray-900">Popular custom options</h2>
            <ul className="mt-5 grid gap-3 text-sm text-gray-700 sm:grid-cols-2">
              {customOptions.map((option) => (
                <li key={option} className="rounded-2xl border border-[#e6dfd0] bg-white p-4">
                  {option}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900">Start from search or talk to an agent</h2>
            <p className="mt-3 text-sm leading-6 text-gray-600">
              Use the public search flow for self-service planning, or move into guided itinerary creation for more complex family and group needs.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/search"
                className="rounded-xl bg-[#1e5631] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#1e5631]/90"
              >
                Start Planning
              </Link>
              <Link
                href="/agent/packages"
                className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                View Package Builder
              </Link>
            </div>
          </div>
        </section>
      </div>
    </PublicPageScaffold>
  );
}
