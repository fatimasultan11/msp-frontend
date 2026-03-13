"use client";

import Link from "next/link";
import { BellSimple, ShieldCheck, SuitcaseRolling } from "@phosphor-icons/react";
import { useEffect, useMemo, useState } from "react";
import { PageScaffold } from "@/components/layout/PageScaffold";
import { PortalCard } from "@/components/pilgrim/ui/PortalCard";
import { EmptyState, ErrorState, LoadingState } from "@/components/pilgrim/ui/PageStates";
import { StatusBadge } from "@/components/pilgrim/ui/StatusBadge";
import { Button } from "@/components/ui/button";
import {
  getDashboardAlerts,
  getPilgrimBookings,
  syncPendingPermits,
  type DashboardAlert,
} from "@/lib/mock-services";
import type { BookingItem } from "@/types/booking";

const statusOrder = ["pending_payment", "pending_permit", "confirmed", "completed"] as const;

export default function DashboardPage() {
  const [simulatedState, setSimulatedState] = useState<"default" | "loading" | "empty" | "error">("default");
  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [alerts, setAlerts] = useState<DashboardAlert[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      setError(null);
      setIsLoading(true);
      try {
        const [bookingsData, alertsData] = await Promise.all([
          getPilgrimBookings(),
          getDashboardAlerts(),
        ]);
        setBookings(bookingsData);
        setAlerts(alertsData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load dashboard data");
      } finally {
        setIsLoading(false);
      }
    }
    void loadData();
  }, []);

  const statusCount = useMemo(
    () =>
      statusOrder.map((status) => ({
        status,
        count: bookings.filter((booking) => booking.status === status).length,
      })),
    [bookings]
  );

  const nextBooking = useMemo(
    () => bookings.find((booking) => ["confirmed", "pending_permit"].includes(booking.status)),
    [bookings]
  );

  async function handlePermitSync() {
    setError(null);
    setMessage(null);
    setIsSyncing(true);
    try {
      const result = await syncPendingPermits();
      const updatedBookings = await getPilgrimBookings();
      const updatedAlerts = await getDashboardAlerts();
      setBookings(updatedBookings);
      setAlerts(updatedAlerts);
      setMessage(
        result.updatedCount > 0
          ? `${result.updatedCount} permit(s) synced successfully.`
          : "No pending permits found to sync."
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Permit sync failed");
    } finally {
      setIsSyncing(false);
    }
  }

  return (
    <PageScaffold
      title="Pilgrim Dashboard"
      description="Track booking state, permit progress, and critical updates in one place."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {message ? (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800 lg:col-span-3">
            {message}
          </div>
        ) : null}
        {error ? (
          <div className="lg:col-span-3">
            <ErrorState message={error} onRetry={() => setError(null)} />
          </div>
        ) : null}
        <div className="flex flex-wrap items-center gap-2 lg:col-span-3">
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

        <PortalCard title="Booking States" className="lg:col-span-2">
          <div className="grid gap-3 sm:grid-cols-2">
            {statusCount.map((item) => (
              <article key={item.status} className="rounded-lg border border-gray-200 p-3">
                <p className="text-2xl font-semibold text-gray-900">{item.count}</p>
                <div className="mt-1">
                  <StatusBadge status={item.status} />
                </div>
              </article>
            ))}
          </div>
        </PortalCard>

        <PortalCard
          title="Permit Status"
          description="Government integration status"
          action={
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-5 text-[#1e5631]" aria-hidden="true" />
              <Button
                size="sm"
                variant="outline"
                className="h-8 rounded-md"
                onClick={() => void handlePermitSync()}
                disabled={isSyncing}
              >
                {isSyncing ? "Syncing..." : "Run Sync"}
              </Button>
            </div>
          }
        >
          <p className="text-sm text-gray-600">
            {bookings.some((booking) => booking.status === "pending_permit")
              ? "1 permit is pending issuance."
              : "All permit requests are issued."}
          </p>
        </PortalCard>

        <PortalCard
          title="Upcoming Trip"
          className="lg:col-span-2"
          action={<SuitcaseRolling className="size-5 text-[#1e5631]" aria-hidden="true" />}
        >
          {nextBooking ? (
            <div className="space-y-2 text-sm">
              <p className="font-medium text-gray-900">{nextBooking.hotelName}</p>
              <p className="text-gray-600">
                {nextBooking.checkin} - {nextBooking.checkout}
              </p>
              <StatusBadge status={nextBooking.status} />
            </div>
          ) : (
            <p className="text-sm text-gray-600">No upcoming bookings found.</p>
          )}
          <div className="mt-3">
            <Button asChild variant="outline" className="rounded-lg">
              <Link href="/bookings">View Bookings</Link>
            </Button>
          </div>
        </PortalCard>

        <PortalCard
          title="Alerts"
          description="Actionable notifications"
          action={<BellSimple className="size-5 text-[#1e5631]" aria-hidden="true" />}
        >
          {simulatedState === "loading" || isLoading ? <LoadingState rows={2} /> : null}
          {simulatedState === "error" ? (
            <ErrorState message="Dashboard alerts are unavailable in preview mode." />
          ) : null}
          {simulatedState === "empty" ? (
            <EmptyState
              title="No new alerts"
              message="You're all caught up. Critical updates will appear here."
            />
          ) : null}
          {simulatedState === "default" && !isLoading ? (
            <ul className="space-y-2">
              {alerts.map((alert) => (
                <li key={alert.id} className="rounded-lg border border-gray-200 p-3 text-sm">
                  <p className="font-medium text-gray-900">{alert.title}</p>
                  <p className="text-gray-600">{alert.message}</p>
                </li>
              ))}
            </ul>
          ) : null}
        </PortalCard>
      </div>
    </PageScaffold>
  );
}
