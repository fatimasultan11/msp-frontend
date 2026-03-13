import { env } from "@/lib/config/env";
import { apiClient } from "@/lib/api/axios";

export interface BookingDraftPayload {
  travelerName: string;
  travelerEmail: string;
  passportNumber: string;
  addons: string[];
}

export interface BookingDraftResponse {
  draftId: string;
  complianceChecks: {
    visa: "passed" | "pending" | "failed";
    permit: "passed" | "pending" | "failed";
    health: "passed" | "pending" | "failed";
  };
}

export interface ConfirmBookingPayload {
  draftId: string;
  paymentIntentId: string;
}

export interface ConfirmBookingResponse {
  bookingReference: string;
  status: "pending_permit" | "confirmed";
}

async function createDraftMock(payload: BookingDraftPayload): Promise<BookingDraftResponse> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return {
    draftId: `draft-${Date.now()}`,
    complianceChecks: {
      visa: payload.passportNumber ? "passed" : "pending",
      permit: "pending",
      health: "passed",
    },
  };
}

async function confirmBookingMock(): Promise<ConfirmBookingResponse> {
  await new Promise((resolve) => setTimeout(resolve, 700));
  return {
    bookingReference: `MS-${Math.floor(100000 + Math.random() * 900000)}`,
    status: "pending_permit",
  };
}

export const bookingApi = {
  createDraft: async (payload: BookingDraftPayload): Promise<BookingDraftResponse> => {
    if (env.useMockData) return createDraftMock(payload);
    const { data } = await apiClient.post<BookingDraftResponse>("/bookings/drafts", payload);
    return data;
  },
  confirmBooking: async (payload: ConfirmBookingPayload): Promise<ConfirmBookingResponse> => {
    if (env.useMockData) return confirmBookingMock();
    const { data } = await apiClient.post<ConfirmBookingResponse>("/bookings/confirm", payload);
    return data;
  },
};
