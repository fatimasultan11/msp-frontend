import Link from "next/link";
import { ReactNode } from "react";

interface PageScaffoldProps {
  title: string;
  description: string;
  children?: ReactNode;
}

export function PageScaffold({ title, description, children }: PageScaffoldProps) {
  return (
    <main className="min-h-screen bg-[#f3f5f7]">
      <div className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
        <div className="flex w-full items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1e5631]">
              Madinah Spaces Workspace
            </p>
            <p className="mt-1 text-sm text-gray-500">Internal app view for role dashboards and module testing.</p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/portal"
              className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              Role Portal
            </Link>
            <Link
              href="/"
              className="rounded-md bg-[#1e5631] px-3 py-2 text-sm font-medium text-white transition hover:bg-[#1e5631]/90"
            >
              Public Site
            </Link>
          </div>
        </div>
      </div>

      <section className="w-full px-5 py-6 lg:px-8 lg:py-8">
        <header className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">Workspace Module</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">{title}</h1>
          <p className="mt-3 max-w-4xl text-sm leading-6 text-gray-600 sm:text-base">{description}</p>
        </header>
        <div>{children}</div>
      </section>
    </main>
  );
}
