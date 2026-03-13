export type BookingStatus =
  | "pending_payment"
  | "pending_permit"
  | "pending_approval"
  | "confirmed"
  | "in_progress"
  | "completed"
  | "cancelled"
  | "refunded"
  | "expired"
  | "failed";

export interface BookingTimelineItem {
  label: string;
  time: string;
  done: boolean;
}

export interface BookingItem {
  id: string;
  reference: string;
  hotelName: string;
  city: string;
  checkin: string;
  checkout: string;
  guests: number;
  rooms: number;
  totalAmount: number;
  status: BookingStatus;
  timeline: BookingTimelineItem[];
}

export interface CheckoutAddon {
  id: string;
  label: string;
  description: string;
  price: number;
}

export interface CheckoutPriceLine {
  label: string;
  amount: number;
}
