import Link from "next/link";
import { PublicPageScaffold } from "@/components/layout/PublicPageScaffold";
import {
  MANASIK_GUIDE_SECTIONS,
  SPIRITUAL_RECOMMENDATIONS,
  ZIYARAH_TOURS,
} from "@/data/mock/ziyarah";

export default function GuidesPage() {
  return (
    <PublicPageScaffold
      eyebrow="Travel Guides"
      title="Ritual guidance, spiritual content, and curated Ziyarah planning"
      description="This page is based on the Ziyarah and spiritual content modules in the spec, including Manasik guidance, offline-ready content packs, and guided site recommendations."
    >
      <div className="grid gap-6">
        <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">Manasik guide journey</h2>
              <p className="mt-2 text-sm text-gray-600">
                Practical sequence guidance for preparation, arrival, core rituals, and completion.
              </p>
            </div>
            <Link
              href="/ziyarah"
              className="rounded-xl bg-[#1e5631] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#1e5631]/90"
            >
              Open Ziyarah Module
            </Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {MANASIK_GUIDE_SECTIONS.map((section) => (
              <article key={section.id} className="rounded-2xl border border-gray-200 bg-[#fafaf8] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1e5631]">{section.phase}</p>
                <h3 className="mt-2 text-lg font-semibold text-gray-900">{section.title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{section.summary}</p>
                <ul className="mt-4 space-y-2 text-sm text-gray-700">
                  {section.actions.map((action) => (
                    <li key={action}>• {action}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-gray-900">Recommended reading and reminders</h2>
            <div className="mt-5 space-y-3">
              {SPIRITUAL_RECOMMENDATIONS.map((item) => (
                <article key={item.id} className="rounded-2xl border border-gray-200 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium text-gray-900">{item.title}</p>
                    <span className="rounded-full bg-[#1e5631]/10 px-3 py-1 text-xs font-medium text-[#1e5631]">
                      {item.type}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-gray-600">
                    {item.audience} • {item.readTime}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-gray-900">Guided tour inspiration</h2>
            <div className="mt-5 space-y-3">
              {ZIYARAH_TOURS.slice(0, 3).map((tour) => (
                <article key={tour.id} className="rounded-2xl border border-gray-200 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold text-gray-900">{tour.title}</h3>
                    <span className="text-sm font-medium text-[#1e5631]">SAR {tour.price}</span>
                  </div>
                  <p className="mt-1 text-sm text-gray-600">
                    {tour.city} • {tour.duration} • {tour.language}
                  </p>
                  <p className="mt-3 text-sm text-gray-700">{tour.highlights.join(" • ")}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </PublicPageScaffold>
  );
}
