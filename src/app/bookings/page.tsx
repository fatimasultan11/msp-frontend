"use client";

import Link from "next/link";
import { CalendarBlank, Users, ArrowRight } from "@phosphor-icons/react";
import { useEffect, useMemo, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { StatusBadge } from "@/components/pilgrim/ui/StatusBadge";
import { PortalCard } from "@/components/pilgrim/ui/PortalCard";
import { EmptyState, ErrorState, LoadingState } from "@/components/pilgrim/ui/PageStates";
import { Button } from "@/components/ui/button";
import { cancelBookingByReference, getPilgrimBookings, retryPermitByReference } from "@/lib/mock-services";
import type { BookingItem } from "@/types/booking";

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatPrice(value: number) {
  return `SAR ${value.toLocaleString()}`;
}

export default function BookingsPage() {
  const [simulatedState, setSimulatedState] = useState<"default" | "loading" | "empty" | "error">("default");
  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [cancellingRef, setCancellingRef] = useState<string | null>(null);
  const [permitRetryRef, setPermitRetryRef] = useState<string | null>(null);

  useEffect(() => {
    async function loadBookings() {
      setError(null);
      setIsLoading(true);
      try {
        const data = await getPilgrimBookings();
        setBookings(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load bookings");
      } finally {
        setIsLoading(false);
      }
    }
    void loadBookings();
  }, []);

  const activeBookings = useMemo(
    () => bookings.filter((booking) => booking.status !== "completed" && booking.status !== "cancelled"),
    [bookings]
  );

  async function onCancel(reference: string) {
    setError(null);
    setMessage(null);
    setCancellingRef(reference);
    try {
      const updated = await cancelBookingByReference(reference);
      if (updated) {
        setBookings((prev) => prev.map((item) => (item.reference === reference ? updated : item)));
      }
      setMessage(`Booking ${reference} cancelled in mock mode.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to cancel booking");
    } finally {
      setCancellingRef(null);
    }
  }

  async function onRetryPermit(reference: string) {
    setError(null);
    setMessage(null);
    setPermitRetryRef(reference);
    try {
      const updated = await retryPermitByReference(reference);
      if (updated) {
        setBookings((prev) => prev.map((item) => (item.reference === reference ? updated : item)));
        setMessage(`Permit recheck finished for ${reference}.`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to retry permit");
    } finally {
      setPermitRetryRef(null);
    }
  }

  return (
    <PageScaffold
      title="My Bookings"
      description="Track booking states, review timelines, and continue to checkout for new reservations."
    >
      <div className="space-y-4">
        {message ? (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
            {message}
          </div>
        ) : null}
        {error ? <ErrorState message={error} onRetry={() => setError(null)} /> : null}
        <div className="flex flex-wrap items-center gap-2">
          {(["default", "loading", "empty", "error"] as const).map((state) => (
            <Button
              key={state}
              type="button"
              size="sm"
              variant={simulatedState === state ? "default" : "outline"}
              className="rounded-md"
              onClick={() => setSimulatedState(state)}
            >
              {state}
            </Button>
          ))}
        </div>

        <PortalCard
          title="Start a New Booking"
          description="Proceed through traveler details, add-ons, payment, and confirmation."
          action={
            <Button
              asChild
              className="rounded-lg bg-[#1e5631] px-4 text-white hover:bg-[#1e5631]/90"
            >
              <Link href="/bookings/checkout">Start Checkout</Link>
            </Button>
          }
        >
          <p className="text-sm text-gray-600">
            This checkout flow follows the full Module 6 booking lifecycle and is ready for backend integration.
          </p>
        </PortalCard>

        <PortalCard title="Bookings" description="Upcoming and historical booking records.">
          <div className="mb-3 grid gap-2 sm:grid-cols-3">
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-2 text-xs">
              <p className="text-gray-500">Permit SLA</p>
              <p className="font-medium text-gray-900">Target within 15 min</p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-2 text-xs">
              <p className="text-gray-500">Payment Retry Window</p>
              <p className="font-medium text-gray-900">20 min before expiry</p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-2 text-xs">
              <p className="text-gray-500">Auto Recovery</p>
              <p className="font-medium text-gray-900">Voucher on failed issuance</p>
            </div>
          </div>
          {simulatedState === "loading" || isLoading ? <LoadingState rows={3} /> : null}

          {simulatedState === "error" ? (
            <ErrorState message="Unable to load bookings from mock store. Please retry preview." />
          ) : null}

          {simulatedState === "empty" ? (
            <EmptyState
              title="No active bookings"
              message="When you complete your first reservation, it will appear here."
            />
          ) : null}

          {simulatedState === "default" && !isLoading ? (
            <div className="space-y-3">
              {activeBookings.map((booking) => (
              <article
                key={booking.id}
                className="rounded-xl border border-gray-200 p-4 transition-colors hover:border-gray-300"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-gray-500">{booking.reference}</p>
                    <h3 className="text-base font-semibold tracking-tight text-gray-900">{booking.hotelName}</h3>
                    <p className="text-sm text-gray-600">{booking.city}</p>
                  </div>
                  <StatusBadge status={booking.status} />
                </div>

                <div className="mt-3 grid gap-2 text-sm text-gray-600 sm:grid-cols-3">
                  <p className="inline-flex items-center gap-1.5">
                    <CalendarBlank className="size-4" aria-hidden="true" />
                    {formatDate(booking.checkin)} - {formatDate(booking.checkout)}
                  </p>
                  <p className="inline-flex items-center gap-1.5">
                    <Users className="size-4" aria-hidden="true" />
                    {booking.guests} guests, {booking.rooms} room
                    {booking.rooms > 1 ? "s" : ""}
                  </p>
                  <p className="font-semibold text-gray-900">{formatPrice(booking.totalAmount)}</p>
                </div>

                <div className="mt-3">
                  <div className="flex items-center gap-3">
                    <Button variant="ghost" asChild className="h-8 rounded-md px-0 text-[#1e5631]">
                      <Link href={`/bookings/confirmation/${booking.reference}`}>
                        View Timeline
                        <ArrowRight className="ml-1 size-4" />
                      </Link>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 rounded-md"
                      onClick={() => void onCancel(booking.reference)}
                      disabled={booking.status === "cancelled" || cancellingRef === booking.reference}
                    >
                      {cancellingRef === booking.reference ? "Cancelling..." : "Cancel"}
                    </Button>
                    {booking.status === "pending_permit" ? (
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 rounded-md"
                        onClick={() => void onRetryPermit(booking.reference)}
                        disabled={permitRetryRef === booking.reference}
                      >
                        {permitRetryRef === booking.reference ? "Rechecking..." : "Retry Permit"}
                      </Button>
                    ) : null}
                  </div>
                </div>
              </article>
              ))}
            </div>
          ) : null}
        </PortalCard>
      </div>
    </PageScaffold>
  );
}
