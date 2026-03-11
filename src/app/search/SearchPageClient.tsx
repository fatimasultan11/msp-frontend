"use client";

import dynamic from "next/dynamic";
import { PromoBar } from "@/components/layout/PromoBar";
import { Footer } from "@/components/layout/Footer";

const Header = dynamic(
  () => import("@/components/layout/Header").then((m) => ({ default: m.Header })),
  { ssr: false }
);
const SearchWidget = dynamic(
  () => import("@/components/feature/SearchWidget").then((m) => ({ default: m.SearchWidget })),
  { ssr: false }
);

export function SearchPageClient() {
  return (
    <div className="flex min-h-screen flex-col">
      <PromoBar />
      <Header />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12">
        <h1 className="mb-6 text-2xl font-semibold text-foreground">Search</h1>
        <SearchWidget />
        <p className="mt-8 text-center text-muted-foreground">
          Search results will appear here when backend is connected.
        </p>
      </main>
      <Footer />
    </div>
  );
}
