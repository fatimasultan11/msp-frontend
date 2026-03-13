import type {
  ApiKeyRecord,
  DeveloperApiDoc,
  WebhookDeliveryLog,
  WebhookEndpoint,
  WhiteLabelTheme,
} from "@/types/integrations";

export const DEVELOPER_DOCS: DeveloperApiDoc[] = [
  {
    id: "doc-1",
    title: "Search Availability",
    method: "GET",
    path: "/v1/search",
    summary: "Query hotels, flights, and transport inventory with filters.",
  },
  {
    id: "doc-2",
    title: "Create Booking",
    method: "POST",
    path: "/v1/bookings",
    summary: "Create a provisional booking and reserve inventory.",
  },
  {
    id: "doc-3",
    title: "Issue Payment Link",
    method: "POST",
    path: "/v1/payments/links",
    summary: "Generate hosted payment links for outstanding balances.",
  },
  {
    id: "doc-4",
    title: "Retrieve Booking",
    method: "GET",
    path: "/v1/bookings/{reference}",
    summary: "Fetch booking status, itinerary, and settlement metadata.",
  },
];

export const API_KEYS: ApiKeyRecord[] = [
  {
    id: "key-1",
    name: "Production Server Key",
    prefix: "msp_live_7a9",
    scope: "bookings:write,search:read,payments:write",
    createdAt: "2026-02-03",
    lastUsed: "2026-03-13 09:18",
    status: "active",
  },
  {
    id: "key-2",
    name: "Staging Integration Key",
    prefix: "msp_test_a31",
    scope: "bookings:write,search:read",
    createdAt: "2026-01-18",
    lastUsed: "2026-03-12 22:10",
    status: "rotating",
  },
  {
    id: "key-3",
    name: "Legacy Portal Key",
    prefix: "msp_live_19d",
    scope: "search:read",
    createdAt: "2025-12-05",
    lastUsed: "2026-02-27 14:06",
    status: "revoked",
  },
];

export const WEBHOOK_ENDPOINTS: WebhookEndpoint[] = [
  {
    id: "wh-1",
    event: "booking.confirmed",
    targetUrl: "https://partner.example/webhooks/booking-confirmed",
    secretHint: "whsec_***4f91",
    status: "active",
  },
  {
    id: "wh-2",
    event: "payment.failed",
    targetUrl: "https://partner.example/webhooks/payment-failed",
    secretHint: "whsec_***8c02",
    status: "active",
  },
  {
    id: "wh-3",
    event: "document.expiring",
    targetUrl: "https://partner.example/webhooks/document-expiring",
    secretHint: "whsec_***6d31",
    status: "paused",
  },
];

export const WEBHOOK_DELIVERIES: WebhookDeliveryLog[] = [
  {
    id: "dlv-1",
    event: "booking.confirmed",
    endpoint: "booking-confirmed",
    responseCode: 200,
    deliveredAt: "2026-03-13 08:21",
    latencyMs: 142,
    status: "success",
  },
  {
    id: "dlv-2",
    event: "payment.failed",
    endpoint: "payment-failed",
    responseCode: 500,
    deliveredAt: "2026-03-13 08:16",
    latencyMs: 823,
    status: "retrying",
  },
  {
    id: "dlv-3",
    event: "document.expiring",
    endpoint: "document-expiring",
    responseCode: 410,
    deliveredAt: "2026-03-13 07:58",
    latencyMs: 310,
    status: "failed",
  },
];

export const WHITE_LABEL_THEME: WhiteLabelTheme = {
  brandName: "Noor Pilgrim Portal",
  primaryColor: "#1E5631",
  accentColor: "#C9A86C",
  logoUrl: "https://cdn.example.com/brands/noor/logo.svg",
  domain: "book.noorpilgrim.com",
  locale: "en-SA",
};
