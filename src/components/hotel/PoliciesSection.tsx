"use client";

import { Clock, CreditCard, Warning, Check, X } from "@phosphor-icons/react";
import { SectionHeader } from "./ui";
import type { HotelPolicy } from "@/types/hotelDetail";

interface PoliciesSectionProps {
  policies: HotelPolicy;
}

interface PolicyCardProps {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
  className?: string;
}

function PolicyCard({
  icon: Icon,
  title,
  children,
  className,
}: PolicyCardProps) {
  return (
    <div className={`rounded-xl border border-gray-200 bg-white p-4 ${className || ""}`}>
      <div className="flex items-center gap-2 text-gray-900">
        <Icon className="size-5 shrink-0" aria-hidden="true" />
        <h3 className="font-semibold">{title}</h3>
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function isNegativeRule(rule: string): boolean {
  const lowerRule = rule.toLowerCase();
  return lowerRule.includes("not") || lowerRule.includes("no ");
}

export function PoliciesSection({ policies }: PoliciesSectionProps) {
  return (
    <section
      id="policies"
      className="scroll-mt-36 space-y-4"
      aria-labelledby="policies-heading"
    >
      <SectionHeader id="policies-heading" title="Policies" />

      <div className="grid gap-4 sm:grid-cols-2">
        {/* Check-in/Check-out */}
        <PolicyCard icon={Clock} title="Check-in / Check-out">
          <dl className="space-y-2">
            <div className="flex justify-between text-sm">
              <dt className="text-gray-600">Check-in</dt>
              <dd className="font-medium text-gray-900">{policies.checkIn}</dd>
            </div>
            <div className="flex justify-between text-sm">
              <dt className="text-gray-600">Check-out</dt>
              <dd className="font-medium text-gray-900">{policies.checkOut}</dd>
            </div>
          </dl>
        </PolicyCard>

        {/* Payment Methods */}
        <PolicyCard icon={CreditCard} title="Payment Methods">
          <div className="flex flex-wrap gap-2">
            {policies.paymentMethods.map((method) => (
              <span
                key={method}
                className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700"
              >
                {method}
              </span>
            ))}
          </div>
        </PolicyCard>

        {/* Cancellation Policy */}
        <PolicyCard
          icon={Warning}
          title="Cancellation Policy"
          className="sm:col-span-2"
        >
          <p className="text-sm text-gray-600">{policies.cancellation}</p>
        </PolicyCard>

        {/* House Rules */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 sm:col-span-2">
          <h3 className="font-semibold text-gray-900">House Rules</h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {policies.houseRules.map((rule, index) => {
              const isNegative = isNegativeRule(rule);

              return (
                <li
                  key={index}
                  className="flex items-center gap-2 text-sm text-gray-600"
                >
                  {isNegative ? (
                    <X
                      className="size-4 shrink-0 text-red-500"
                      weight="bold"
                      aria-hidden="true"
                    />
                  ) : (
                    <Check
                      className="size-4 shrink-0 text-[#1e5631]"
                      weight="bold"
                      aria-hidden="true"
                    />
                  )}
                  {rule}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
