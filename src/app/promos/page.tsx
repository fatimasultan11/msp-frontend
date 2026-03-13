import { mockPromotions } from "@/data/mock";
import { PublicPageScaffold } from "@/components/layout/PublicPageScaffold";

const dealHighlights = [
  "Seasonal Hajj and Umrah bundle pricing",
  "Flight + stay savings for multi-service bookings",
  "Family and group discount campaigns",
  "Supplier-backed offers with promo visibility",
];

export default function PromosPage() {
  return (
    <PublicPageScaffold
      eyebrow="Promotions & Deals"
      title="Current offers across flights, stays, and pilgrimage bundles"
      description="Promotion visibility is part of the booking and discovery experience in the product spec. Browse the active offer shells currently represented in the frontend."
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="grid gap-4 md:grid-cols-2">
          {mockPromotions.map((promo) => (
            <article
              key={promo.id}
              className="rounded-3xl border border-gray-200 p-6 shadow-sm"
              style={{
                background:
                  promo.theme === "blue"
                    ? "#1e3a5f"
                    : promo.theme === "purple"
                      ? "#7c3aed"
                      : "#1e5631",
              }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">Offer</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">{promo.title}</h2>
              {promo.subtitle ? <p className="mt-2 text-sm text-white/85">{promo.subtitle}</p> : null}
              <button
                type="button"
                className="mt-6 rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-sm font-medium text-white"
              >
                {promo.cta}
              </button>
            </article>
          ))}
        </section>

        <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-900">Deal strategy in the spec</h2>
          <div className="mt-5 space-y-3">
            {dealHighlights.map((item) => (
              <div key={item} className="rounded-2xl border border-gray-200 bg-[#fafaf8] p-4 text-sm text-gray-700">
                {item}
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-[#ead9ba] bg-[#fdf7ea] p-4">
            <p className="text-sm font-medium text-gray-900">Why this page matters</p>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              The search and booking modules rely on promotion visibility, badges, and price storytelling. This page now gives the public header a proper landing destination instead of an empty route.
            </p>
          </div>
        </section>
      </div>
    </PublicPageScaffold>
  );
}
