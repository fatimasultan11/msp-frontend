import type {
  ChannelPreference,
  DeliveryLog,
  NotificationItem,
  NotificationTemplate,
} from "@/types/notifications";

export const NOTIFICATION_CENTER_ITEMS: NotificationItem[] = [
  {
    id: "n1",
    title: "Booking Confirmed",
    message: "Your booking MS-782341 has been confirmed.",
    channel: "email",
    audience: "pilgrim",
    status: "sent",
    sentAt: "2026-03-13 09:10",
  },
  {
    id: "n2",
    title: "Payment Failed Reminder",
    message: "Payment attempt failed. Please retry within 24h.",
    channel: "sms",
    audience: "agent",
    status: "queued",
    sentAt: "2026-03-13 09:18",
  },
  {
    id: "n3",
    title: "Document Expiry Alert",
    message: "Passport document expires in 30 days.",
    channel: "whatsapp",
    audience: "host",
    status: "failed",
    sentAt: "2026-03-13 08:55",
  },
];

export const NOTIFICATION_TEMPLATES: NotificationTemplate[] = [
  {
    id: "t1",
    name: "Booking Confirmation - EN",
    event: "booking.confirmed",
    channel: "email",
    language: "en",
    status: "active",
  },
  {
    id: "t2",
    name: "Payment Failed - AR",
    event: "payment.failed",
    channel: "sms",
    language: "ar",
    status: "active",
  },
  {
    id: "t3",
    name: "Permit Approved Push",
    event: "permit.approved",
    channel: "push",
    language: "en",
    status: "draft",
  },
];

export const CHANNEL_PREFERENCES: ChannelPreference[] = [
  {
    id: "p1",
    audience: "pilgrim",
    email: true,
    sms: true,
    push: true,
    whatsapp: false,
    quietHours: "22:00 - 06:00",
  },
  {
    id: "p2",
    audience: "host",
    email: true,
    sms: true,
    push: false,
    whatsapp: true,
    quietHours: "23:00 - 07:00",
  },
  {
    id: "p3",
    audience: "agent",
    email: true,
    sms: false,
    push: true,
    whatsapp: true,
    quietHours: "00:00 - 06:00",
  },
];

export const NOTIFICATION_DELIVERY_LOGS: DeliveryLog[] = [
  {
    id: "d1",
    event: "booking.confirmed",
    channel: "email",
    recipient: "omar@example.com",
    statusCode: 202,
    latencyMs: 210,
    timestamp: "2026-03-13 09:10",
    result: "delivered",
  },
  {
    id: "d2",
    event: "payment.failed",
    channel: "sms",
    recipient: "+966500112233",
    statusCode: 504,
    latencyMs: 980,
    timestamp: "2026-03-13 09:18",
    result: "retrying",
  },
  {
    id: "d3",
    event: "document.expiring",
    channel: "whatsapp",
    recipient: "+966577700111",
    statusCode: 400,
    latencyMs: 430,
    timestamp: "2026-03-13 08:55",
    result: "failed",
  },
];
