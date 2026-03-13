"use client";

import Image from "next/image";
import { AD_BANNERS } from "@/data/mock/hotels";

function AdBanner({
  title,
  subtitle,
  image,
  cta,
}: {
  title: string;
  subtitle: string;
  image: string;
  cta: string;
}) {
  return (
    <article className="relative overflow-hidden rounded-xl">
      <div className="relative h-[280px] w-full">
        <Image
          src={image}
          alt=""
          fill
          className="object-cover"
          sizes="300px"
          loading="lazy"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
          <p className="text-sm font-medium">{title}</p>
          <p className="text-lg font-bold">{subtitle}</p>
          <a
            href="#"
            className="mt-3 inline-block rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black/50"
          >
            {cta}
          </a>
        </div>
      </div>
    </article>
  );
}

function SavingsPromo() {
  return (
    <div className="rounded-xl bg-[#1e5631] p-4 text-white">
      <div className="flex items-start gap-3">
        <div
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/20"
          aria-hidden="true"
        >
          <svg
            className="size-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm">
            Unlock trip savings up to 25% when you book a car + stay
          </p>
          <a
            href="/car-stay"
            className="text-sm font-medium text-[#c9a86c] transition-colors hover:text-[#c9a86c]/80 hover:underline focus:outline-none focus:underline"
          >
            Shop car + stay
          </a>
        </div>
      </div>
    </div>
  );
}

export function AdsSidebar() {
  return (
    <aside className="space-y-4" aria-label="Promotional offers">
      {AD_BANNERS.map((ad) => (
        <AdBanner
          key={ad.id}
          title={ad.title}
          subtitle={ad.subtitle}
          image={ad.image}
          cta={ad.cta}
        />
      ))}
      <SavingsPromo />
    </aside>
  );
}
