"use client";

import Link from "next/link";
import { FacebookLogo, TwitterLogo, YoutubeLogo, InstagramLogo } from "@phosphor-icons/react";

const FOOTER_LINKS = {
  aboutUs: {
    title: "About Us",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Work with us", href: "/careers" },
    ],
  },
  destinations: {
    title: "Our Destinations",
    links: [
      { label: "Madina", href: "/destinations/madinah" },
      { label: "Makkah", href: "/destinations/makkah" },
      { label: "Jeddah", href: "/destinations/jeddah" },
      { label: "Riyadh", href: "/destinations/riyadh" },
    ],
  },
  activities: {
    title: "Our Activities",
    links: [
      { label: "Zayarat", href: "/activities/ziyarah" },
      { label: "Masjid Quba", href: "/activities/masjid-quba" },
      { label: "Mount Uhud", href: "/activities/uhud" },
      { label: "Seven Mosques", href: "/activities/seven-mosques" },
    ],
  },
  otherActivities: {
    title: "Other Activities",
    links: [
      { label: "Gardens of Madinah", href: "/activities/gardens" },
      { label: "Meeting multicultures", href: "/activities/meeting-pilgrims" },
      { label: "Historical places", href: "/activities/historical" },
      { label: "Museum", href: "/activities/museum" },
    ],
  },
  contactUs: {
    title: "Contact Us",
    links: [],
    contact: {
      phone: "+971 55 5252525",
      email: "help@madinahspaces.com",
    },
  },
};

const SOCIAL = [
  { Icon: FacebookLogo, href: "#", label: "Facebook" },
  { Icon: TwitterLogo, href: "#", label: "Twitter" },
  { Icon: YoutubeLogo, href: "#", label: "YouTube" },
  { Icon: InstagramLogo, href: "#", label: "Instagram" },
];

export function Footer() {
  return (
    <footer className="mt-auto bg-[#1e5631]">
      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          {/* Logo and Social */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-baseline gap-0">
              <span className="font-serif text-3xl font-light tracking-tight text-white">
                Madi
              </span>
              <span className="font-serif text-3xl font-light tracking-tight text-white">
                n
              </span>
              <span className="font-serif text-3xl font-light tracking-tight text-white">
                ah
              </span>
              <span className="ml-1 text-xs font-normal tracking-[0.2em] text-white/70 uppercase">
                Spaces
              </span>
            </Link>
            <div className="flex items-center gap-4">
              {SOCIAL.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="text-white transition-opacity hover:opacity-80"
                >
                  <Icon className="size-6" weight="fill" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 gap-x-12 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-16">
            {Object.entries(FOOTER_LINKS).map(([key, section]) => {
              const contact = "contact" in section ? section.contact : null;
              
              return (
                <div key={key}>
                  <h3 className="mb-4 text-sm font-semibold text-white">
                    {section.title}
                  </h3>
                  <ul className="space-y-3">
                    {section.links.map(({ label, href }) => (
                      <li key={href}>
                        <Link
                          href={href}
                          className="text-sm text-white/70 transition-colors hover:text-white"
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                    {contact && (
                      <>
                        <li>
                          <a
                            href={`tel:${contact.phone.replace(/\s/g, "")}`}
                            className="text-sm text-white/70 transition-colors hover:text-white"
                          >
                            {contact.phone}
                          </a>
                        </li>
                        <li>
                          <a
                            href={`mailto:${contact.email}`}
                            className="text-sm text-white/70 transition-colors hover:text-white"
                          >
                            {contact.email}
                          </a>
                        </li>
                      </>
                    )}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Copyright Section - Gold/Brown background */}
      <div className="bg-[#c9a86c] py-4 text-center">
        <p className="text-sm italic text-white">
          All material herein © 2026 Madinah Spaces LLC. All Rights Reserved.
        </p>
        <p className="text-sm italic text-white">
          Madinah Spaces is part of Taawun Holding Inc., the world leader in online travel & related services.
        </p>
      </div>

      {/* License & Registration Section - White background */}
      <div className="border-t border-gray-200 bg-white py-5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold text-[#1a1a1a]">Travel & Tourism License Number:</p>
            <p className="text-sm text-[#5a5a5a]">73xxxxxx</p>
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-[#1a1a1a]">Category:</p>
            <p className="text-sm text-[#5a5a5a]">General Travel & Tourism Service Provider</p>
          </div>
          <div className="text-center sm:text-right">
            <p className="text-sm font-semibold text-[#1a1a1a]">Commercial Registration Number:</p>
            <p className="text-sm text-[#5a5a5a]">1010xxxxxx</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
