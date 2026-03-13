"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { PortalCard } from "@/components/pilgrim/ui/PortalCard";
import { StatusBadge } from "@/components/pilgrim/ui/StatusBadge";
import { ErrorState, LoadingState } from "@/components/pilgrim/ui/PageStates";
import { Button } from "@/components/ui/button";
import { getBookingByReference, retryPermitByReference } from "@/lib/mock-services";
import type { BookingItem } from "@/types/booking";

interface BookingConfirmationPageProps {
  params: { reference: string };
}

const ORCHESTRATION_CHECKS = [
  { key: "payment_capture", label: "Payment capture", target: "captured" },
  { key: "permit_issue", label: "Permit issuance", target: "issued" },
  { key: "supplier_push", label: "Supplier sync", target: "synced" },
  { key: "voucher_dispatch", label: "Voucher dispatch", target: "dispatched" },
] as const;

export default function BookingConfirmationPage({ params }: BookingConfirmationPageProps) {
  const reference = params.reference;
  const [booking, setBooking] = useState<BookingItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRetrying, setIsRetrying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadBooking() {
      setError(null);
      setIsLoading(true);
      try {
        setBooking(await getBookingByReference(reference));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load booking timeline");
      } finally {
        setIsLoading(false);
      }
    }
    void loadBooking();
  }, [reference]);

  async function onRetryPermit() {
    setError(null);
    setIsRetrying(true);
    try {
      const updated = await retryPermitByReference(reference);
      if (updated) setBooking(updated);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Permit retry failed");
    } finally {
      setIsRetrying(false);
    }
  }

  const orchestrationState = useMemo(
    () =>
      ORCHESTRATION_CHECKS.map((item) => ({
        ...item,
        state:
          item.key === "permit_issue"
            ? booking?.status === "pending_permit"
              ? "pending"
              : "issued"
            : "done",
      })),
    [booking?.status]
  );

  return (
    <PageScaffold
      title={`Booking Confirmation - ${reference}`}
      description="Your booking lifecycle timeline and orchestration progress are available below."
    >
      <div className="space-y-4">
        {error ? <ErrorState message={error} onRetry={() => setError(null)} /> : null}
        {isLoading ? <LoadingState rows={2} /> : null}
        {!isLoading && booking ? (
          <>
            <PortalCard
              title="Booking Lifecycle Active"
              description="Confirmation, permit checks, supplier sync, and voucher dispatch tracking."
            >
              <div className="flex items-center gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3">
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-emerald-700 text-xs text-white">
                  ✓
                </span>
                <p className="text-sm text-emerald-800">
                  Reference <strong>{reference}</strong> is active in your account.
                </p>
              </div>
            </PortalCard>

            <PortalCard title={booking.hotelName} description={`${booking.city} • ${booking.reference}`}>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <StatusBadge status={booking.status} />
                {booking.status === "pending_permit" ? (
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-8 rounded-md"
                    onClick={() => void onRetryPermit()}
                    disabled={isRetrying}
                  >
                    {isRetrying ? "Rechecking..." : "Retry Permit Issuance"}
                  </Button>
                ) : null}
              </div>
              <ol className="space-y-2">
                {booking.timeline.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center justify-between rounded-lg border border-gray-200 px-3 py-2 text-sm"
                  >
                    <span className={item.done ? "text-gray-900" : "text-gray-500"}>{item.label}</span>
                    <span className="text-xs text-gray-500">{item.time}</span>
                  </li>
                ))}
              </ol>
            </PortalCard>

            <PortalCard
              title="Orchestration State Matrix"
              description="Mock contract checkpoints for payment, permit, supplier sync, and vouchers."
            >
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="min-w-full text-left text-xs">
                  <thead className="bg-gray-50 text-gray-500">
                    <tr>
                      <th className="px-3 py-2">Checkpoint</th>
                      <th className="px-3 py-2">Target</th>
                      <th className="px-3 py-2">Current</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orchestrationState.map((check) => (
                      <tr key={check.key} className="border-t border-gray-100">
                        <td className="px-3 py-2 font-medium text-gray-900">{check.label}</td>
                        <td className="px-3 py-2 text-gray-700">{check.target}</td>
                        <td className="px-3 py-2 text-gray-700 capitalize">{check.state}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </PortalCard>
          </>
        ) : null}

        <Button asChild variant="outline" className="rounded-lg">
          <Link href="/bookings">
            <span className="mr-1">←</span>
            Back to Bookings
          </Link>
        </Button>
      </div>
    </PageScaffold>
  );
}
