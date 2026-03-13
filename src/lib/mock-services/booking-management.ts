import { BOOKING_CHANGE_REQUESTS, WAITLIST_ENTRIES } from "@/data/mock/workflows";
import type { BookingChangeRequest, WaitlistEntry } from "@/types/workflows";

let changeRequestsStore: BookingChangeRequest[] = [...BOOKING_CHANGE_REQUESTS];
let waitlistStore: WaitlistEntry[] = [...WAITLIST_ENTRIES];

export async function getBookingChangeRequests(): Promise<BookingChangeRequest[]> {
  await new Promise((resolve) => setTimeout(resolve, 250));
  return changeRequestsStore;
}

export async function submitBookingDateChange(input: {
  checkin: string;
  checkout: string;
  reason: string;
}): Promise<BookingChangeRequest> {
  await new Promise((resolve) => setTimeout(resolve, 650));
  const created: BookingChangeRequest = {
    id: `chg-${Date.now()}`,
    bookingReference: "MS-784513",
    oldDates: "2026-02-05 - 2026-02-10",
    newDates: `${input.checkin} - ${input.checkout}`,
    fareDifference: Math.max(120, Math.floor(Math.random() * 550)),
    permitSync: input.reason.trim() ? "pending" : "failed",
  };
  changeRequestsStore = [created, ...changeRequestsStore];
  return created;
}

export async function requestCancellation(): Promise<{ refundEta: string }> {
  await new Promise((resolve) => setTimeout(resolve, 550));
  return { refundEta: "3-5 business days" };
}

export async function updateWaitlistEntry(
  id: string,
  action: "accept" | "leave"
): Promise<WaitlistEntry | null> {
  await new Promise((resolve) => setTimeout(resolve, 420));
  waitlistStore = waitlistStore.map((entry) => {
    if (entry.id !== id) return entry;
    if (action === "accept") return { ...entry, status: "expired", offerExpiresAt: undefined };
    return { ...entry, status: "expired", offerExpiresAt: undefined };
  });
  return waitlistStore.find((entry) => entry.id === id) ?? null;
}

export async function getWaitlistEntries(): Promise<WaitlistEntry[]> {
  await new Promise((resolve) => setTimeout(resolve, 250));
  return waitlistStore;
}
