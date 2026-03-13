import { apiClient } from "./axios";
import { tokenStorage } from "./token-storage";
import { env } from "@/lib/config/env";
import type { AuthUser, User } from "@/types";

export interface LoginPayload {
  email: string;
  password: string;
  remember?: boolean;
}

export interface RegisterPayload {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

const AUTH_USER_KEY = "msp_auth_user";

function persistAuthUser(user: AuthUser) {
  if (typeof window === "undefined") return;
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
}

/** Real API: call backend auth endpoint */
async function loginReal(payload: LoginPayload): Promise<AuthUser> {
  const { data } = await apiClient.post<{
    user: User;
    accessToken: string;
    refreshToken?: string;
    expiresIn: number;
  }>("/auth/login", payload);
  const expiresAt = Date.now() + (data.expiresIn ?? 86400) * 1000;
  tokenStorage.setAccessToken(data.accessToken);
  if (data.refreshToken) tokenStorage.setRefreshToken(data.refreshToken);
  tokenStorage.setExpiresAt(expiresAt);
  const authUser: AuthUser = {
    ...data.user,
    tokens: {
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
      expiresAt,
    },
  };
  persistAuthUser(authUser);
  return authUser;
}

/** Real API: call backend register endpoint */
async function registerReal(payload: RegisterPayload): Promise<AuthUser> {
  const { data } = await apiClient.post<{
    user: User;
    accessToken: string;
    refreshToken?: string;
    expiresIn: number;
  }>("/auth/register", payload);
  const expiresAt = Date.now() + (data.expiresIn ?? 86400) * 1000;
  tokenStorage.setAccessToken(data.accessToken);
  if (data.refreshToken) tokenStorage.setRefreshToken(data.refreshToken);
  tokenStorage.setExpiresAt(expiresAt);
  const authUser: AuthUser = {
    ...data.user,
    tokens: {
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
      expiresAt,
    },
  };
  persistAuthUser(authUser);
  return authUser;
}

/** Mock: simulate delay and return mock user with JWT-like token */
async function loginMock(payload: LoginPayload): Promise<AuthUser> {
  await new Promise((r) => setTimeout(r, 600));
  const normalized = payload.email.toLowerCase();
  const role: AuthUser["role"] = normalized.includes("ops")
    ? "ops"
    : normalized.includes("compliance")
      ? "compliance"
      : normalized.includes("agent")
        ? "agent"
        : normalized.includes("host")
          ? "host"
          : normalized.includes("supplier")
            ? "supplier"
            : "pilgrim";
  const user: AuthUser = {
    id: "usr-mock-1",
    email: payload.email,
    firstName: "Pilgrim",
    lastName: "User",
    role,
    tokens: {
      accessToken: `mock-jwt-${btoa(payload.email)}-${Date.now()}`,
      refreshToken: `mock-refresh-${Date.now()}`,
      expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1000,
    },
  };
  tokenStorage.setAccessToken(user.tokens.accessToken);
  tokenStorage.setRefreshToken(user.tokens.refreshToken ?? "");
  tokenStorage.setExpiresAt(user.tokens.expiresAt);
  persistAuthUser(user);
  return user;
}

async function registerMock(payload: RegisterPayload): Promise<AuthUser> {
  await new Promise((r) => setTimeout(r, 800));
  const user: AuthUser = {
    id: `usr-mock-${Date.now()}`,
    email: payload.email,
    firstName: payload.firstName,
    lastName: payload.lastName,
    phone: payload.phone,
    role: "pilgrim",
    tokens: {
      accessToken: `mock-jwt-${btoa(payload.email)}-${Date.now()}`,
      refreshToken: `mock-refresh-${Date.now()}`,
      expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1000,
    },
  };
  tokenStorage.setAccessToken(user.tokens.accessToken);
  tokenStorage.setRefreshToken(user.tokens.refreshToken ?? "");
  tokenStorage.setExpiresAt(user.tokens.expiresAt);
  persistAuthUser(user);
  return user;
}

export const authApi = {
  login: (payload: LoginPayload) =>
    env.useMockData ? loginMock(payload) : loginReal(payload),
  register: (payload: RegisterPayload) =>
    env.useMockData ? registerMock(payload) : registerReal(payload),
  logout: () => {
    tokenStorage.clear();
    if (typeof window !== "undefined") localStorage.removeItem(AUTH_USER_KEY);
  },
};
