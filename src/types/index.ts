/** Shared types for Madinah Spaces Pilgrim */

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: "pilgrim" | "host" | "agent" | "supplier" | "ops" | "compliance";
}

export interface AuthTokens {
  accessToken: string;
  refreshToken?: string;
  expiresAt: number;
}

export interface AuthUser extends User {
  tokens: AuthTokens;
}

export type SearchTabId = "stays" | "flights" | "transport" | "umrah" | "activities";

export interface Destination {
  id: string;
  name: string;
  slug: string;
  image: string;
  tags: string[];
}

export interface Promotion {
  id: string;
  title: string;
  subtitle?: string;
  cta: string;
  image: string;
  theme: "blue" | "purple" | "default";
}

export interface Review {
  id: string;
  quote: string;
  author: string;
  location: string;
  rating: number;
  image?: string;
  source?: string;
}
