"use client";

import Link from "next/link";
import { FacebookLogo, TwitterLogo, YoutubeLogo, InstagramLogo } from "@phosphor-icons/react";
import { useTranslations } from "@/lib/i18n/useTranslations";
import { cn } from "@/lib/utils";

const FOOTER_STRUCTURE: Record<string, { key: string; links: { labelKey: string; href: string }[] }> = {
  "footer.aboutUs": {
    key: "footer.aboutUs",
    links: [
      { labelKey: "footer.ourStory", href: "/about" },
      { labelKey: "footer.workWithUs", href: "/careers" },
    ],
  },
  "footer.destinations": {
    key: "footer.destinations",
    links: [
      { labelKey: "footer.madina", href: "/destinations/madinah" },
      { labelKey: "footer.makkah", href: "/destinations/makkah" },
      { labelKey: "footer.jeddah", href: "/destinations/jeddah" },
      { labelKey: "footer.riyadh", href: "/destinations/riyadh" },
    ],
  },
  "footer.activities": {
    key: "footer.activities",
    links: [
      { labelKey: "footer.ziyarah", href: "/activities/ziyarah" },
      { labelKey: "footer.manaraQurn", href: "/activities/manara-qurn" },
      { labelKey: "footer.mountUhud", href: "/activities/uhud" },
      { labelKey: "footer.sevenMosques", href: "/activities/seven-mosques" },
    ],
  },
  "footer.otherActivities": {
    key: "footer.otherActivities",
    links: [
      { labelKey: "footer.gardens", href: "/activities/gardens" },
      { labelKey: "footer.meetingPilgrims", href: "/activities/meeting-pilgrims" },
      { labelKey: "footer.historicalPlaces", href: "/activities/historical" },
      { labelKey: "footer.museum", href: "/activities/museum" },
    ],
  },
  "footer.contactUs": {
    key: "footer.contactUs",
    links: [],
  },
};

const SOCIAL = [
  { Icon: FacebookLogo, href: "#", label: "Facebook" },
  { Icon: TwitterLogo, href: "#", label: "Twitter" },
  { Icon: YoutubeLogo, href: "#", label: "YouTube" },
  { Icon: InstagramLogo, href: "#", label: "Instagram" },
];

export function Footer() {
  const { t } = useTranslations();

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
              {Object.entries(FOOTER_STRUCTURE).map(([, { key, links }]) => (
                <div key={key}>
                  <h3 className="mb-3 text-sm font-semibold">{t(key)}</h3>
                  <ul className="space-y-2">
                    {links.map(({ labelKey, href }) => (
                      <li key={href}>
                        <Link
                          href={href}
                          className="text-sm text-white/80 transition hover:text-white"
                        >
                          {t(labelKey)}
                        </Link>
                      </li>
                    ))}
                    {key === "footer.contactUs" && (
                      <li className="text-sm text-white/80">
                        {t("footer.phone")}
                        <br />
                        <a
                          href={`mailto:${t("footer.email")}`}
                          className="hover:text-white"
                        >
                          {t("footer.email")}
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
      {/* Light brown strip: copyright */}
      <div className="bg-[var(--madinah-gold)]/25 py-4 text-center text-xs text-muted-foreground">
        <p className="mx-auto max-w-4xl px-4">{t("footer.copyright")}</p>
      </div>
      {/* Light grey strip: license & registration */}
      <div className="border-t border-border/50 bg-muted/50 py-3 text-center text-xs text-muted-foreground">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4">
          <span><strong className="font-medium text-foreground/80">{t("footer.licenseLabel")}:</strong> {t("footer.licenseValue")}</span>
          <span><strong className="font-medium text-foreground/80">{t("footer.categoryLabel")}:</strong> {t("footer.categoryValue")}</span>
          <span><strong className="font-medium text-foreground/80">{t("footer.commercialRegLabel")}:</strong> {t("footer.commercialRegValue")}</span>
        </div>
      </div>
    </footer>
  );
}
