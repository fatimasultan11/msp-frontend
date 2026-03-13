import type {
  BookingItem,
  CheckoutAddon,
  CheckoutPriceLine,
} from "@/types/booking";
import type { PilgrimProfile, NotificationPreference } from "@/types/profile";
import type { WalletDocument } from "@/types/wallet";

export const MOCK_BOOKINGS: BookingItem[] = [
  {
    id: "b1",
    reference: "MS-784512",
    hotelName: "InterContinental Riyadh by IHG",
    city: "Riyadh",
    checkin: "2026-01-29",
    checkout: "2026-01-30",
    guests: 2,
    rooms: 1,
    totalAmount: 4215,
    status: "confirmed",
    timeline: [
      { label: "Booking created", time: "Jan 12, 2026 10:30", done: true },
      { label: "Payment successful", time: "Jan 12, 2026 10:32", done: true },
      { label: "Permit request sent", time: "Jan 12, 2026 10:33", done: true },
      { label: "Permit approved", time: "Jan 12, 2026 11:05", done: true },
    ],
  },
  {
    id: "b2",
    reference: "MS-784513",
    hotelName: "Madinah Hilton",
    city: "Madinah",
    checkin: "2026-02-05",
    checkout: "2026-02-10",
    guests: 3,
    rooms: 1,
    totalAmount: 6890,
    status: "pending_permit",
    timeline: [
      { label: "Booking created", time: "Jan 15, 2026 14:20", done: true },
      { label: "Payment successful", time: "Jan 15, 2026 14:23", done: true },
      { label: "Permit request sent", time: "Jan 15, 2026 14:24", done: true },
      { label: "Permit approved", time: "Awaiting confirmation", done: false },
    ],
  },
  {
    id: "b3",
    reference: "MS-784511",
    hotelName: "Swissotel Makkah",
    city: "Makkah",
    checkin: "2025-12-20",
    checkout: "2025-12-24",
    guests: 2,
    rooms: 1,
    totalAmount: 5100,
    status: "completed",
    timeline: [
      { label: "Booking created", time: "Dec 10, 2025 09:00", done: true },
      { label: "Payment successful", time: "Dec 10, 2025 09:03", done: true },
      { label: "Checked in", time: "Dec 20, 2025 15:20", done: true },
      { label: "Checked out", time: "Dec 24, 2025 11:00", done: true },
    ],
  },
  {
    id: "b4",
    reference: "MS-784514",
    hotelName: "Anjum Hotel Makkah",
    city: "Makkah",
    checkin: "2026-03-02",
    checkout: "2026-03-06",
    guests: 2,
    rooms: 1,
    totalAmount: 4200,
    status: "pending_approval",
    timeline: [
      { label: "Booking request created", time: "Jan 20, 2026 12:03", done: true },
      { label: "Host approval pending", time: "Awaiting host decision", done: false },
    ],
  },
  {
    id: "b5",
    reference: "MS-784515",
    hotelName: "Swissotel Makkah",
    city: "Makkah",
    checkin: "2026-02-10",
    checkout: "2026-02-14",
    guests: 2,
    rooms: 1,
    totalAmount: 3900,
    status: "failed",
    timeline: [
      { label: "Booking created", time: "Jan 18, 2026 09:10", done: true },
      { label: "Payment successful", time: "Jan 18, 2026 09:12", done: true },
      { label: "Permit request sent", time: "Jan 18, 2026 09:13", done: true },
      { label: "Permit issuance failed", time: "Jan 18, 2026 10:01", done: true },
    ],
  },
  {
    id: "b6",
    reference: "MS-784516",
    hotelName: "Madinah Hilton",
    city: "Madinah",
    checkin: "2026-01-03",
    checkout: "2026-01-07",
    guests: 3,
    rooms: 1,
    totalAmount: 5100,
    status: "refunded",
    timeline: [
      { label: "Booking cancelled", time: "Jan 02, 2026 08:30", done: true },
      { label: "Refund initiated", time: "Jan 02, 2026 09:00", done: true },
      { label: "Refund completed", time: "Jan 05, 2026 11:20", done: true },
    ],
  },
  {
    id: "b7",
    reference: "MS-784517",
    hotelName: "Crowne Plaza Riyadh RDC",
    city: "Riyadh",
    checkin: "2026-01-25",
    checkout: "2026-01-27",
    guests: 2,
    rooms: 1,
    totalAmount: 2800,
    status: "expired",
    timeline: [
      { label: "Request to book submitted", time: "Jan 10, 2026 15:50", done: true },
      { label: "Request expired after 24h", time: "Jan 11, 2026 15:50", done: true },
    ],
  },
];

export const CHECKOUT_ADDONS: CheckoutAddon[] = [
  {
    id: "airport-transfer",
    label: "Airport transfer",
    description: "Private sedan from airport to hotel.",
    price: 160,
  },
  {
    id: "breakfast",
    label: "Daily breakfast",
    description: "Breakfast for all travelers.",
    price: 220,
  },
  {
    id: "ziyarah-tour",
    label: "Classic Ziyarah tour",
    description: "Half-day guided spiritual tour.",
    price: 340,
  },
];

export const CHECKOUT_PRICE_LINES: CheckoutPriceLine[] = [
  { label: "Room total", amount: 3800 },
  { label: "Taxes & fees", amount: 415 },
];

export const WALLET_DOCUMENTS: WalletDocument[] = [
  {
    id: "d1",
    title: "Umrah Permit QR",
    type: "permit",
    bookingReference: "MS-784512",
    issuedAt: "2026-01-12",
    status: "ready",
  },
  {
    id: "d2",
    title: "Booking Confirmation PDF",
    type: "voucher",
    bookingReference: "MS-784512",
    issuedAt: "2026-01-12",
    status: "ready",
  },
  {
    id: "d3",
    title: "Visa Document",
    type: "visa",
    bookingReference: "MS-784513",
    issuedAt: "2026-01-15",
    status: "processing",
  },
  {
    id: "d4",
    title: "Invoice",
    type: "invoice",
    bookingReference: "MS-784513",
    issuedAt: "2026-01-15",
    status: "ready",
  },
];

export const MOCK_PROFILE: PilgrimProfile = {
  fullName: "Ahmed Ali",
  nationality: "Egypt",
  dateOfBirth: "1990-02-14",
  passportNumber: "A12345678",
  passportExpiry: "2031-01-05",
  countryOfResidence: "Saudi Arabia",
  preferredLanguage: "en",
  pilgrimType: "umrah",
  email: "ahmed@example.com",
  phone: "+966 50 000 0000",
};

export const NOTIFICATION_PREFERENCES: NotificationPreference[] = [
  {
    id: "booking-updates",
    label: "Booking updates",
    description: "Important booking and permit status updates.",
    enabled: true,
  },
  {
    id: "review-reminders",
    label: "Review reminders",
    description: "Post-checkout reminder notifications.",
    enabled: true,
  },
  {
    id: "marketing",
    label: "Offers and deals",
    description: "New promotions and seasonal campaigns.",
    enabled: false,
  },
];

export const DASHBOARD_ALERTS = [
  {
    id: "a1",
    level: "warning",
    title: "Permit pending",
    message: "Booking MS-784513 is awaiting Nusuk permit issuance.",
  },
  {
    id: "a2",
    level: "info",
    title: "Check-in reminder",
    message: "Your Riyadh booking starts in 3 days.",
  },
] as const;
