import Link from "next/link";
import { PublicPageScaffold } from "@/components/layout/PublicPageScaffold";
import { MOCK_HOTELS } from "@/data/mock/hotels";

const hourlyFeatures = [
  "Short-stay accommodation discovery with instant book visibility",
  "Location-aware hotel selection with proximity and amenity storytelling",
  "Fast booking path for transit stays, business stops, and family rest windows",
];

export default function HourlyStaysPage() {
  return (
    <PublicPageScaffold
      eyebrow="Flexible Accommodation"
      title="Hourly stays for short rest, transit, and quick city stopovers"
      description="This service is presented as a fast accommodation-discovery entry point built on the same search and booking foundations used across the main accommodation modules."
    >
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-900">Available short-stay options</h2>
          <div className="mt-5 space-y-4">
            {MOCK_HOTELS.slice(0, 4).map((hotel) => (
              <article key={hotel.id} className="rounded-2xl border border-gray-200 p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-lg font-semibold text-gray-900">{hotel.name}</p>
                    <p className="mt-1 text-sm text-gray-600">
                      {hotel.location} • {hotel.neighborhood}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Short-stay rate</p>
                    <p className="text-xl font-semibold text-gray-900">{hotel.priceLabel ?? `SAR ${hotel.price}`}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-gray-700">{hotel.description}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs text-gray-600">
                  <span className="rounded-full bg-[#1e5631]/10 px-3 py-1 text-[#1e5631]">
                    {hotel.instantBook ? "Instant Book" : "Request to Book"}
                  </span>
                  <span className="rounded-full bg-gray-100 px-3 py-1">
                    {hotel.distanceToHaramMeters}m to Haram
                  </span>
                  <span className="rounded-full bg-gray-100 px-3 py-1">
                    {hotel.starRating}-star
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="rounded-3xl border border-gray-200 bg-[#f7f2e8] p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-gray-900">Why hourly stays fit the platform</h2>
            <div className="mt-5 space-y-3">
              {hourlyFeatures.map((item) => (
                <div key={item} className="rounded-2xl border border-[#e6dfd0] bg-white p-4 text-sm text-gray-700">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-[#163f24] p-6 text-white shadow-sm">
            <h2 className="text-2xl font-semibold">Continue to live search</h2>
            <p className="mt-3 text-sm leading-6 text-white/80">
              Open the main stay-search experience to browse hotel mock data, filters, pricing, and booking-ready property cards.
            </p>
            <div className="mt-5">
              <Link
                href="/search?type=stays&location=Riyadh,+Saudi+Arabia&checkin=2026-02-05&checkout=2026-02-08&guests=2&rooms=1"
                className="inline-flex rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-[#163f24] transition hover:bg-white/90"
              >
                Search hourly stay options
              </Link>
            </div>
          </div>
        </section>
      </div>
    </PublicPageScaffold>
  );
}
