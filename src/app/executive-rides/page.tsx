import Link from "next/link";
import { PublicPageScaffold } from "@/components/layout/PublicPageScaffold";
import { TRANSPORT_ROUTES, TRANSPORT_VEHICLES } from "@/data/mock/transport";

const rideBenefits = [
  "Premium chauffeur-led airport and city transfers",
  "Vehicle selection based on comfort, luggage, and traveler profile",
  "Dispatch continuity for backup fleet and manual fallback modes",
];

export default function ExecutiveRidesPage() {
  const featuredRoutes = [
    TRANSPORT_ROUTES.airport_transfer[0],
    TRANSPORT_ROUTES.intercity_transfer[0],
    TRANSPORT_ROUTES.private_hire[1],
  ];

  return (
    <PublicPageScaffold
      eyebrow="Executive Rides"
      title="Premium transport and chauffeur-led executive ride options"
      description="This page is derived from the transportation-management module in the spec: smart vehicle matching, airport transfers, inter-city movement, and premium private hire."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-900">Featured executive routes</h2>
          <div className="mt-5 space-y-4">
            {featuredRoutes.map((route) => (
              <article key={route.id} className="rounded-2xl border border-gray-200 p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-lg font-semibold text-gray-900">{route.label}</p>
                    <p className="mt-1 text-sm text-gray-600">
                      {route.pickup} to {route.dropoff}
                    </p>
                  </div>
                  <p className="text-xl font-semibold text-gray-900">SAR {route.price}</p>
                </div>
                <p className="mt-3 text-sm text-gray-700">
                  {route.duration} • {route.distance}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="rounded-3xl border border-gray-200 bg-[#f7f2e8] p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-gray-900">Recommended vehicles</h2>
            <div className="mt-5 space-y-3">
              {TRANSPORT_VEHICLES.slice(1).map((vehicle) => (
                <div key={vehicle.id} className="rounded-2xl border border-[#e6dfd0] bg-white p-4">
                  <p className="font-medium text-gray-900">{vehicle.name}</p>
                  <p className="mt-1 text-sm text-gray-600">
                    {vehicle.capacity} passengers • {vehicle.luggageCapacity} bags • SAR {vehicle.basePrice}
                  </p>
                  <p className="mt-2 text-sm text-gray-700">{vehicle.recommendationReason}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-[#163f24] p-6 text-white shadow-sm">
            <h2 className="text-2xl font-semibold">Continue to transport booking</h2>
            <div className="mt-4 space-y-3 text-sm text-white/80">
              {rideBenefits.map((item) => (
                <div key={item}>{item}</div>
              ))}
            </div>
            <div className="mt-5">
              <Link
                href="/search?type=transport&location=Jeddah+Airport&checkin=2026-02-05&checkout=2026-02-05&guests=5&rooms=1"
                className="inline-flex rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-[#163f24] transition hover:bg-white/90"
              >
                Search transport options
              </Link>
            </div>
          </div>
        </section>
      </div>
    </PublicPageScaffold>
  );
}
