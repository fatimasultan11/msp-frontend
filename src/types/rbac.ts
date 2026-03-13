export type AppRole =
  | "pilgrim"
  | "host"
  | "agent"
  | "supplier"
  | "ops"
  | "compliance";

export type RoleNavIcon =
  | "gauge"
  | "bookings"
  | "calendar"
  | "wallet"
  | "user"
  | "shield"
  | "star"
  | "gavel"
  | "file"
  | "building"
  | "list"
  | "plus"
  | "chat"
  | "coins"
  | "users"
  | "code"
  | "key"
  | "webhook"
  | "palette"
  | "check"
  | "funnel"
  | "briefcase"
  | "chart"
  | "boxes"
  | "scroll"
  | "trend"
  | "broadcast"
  | "globe"
  | "bell"
  | "lock";

export interface RoleNavItem {
  label: string;
  href: string;
  icon: RoleNavIcon;
}
