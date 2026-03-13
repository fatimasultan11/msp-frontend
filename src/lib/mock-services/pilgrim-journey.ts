import { DASHBOARD_ALERTS, MOCK_BOOKINGS } from "@/data/mock/pilgrimPortal";
import type { BookingItem } from "@/types/booking";

export interface DashboardAlert {
  id: string;
  level: "warning" | "info";
  title: string;
  message: string;
}

let bookingStore: BookingItem[] = [...MOCK_BOOKINGS];
let alertStore: DashboardAlert[] = [...DASHBOARD_ALERTS];

export async function getPilgrimBookings(): Promise<BookingItem[]> {
  await new Promise((resolve) => setTimeout(resolve, 260));
  return bookingStore;
}

export async function getBookingByReference(reference: string): Promise<BookingItem | null> {
  await new Promise((resolve) => setTimeout(resolve, 220));
  return bookingStore.find((booking) => booking.reference === reference) ?? null;
}

export async function getDashboardAlerts(): Promise<DashboardAlert[]> {
  await new Promise((resolve) => setTimeout(resolve, 260));
  return alertStore;
}

export async function syncPendingPermits(): Promise<{ updatedCount: number }> {
  await new Promise((resolve) => setTimeout(resolve, 650));
  let updatedCount = 0;
  bookingStore = bookingStore.map((booking) => {
    if (booking.status !== "pending_permit") return booking;
    updatedCount += 1;
    return {
      ...booking,
      status: "confirmed",
      timeline: booking.timeline.map((item) =>
        item.label === "Permit approved"
          ? { ...item, time: "Synced just now", done: true }
          : item
      ),
    };
  });
  if (updatedCount > 0) {
    alertStore = [
      {
        id: `a-${Date.now()}`,
        level: "info",
        title: "Permit sync completed",
        message: `${updatedCount} booking permit(s) moved to confirmed.`,
      },
      ...alertStore,
    ];
  }
  return { updatedCount };
}

export async function cancelBookingByReference(reference: string): Promise<BookingItem | null> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  bookingStore = bookingStore.map((booking) =>
    booking.reference === reference ? { ...booking, status: "cancelled" } : booking
  );
  return bookingStore.find((booking) => booking.reference === reference) ?? null;
}

export async function retryPermitByReference(reference: string): Promise<BookingItem | null> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  bookingStore = bookingStore.map((booking) => {
    if (booking.reference !== reference || booking.status !== "pending_permit") return booking;
    return {
      ...booking,
      status: "confirmed",
      timeline: booking.timeline.map((item) =>
        item.label.toLowerCase().includes("permit") ? { ...item, done: true, time: "Revalidated just now" } : item
      ),
    };
  });
  return bookingStore.find((booking) => booking.reference === reference) ?? null;
}
