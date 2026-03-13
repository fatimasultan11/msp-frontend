export interface DeveloperApiDoc {
  id: string;
  title: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  path: string;
  summary: string;
}

export interface ApiKeyRecord {
  id: string;
  name: string;
  prefix: string;
  scope: string;
  createdAt: string;
  lastUsed: string;
  status: "active" | "rotating" | "revoked";
}

export interface WebhookEndpoint {
  id: string;
  event: string;
  targetUrl: string;
  secretHint: string;
  status: "active" | "paused";
}

export interface WebhookDeliveryLog {
  id: string;
  event: string;
  endpoint: string;
  responseCode: number;
  deliveredAt: string;
  latencyMs: number;
  status: "success" | "retrying" | "failed";
}

export interface WhiteLabelTheme {
  brandName: string;
  primaryColor: string;
  accentColor: string;
  logoUrl: string;
  domain: string;
  locale: string;
}
