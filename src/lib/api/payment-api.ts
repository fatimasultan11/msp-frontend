import { env } from "@/lib/config/env";
import { apiClient } from "@/lib/api/axios";

export interface PaymentIntentPayload {
  amount: number;
  currency: "SAR" | "USD" | "EUR" | "GBP";
  method: "card" | "mada" | "apple_pay" | "google_pay" | "bank_transfer" | "bnpl";
}

export interface PaymentIntentResponse {
  paymentIntentId: string;
  status: "requires_confirmation" | "requires_action" | "succeeded";
  clientSecret?: string;
}

async function createIntentMock(payload: PaymentIntentPayload): Promise<PaymentIntentResponse> {
  await new Promise((resolve) => setTimeout(resolve, 450));
  return {
    paymentIntentId: `pi-${Date.now()}`,
    status: payload.method === "card" || payload.method === "mada" ? "requires_confirmation" : "succeeded",
    clientSecret:
      payload.method === "card" || payload.method === "mada" ? `secret-${Date.now()}` : undefined,
  };
}

export const paymentApi = {
  createIntent: async (payload: PaymentIntentPayload): Promise<PaymentIntentResponse> => {
    if (env.useMockData) return createIntentMock(payload);
    const { data } = await apiClient.post<PaymentIntentResponse>("/payments/intents", payload);
    return data;
  },
};
