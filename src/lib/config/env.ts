/**
 * Client-side env config. Use these instead of process.env directly
 * so we can easily switch from mock to real API.
 */
export const env = {
  useMockData: process.env.NEXT_PUBLIC_USE_MOCK_DATA === "true",
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? "",
} as const;

export const isMock = () => env.useMockData;
