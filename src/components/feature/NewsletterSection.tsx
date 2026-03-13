"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export function NewsletterSection({ className }: { className?: string }) {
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
    <section className={cn("relative", className)}>
      {/* Top half - white/transparent background */}
      <div className="h-[100px]" />
      
      {/* Bottom half - green background (part of footer) */}
      <div className="h-[100px] bg-[#1e5631]" />
      
      {/* Newsletter card - positioned to overlap both sections */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-4 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="relative overflow-hidden rounded-2xl bg-[#e8e4d9] px-8 py-8 sm:px-12 sm:py-10">
            {/* Content */}
            <div className="relative z-10 max-w-xl">
              <h2 className="text-2xl font-bold text-[#1a1a1a] sm:text-3xl">
                Subscribe Newsletter
              </h2>
              <p className="mt-2 text-[#5a5a5a]">
                Get inspired! Receive travel discounts, tips and behind the scenes stories.
              </p>
              
              <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={status === "loading"}
                  className="flex-1 rounded-lg border-0 bg-white px-5 py-3.5 text-[#1a1a1a] placeholder:text-[#9a9a9a] focus:outline-none focus:ring-2 focus:ring-[#1e5631]/30"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="rounded-lg bg-[#b8956c] px-8 py-3.5 font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-70"
                >
                  {status === "loading" ? "..." : status === "success" ? "✓ Subscribed" : "Subscribe"}
                </button>
              </form>
            </div>

            {/* Decorative Illustration */}
            <div className="absolute -right-2 bottom-0 top-0 hidden w-[280px] md:block">
              <svg width="280" height="100%" viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMaxYMid slice">
                {/* Outer gold/tan frame */}
                <rect x="100" y="15" width="95" height="170" rx="8" fill="#c9a86c" />
                
                {/* Main arch - dark green outer */}
                <path d="M110 185 L110 70 Q110 25 147.5 25 Q185 25 185 70 L185 185 Z" fill="#1e5631" />
                
                {/* Middle arch - teal/sage */}
                <path d="M120 185 L120 78 Q120 40 147.5 40 Q175 40 175 78 L175 185 Z" fill="#5a8a7a" />
                
                {/* Inner arch - dark */}
                <path d="M132 185 L132 90 Q132 58 147.5 58 Q163 58 163 90 L163 185 Z" fill="#1e5631" />
                
                {/* Right decorative blocks */}
                <rect x="200" y="70" width="65" height="45" rx="5" fill="#c9a86c" />
                <rect x="210" y="80" width="45" height="25" rx="3" fill="#7fb3a8" />
                
                {/* Bottom right block */}
                <rect x="200" y="130" width="50" height="55" rx="4" fill="#8b7355" />
                
                {/* Horizontal accent bar */}
                <rect x="195" y="115" width="70" height="12" rx="2" fill="#7fb3a8" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
