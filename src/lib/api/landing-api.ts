import { env } from "@/lib/config/env";
import type { Destination, Promotion, Review } from "@/types";
import { mockDestinations, mockPromotions, mockReviews } from "@/data/mock";

export async function getDestinations(): Promise<Destination[]> {
  if (!env.useMockData) {
    const { apiClient } = await import("./axios");
    const { data } = await apiClient.get<Destination[]>("/landing/destinations");
    return data;
  }
  return Promise.resolve(mockDestinations);
}

export async function getPromotions(): Promise<Promotion[]> {
  if (!env.useMockData) {
    const { apiClient } = await import("./axios");
    const { data } = await apiClient.get<Promotion[]>("/landing/promotions");
    return data;
  }
  return Promise.resolve(mockPromotions);
}

export async function getReviews(): Promise<Review[]> {
  if (!env.useMockData) {
    const { apiClient } = await import("./axios");
    const { data } = await apiClient.get<Review[]>("/landing/reviews");
    return data;
  }
  return Promise.resolve(mockReviews);
}
