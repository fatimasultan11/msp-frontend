import type { ReactNode } from "react";
import { PromoBar } from "@/components/layout/PromoBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

interface PublicPageScaffoldProps {
  eyebrow?: string;
  title: string;
  description: string;
  children: ReactNode;
}

export function PublicPageScaffold({
  eyebrow,
  title,
  description,
  children,
}: PublicPageScaffoldProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf9f6]">
      <PromoBar />
      <Header />
      <main className="flex-1">
        <section className="border-b border-[#e6e0d4] bg-[#f7f2e8]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
            {eyebrow ? (
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1e5631]">{eyebrow}</p>
            ) : null}
            <h1 className="mt-3 max-w-4xl text-4xl font-semibold tracking-tight text-[#1f2937] sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-[#4b5563]">{description}</p>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">{children}</section>
      </main>
      <Footer />
    </div>
  );
}
