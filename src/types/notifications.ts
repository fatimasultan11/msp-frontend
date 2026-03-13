export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  channel: "email" | "sms" | "push" | "whatsapp";
  audience: "pilgrim" | "host" | "agent" | "supplier";
  status: "queued" | "sent" | "failed";
  sentAt: string;
}

export interface NotificationTemplate {
  id: string;
  name: string;
  event: string;
  channel: "email" | "sms" | "push" | "whatsapp";
  language: string;
  status: "active" | "draft" | "archived";
}

export interface ChannelPreference {
  id: string;
  audience: "pilgrim" | "host" | "agent" | "supplier";
  email: boolean;
  sms: boolean;
  push: boolean;
  whatsapp: boolean;
  quietHours: string;
}

export interface DeliveryLog {
  id: string;
  event: string;
  channel: "email" | "sms" | "push" | "whatsapp";
  recipient: string;
  statusCode: number;
  latencyMs: number;
  timestamp: string;
  result: "delivered" | "retrying" | "failed";
}
