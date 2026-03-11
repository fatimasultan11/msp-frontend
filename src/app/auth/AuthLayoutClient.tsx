"use client";

import dynamic from "next/dynamic";
import { PromoBar } from "@/components/layout/PromoBar";
import { Footer } from "@/components/layout/Footer";

const Header = dynamic(
  () => import("@/components/layout/Header").then((m) => ({ default: m.Header })),
  { ssr: false }
);

export function AuthLayoutClient({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <PromoBar />
      <Header />
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        {children}
      </main>
      <Footer />
    </div>
  );
}
