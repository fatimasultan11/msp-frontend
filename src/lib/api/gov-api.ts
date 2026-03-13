import { env } from "@/lib/config/env";
import { apiClient } from "@/lib/api/axios";
import { GOV_INTEGRATION_SERVICES, GOV_RETRY_QUEUE } from "@/data/mock/platformOps";
import type { GovIntegrationService, GovRetryJob } from "@/types/platformOps";

export interface GovHealthResponse {
  services: GovIntegrationService[];
  retryQueue: GovRetryJob[];
}

export const govApi = {
  getIntegrationHealth: async (): Promise<GovHealthResponse> => {
    if (env.useMockData) {
      await new Promise((resolve) => setTimeout(resolve, 400));
      return {
        services: GOV_INTEGRATION_SERVICES,
        retryQueue: GOV_RETRY_QUEUE,
      };
    }
    const { data } = await apiClient.get<GovHealthResponse>("/gov/integrations/health");
    return data;
  },
  runHealthCheck: async (): Promise<{ accepted: boolean; queuedAt: string }> => {
    if (env.useMockData) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      return { accepted: true, queuedAt: new Date().toISOString() };
    }
    const { data } = await apiClient.post<{ accepted: boolean; queuedAt: string }>(
      "/gov/integrations/health-check"
    );
    return data;
  },
  retryFailedSync: async (): Promise<{ accepted: boolean; queuedAt: string }> => {
    if (env.useMockData) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      return { accepted: true, queuedAt: new Date().toISOString() };
    }
    const { data } = await apiClient.post<{ accepted: boolean; queuedAt: string }>(
      "/gov/integrations/retry-failed"
    );
    return data;
  },
};
