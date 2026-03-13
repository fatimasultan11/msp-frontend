import { Suspense } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PromoBar } from "@/components/layout/PromoBar";
import { SearchBarSticky } from "@/components/search/SearchBarSticky";
import { AdvancedSearchShell } from "@/components/search/AdvancedSearchShell";
import { SearchResultsByType } from "@/components/search/SearchResultsByType";
import type { SearchTabId } from "@/types";

interface SearchPageProps {
  searchParams: Promise<{
    type?: string;
    location?: string;
    checkin?: string;
    checkout?: string;
    guests?: string;
    rooms?: string;
  }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const type = isSearchTab(params.type) ? params.type : "stays";
  const location = params.location || defaultLocationByType(type);
  const checkin = params.checkin || "2026-01-29";
  const checkout = params.checkout || "2026-01-30";
  const guests = Number(params.guests) || 2;
  const rooms = Number(params.rooms) || 1;

  return (
    <div className="min-h-screen bg-gray-50">
      <PromoBar />
      <Header />
      
      <SearchBarSticky
        type={type}
        location={location}
        checkin={checkin}
        checkout={checkout}
        guests={guests}
        rooms={rooms}
      />
      {type === "stays" ? <AdvancedSearchShell /> : null}

      <Suspense fallback={
        <div className="mx-auto max-w-7xl px-4 py-8">
          <div className="animate-pulse space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-48 rounded-xl bg-gray-200" />
            ))}
          </div>
        </div>
      }>
        <SearchResultsByType type={type} location={location} />
      </Suspense>

      <Footer />
    </div>
  );
}

function isSearchTab(value?: string): value is SearchTabId {
  return value === "stays" || value === "flights" || value === "transport" || value === "umrah" || value === "activities";
}

function defaultLocationByType(type: SearchTabId) {
  if (type === "flights") return "Cairo to Jeddah";
  if (type === "transport") return "Jeddah Airport";
  if (type === "umrah") return "Cairo, Egypt";
  if (type === "activities") return "Madinah";
  return "Riyadh, Saudi Arabia";
}

export const metadata = {
  title: "Search Results | Madinah Spaces",
  description: "Find the perfect accommodation for your trip",
};
