import Link from "next/link";
import { PublicPageScaffold } from "@/components/layout/PublicPageScaffold";

const serviceLinks = [
  { href: "/hourly-stays", title: "Hourly Stays", desc: "Short-stay accommodation discovery and quick booking." },
  { href: "/ziyarah", title: "Ziyarah", desc: "Guided spiritual tours, Manasik help, and curated recommendations." },
  { href: "/attractions", title: "Tourist Attractions", desc: "Destination-focused attraction discovery across Makkah and Madinah." },
  { href: "/executive-rides", title: "Executive Rides", desc: "Premium chauffeur-led transport and airport transfer options." },
  { href: "/umrah-packages", title: "Umrah Packages", desc: "Bundled pilgrimage journeys with stay, transport, and add-ons." },
  { href: "/guides", title: "Travel Guides", desc: "Pilgrim education, spiritual reminders, and travel planning support." },
];

export default function MoreServicesPage() {
  return (
    <PublicPageScaffold
      eyebrow="More Services"
      title="Explore additional Madinah Spaces services"
      description="A simple service hub connecting the public landing experience to the main discovery, package, transport, and spiritual-content journeys already represented in the product spec."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {serviceLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#1e5631]/25"
          >
            <h2 className="text-xl font-semibold text-gray-900">{item.title}</h2>
            <p className="mt-3 text-sm leading-6 text-gray-600">{item.desc}</p>
          </Link>
        ))}
      </div>
    </PublicPageScaffold>
  );
}
