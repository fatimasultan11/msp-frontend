import Link from "next/link";
import { PublicPageScaffold } from "@/components/layout/PublicPageScaffold";
import { ZIYARAH_TOURS } from "@/data/mock/ziyarah";

export default function AttractionsPage() {
  return (
    <PublicPageScaffold
      eyebrow="Tourist Attractions"
      title="Historical and spiritual attractions across Makkah and Madinah"
      description="This page is aligned with the Ziyarah and spiritual-content module in the spec: curated site discovery, guided routes, and destination-aware attraction recommendations."
    >
      <div className="grid gap-6">
        <section className="grid gap-4 md:grid-cols-2">
          {ZIYARAH_TOURS.map((tour) => (
            <article key={tour.id} className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1e5631]">{tour.city}</p>
                  <h2 className="mt-2 text-xl font-semibold text-gray-900">{tour.title}</h2>
                </div>
                <span className="rounded-full bg-[#1e5631]/10 px-3 py-1 text-xs font-medium text-[#1e5631]">
                  {tour.category.replaceAll("_", " ")}
                </span>
              </div>
              <p className="mt-3 text-sm text-gray-600">
                {tour.duration} • {tour.language} • Guide {tour.guideName}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {tour.highlights.map((highlight) => (
                  <span key={highlight} className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700">
                    {highlight}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </section>

        <section className="rounded-3xl border border-gray-200 bg-[#f7f2e8] p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">Open the live attractions module</h2>
              <p className="mt-2 text-sm text-gray-600">
                Move into the Ziyarah workspace to explore guided tours, Manasik content, and operational continuity states.
              </p>
            </div>
            <Link
              href="/ziyarah"
              className="rounded-xl bg-[#1e5631] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#1e5631]/90"
            >
              Open Ziyarah
            </Link>
          </div>
        </section>
      </div>
    </PublicPageScaffold>
  );
}
