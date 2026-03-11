"use client";

import { useState } from "react";
import { EnvelopeSimple } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTranslations } from "@/lib/i18n/useTranslations";
import { cn } from "@/lib/utils";

export function NewsletterSection({ className }: { className?: string }) {
  const { t } = useTranslations();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 800));
    setStatus("success");
    setEmail("");
  };

  return (
    <section className={cn("mx-auto w-[85%] max-w-4xl px-4 py-12 pb-16 sm:px-6", className)}>
      <div className="flex flex-col items-center gap-6 rounded-xl border border-border bg-[var(--madinah-gold)]/10 px-6 py-12 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex-1">
          <h2 className="text-2xl font-semibold text-foreground">{t("newsletter.title")}</h2>
          <p className="mt-1 text-muted-foreground">{t("newsletter.subtitle")}</p>
        </div>
        <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-2 sm:flex-row sm:flex-initial">
          <div className="relative flex-1">
            <EnvelopeSimple className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="email"
              placeholder={t("newsletter.placeholder")}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-9"
              disabled={status === "loading"}
            />
          </div>
          <Button
            type="submit"
            disabled={status === "loading"}
            className="bg-[var(--madinah-gold)] text-foreground hover:opacity-90"
          >
            {status === "loading" ? "…" : status === "success" ? "✓" : t("newsletter.button")}
          </Button>
        </form>
      </div>
    </section>
  );
}
