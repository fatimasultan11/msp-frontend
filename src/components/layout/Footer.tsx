"use client";

import Link from "next/link";
import {
  FacebookLogo,
  TwitterLogo,
  YoutubeLogo,
  InstagramLogo,
} from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

const FOOTER_LINKS = {
  "About Us": [
    { label: "Our Story", href: "/about" },
    { label: "Work with us", href: "/careers" },
  ],
  "Our Destinations": [
    { label: "Madina", href: "/destinations/madinah" },
    { label: "Makkah", href: "/destinations/makkah" },
    { label: "Jeddah", href: "/destinations/jeddah" },
    { label: "Riyadh", href: "/destinations/riyadh" },
  ],
  "Our Activities": [
    { label: "Garden of Madinah", href: "/activities/garden" },
    { label: "Meeting with elders", href: "/activities/elders" },
    { label: "Mount Uhud", href: "/activities/uhud" },
    { label: "Seven Mosque", href: "/activities/seven-mosque" },
  ],
  "Other Activities": [
    { label: "Cultural event & activities", href: "/activities/cultural" },
    { label: "Historical places", href: "/activities/historical" },
    { label: "Museum tours", href: "/activities/museums" },
  ],
  "Contact Us": [],
};

const SOCIAL = [
  { Icon: FacebookLogo, href: "#", label: "Facebook" },
  { Icon: TwitterLogo, href: "#", label: "Twitter" },
  { Icon: YoutubeLogo, href: "#", label: "YouTube" },
  { Icon: InstagramLogo, href: "#", label: "Instagram" },
];

export function Footer() {
  return (
    <footer className="mt-auto">
      <div className="bg-[var(--madinah-green)] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="flex flex-col gap-10 md:flex-row md:justify-between">
            <div className="flex flex-col gap-4">
              <Link
                href="/"
                className="font-serif text-xl font-semibold tracking-tight"
              >
                Madinah <span className="text-white/80">Spaces</span>
              </Link>
              <div className="flex gap-3">
                {SOCIAL.map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="text-white/80 transition hover:text-white"
                  >
                    <Icon className="size-5" weight="fill" />
                  </a>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
              {Object.entries(FOOTER_LINKS).map(([title, links]) => (
                <div key={title}>
                  <h3 className="mb-3 text-sm font-semibold">{title}</h3>
                  <ul className="space-y-2">
                    {links.map(({ label, href }) => (
                      <li key={href}>
                        <Link
                          href={href}
                          className="text-sm text-white/80 transition hover:text-white"
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                    {title === "Contact Us" && (
                      <li className="text-sm text-white/80">
                        +971 88 321 321
                        <br />
                        <a
                          href="mailto:help@mail.madinahspaces.com"
                          className="hover:text-white"
                        >
                          help@mail.madinahspaces.com
                        </a>
                      </li>
                    )}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[var(--madinah-gold)]/20 py-4 text-center text-xs text-muted-foreground">
        <p>All rights reserved. Madinah Spaces is part of Madinah travel LLC.</p>
        <p className="mt-1">
          Travel & Tourism License Number: — | Category: General Travel & Tourism
          Service Provider | Commercial Registration Number: —
        </p>
      </div>
    </footer>
  );
}
